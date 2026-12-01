import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const LEGACY_YEAR = 2026;
const DATABASE_NAME = "월별관찰일지";
const NOTION_VERSION = "2022-06-28";

let cachedDatabase: any = null;

async function notionFetch(path: string, body?: any): Promise<any> {
  const token = process.env.NOTION_TOKEN;
  if (!token) throw new Error("NOTION_TOKEN 환경 변수가 없습니다.");

  const response = await fetch(`https://api.notion.com/v1${path}`, {
    method: body === undefined ? "GET" : "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result?.message || `Notion API 오류 (${response.status})`);
  }
  return result;
}

function hasReportFields(db: any): boolean {
  return Boolean(db?.properties?.["이름"] && db?.properties?.["월"] && db?.properties?.["관찰일지"]);
}

async function findReportsDatabase(): Promise<any> {
  if (cachedDatabase) return cachedDatabase;

  // 같은 형식의 DB가 여러 개 있으면 선택적으로 ID를 지정할 수 있습니다.
  if (process.env.NOTION_REPORTS_DB_ID) {
    const db = await notionFetch(`/databases/${process.env.NOTION_REPORTS_DB_ID}`);
    if (!hasReportFields(db)) throw new Error("관찰일지 DB에 이름·월·관찰일지 속성이 없습니다.");
    cachedDatabase = db;
    return db;
  }

  for (const query of [DATABASE_NAME, undefined]) {
    let cursor: string | undefined;
    do {
      const body: any = {
        filter: { property: "object", value: "database" },
        page_size: 100,
      };
      if (query) body.query = query;
      if (cursor) body.start_cursor = cursor;

      const data = await notionFetch("/search", body);
      const found = (data.results || []).find(hasReportFields);
      if (found) {
        cachedDatabase = found;
        return found;
      }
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
  // 기존 2026년 기록에 연도 값이 없으면 2026년으로 간주합니다.
  return Number.isInteger(year) ? year : LEGACY_YEAR;
}

function ensureYearProperty(db: any, requestedYear: number) {
  const prop = db?.properties?.["연도"];
  if (prop && prop.type !== "number") {
    throw new Error("노션의 '연도' 속성을 숫자(Number) 유형으로 변경해 주세요.");
  }
  if (!prop && requestedYear !== LEGACY_YEAR) {
    throw new Error("노션 월별관찰일지 DB에 숫자(Number) 유형의 '연도' 속성을 추가해 주세요.");
  }
}
