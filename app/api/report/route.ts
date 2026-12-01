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

async function queryMonthPages(db: any, month: string): Promise<any[]> {
  const monthType = db.properties?.["월"]?.type;
  if (monthType !== "select" && monthType !== "rich_text") {
    throw new Error("노션의 '월' 속성 유형을 확인해 주세요.");
  }

  const pages: any[] = [];
  let cursor: string | undefined;
  do {
    const filter: any = {
      property: "월",
      [monthType]: { equals: month },
    };
    const body: any = { page_size: 100, filter };
    if (cursor) body.start_cursor = cursor;

    const result = await notionFetch(`/databases/${db.id}/query`, body);
    pages.push(...(result.results || []));
    cursor = result.has_more ? result.next_cursor : undefined;
  } while (cursor);
  return pages;
}

function matchesReport(page: any, studentName: string, month: string, year: number): boolean {
  const props = page?.properties || {};
  const savedName = getText(props["이름"]).trim();
  const savedMonth = getText(props["월"]).trim();
  const exactName = savedName === studentName;
  const oldStyleName = year === LEGACY_YEAR && savedName === `${studentName} - ${month}`;

  return (exactName || oldStyleName) && savedMonth === month && getStoredYear(props) === year;
}

export async function GET(req: Request) {
  try {
    const params = new URL(req.url).searchParams;
    const studentName = String(params.get("studentName") || "").trim();
    const month = String(params.get("month") || "").trim();
    const year = Number(params.get("year") || LEGACY_YEAR);

    if (!studentName || studentName.length > 200 || !/^(?:[1-9]|1[0-2])월$/.test(month) ||
        !Number.isInteger(year) || year < LEGACY_YEAR || year > 2100) {
      return NextResponse.json({ error: "학생명·연도·월 입력값을 확인해 주세요." }, { status: 400 });
    }

    const db = await findReportsDatabase();
    ensureYearProperty(db, year);
    const pages = await queryMonthPages(db, month);
    const matched = pages
      .filter((page) => matchesReport(page, studentName, month, year))
      .sort((a, b) => String(b.last_edited_time || "").localeCompare(String(a.last_edited_time || "")))[0];

    if (!matched) {
      return NextResponse.json({ exists: false, content: "", year, month },
        { headers: { "Cache-Control": "private, no-store" } });
    }

    const props = matched.properties || {};
    const content = getText(props["관찰일지"]) || getText(props["진도적응도"]);

    return NextResponse.json(
      { exists: true, content, pageId: matched.id, year, month },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error: any) {
    console.error("Yearly report GET:", error?.message || "Unknown error");
    return NextResponse.json(
      { error: "관찰일지를 불러오지 못했습니다.", detail: error?.message || "알 수 없는 오류" },
      { status: 500 }
    );
  }
}
