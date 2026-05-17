const SHEET_ID = "1bcTs3ilS-2eDXJDIBB5eM_MA_bJXbXk_D2Q-fKX8_hs";
const GVIZ_RESPONSE_PATTERN =
  /google\.visualization\.Query\.setResponse\(([\s\S]*)\);?\s*$/;
// gviz encodes time-of-day values as Date(year,month,day,hours,minutes,seconds)
const GVIZ_TIME_PATTERN = /^Date\((\d+),(\d+),(\d+),(\d+),(\d+),(\d+)\)$/;

export function buildSheetUrl(sheetName: string): string {
  return `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
}

export interface RawRow {
  [column: string]: string | number | boolean | null;
}

interface GvizCell {
  f?: string;
  v: string | number | boolean | null;
}

interface GvizRow {
  c: (GvizCell | null)[];
}

interface GvizColumn {
  label: string;
  type: string;
}

interface GvizTable {
  cols: GvizColumn[];
  rows: GvizRow[];
}

interface GvizResponse {
  table: GvizTable;
}

export async function fetchSheet(sheetName: string): Promise<RawRow[]> {
  const url = buildSheetUrl(sheetName);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} beim Laden von "${sheetName}"`);
  }
  const text = await response.text();

  // gviz returns: google.visualization.Query.setResponse({...});
  const jsonMatch = text.match(GVIZ_RESPONSE_PATTERN);
  if (!jsonMatch?.[1]) {
    throw new Error(`Unerwartetes Format der Antwort für "${sheetName}"`);
  }

  const parsed = JSON.parse(jsonMatch[1]) as GvizResponse;
  const { cols, rows } = parsed.table;

  return rows
    .filter((row) => row.c.some((cell) => cell !== null && cell.v !== null))
    .map((row) => {
      const obj: RawRow = {};
      cols.forEach((col, index) => {
        const cell = row.c[index];
        obj[col.label] = cell?.v ?? null;
      });
      return obj;
    });
}

export function parseBoolean(
  value: string | number | boolean | null | undefined
): boolean {
  if (typeof value === "boolean") {
    return value;
  }
  if (typeof value === "string") {
    const lower = value.toLowerCase().trim();
    return (
      lower === "true" || lower === "ja" || lower === "1" || lower === "yes"
    );
  }
  if (typeof value === "number") {
    return value === 1;
  }
  return false;
}

export function parseNumber(
  value: string | number | boolean | null | undefined
): number {
  if (typeof value === "number") {
    return value;
  }
  if (typeof value === "string") {
    const parsed = Number.parseFloat(value);
    return Number.isNaN(parsed) ? 0 : parsed;
  }
  return 0;
}

export function parseString(
  value: string | number | boolean | null | undefined
): string {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value).trim();
}

export function parseTime(
  value: string | number | boolean | null | undefined
): string {
  if (typeof value !== "string") {
    return "";
  }
  const match = value.match(GVIZ_TIME_PATTERN);
  if (match) {
    const hours = Number(match[4] ?? "0");
    const minutes = Number(match[5] ?? "0");
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
  }
  return value;
}
