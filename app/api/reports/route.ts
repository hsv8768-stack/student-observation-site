import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const LEGACY_YEAR = 2026;
const NOTION_VERSION = "2022-06-28";
let cachedDatabase: any = null;

async function notionRequest(path: string, method: "GET" | "POST" | "PATCH", body?: any): Promise<any> {
  const token = process.env.NOTION_TOKEN;
  if (!token) throw new Error("NOTION_TOKEN 환경 변수가 없습니다.");
  const response = await fetch(`https://api.notion.com/v1${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result?.message || `Notion API 오류 (${response.status})`);
  return result;
}

function hasReportFields(db: any): boolean {
  return Boolean(db?.properties?.["이름"] && db?.properties?.["월"] && db?.properties?.["관찰일지"]);
}

async function findReportsDatabase(): Promise<any> {
  if (cachedDatabase) return cachedDatabase;

  if (process.env.NOTION_REPORTS_DB_ID) {
    const db = await notionRequest(`/databases/${process.env.NOTION_REPORTS_DB_ID}`, "GET");
    if (!hasReportFields(db)) throw new Error("관찰일지 DB에 이름·월·관찰일지 속성이 없습니다.");
    cachedDatabase = db;
    return db;
  }

  for (const query of ["월별관찰일지", undefined]) {
    let cursor: string | undefined;
    do {
      const body: any = { filter: { property: "object", value: "database" }, page_size: 100 };
      if (query) body.query = query;
      if (cursor) body.start_cursor = cursor;
      const data = await notionRequest("/search", "POST", body);
      const found = (data.results || []).find(hasReportFields);
      if (found) { cachedDatabase = found; return found; }
      cursor = data.has_more ? data.next_cursor : undefined;
    } while (cursor);
  }

  throw new Error("노션의 '월별관찰일지' 데이터베이스를 찾지 못했습니다.");
}

function getText(property: any): string {
  if (!property) return "";
  if (property.type === "title" || property.type === "rich_text") {
    return (property[property.type] || [])
      .map((item: any) => item.plain_text ?? item.text?.content ?? "")
      .join("");
  }
  if (property.type === "select") return property.select?.name || "";
  return "";
}

function getStoredYear(properties: any): number {
  const year = properties?.["연도"]?.number;
  return Number.isInteger(year) ? year : LEGACY_YEAR;
}

function makeRichTextChunks(content: string) {
  const chunks = [];
  for (let i = 0; i < content.length; i += 1900) {
    chunks.push({ text: { content: content.slice(i, i + 1900) } });
  }
  if (chunks.length > 100) {
    throw new Error("관찰일지가 노션의 글자 수 제한을 초과했습니다. 내용을 나누어 저장해 주세요.");
  }
  return chunks.length ? chunks : [{ text: { content: "" } }];
}

function makeMonthProperty(db: any, month: string): any {
  const type = db.properties?.["월"]?.type;
  if (type === "select") return { select: { name: month } };
  if (type === "rich_text") return { rich_text: [{ text: { content: month } }] };
  throw new Error("노션의 '월' 속성은 선택(Select) 또는 텍스트(Rich text)여야 합니다.");
}

async function queryMonthPages(db: any, month: string): Promise<any[]> {
  const monthType = db.properties?.["월"]?.type;
  if (monthType !== "select" && monthType !== "rich_text") {
    throw new Error("노션의 '월' 속성 유형을 확인해 주세요.");
  }
