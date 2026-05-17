import { useCallback } from "react";
import type { Logistik } from "../types/logistik";
import { parseNumber, parseString, type RawRow } from "../utils/sheet-parser";
import { type SheetDataState, useSheetData } from "./use-sheet-data";

function transformLogistik(rows: RawRow[]): Logistik[] {
  return rows.map((row) => ({
    jahr: parseNumber(row.Jahr),
    bandId: parseString(row.Band_ID),
    bandname: parseString(row.Bandname),
    abholungBahnhof: parseString(row.Abholung_Bahnhof),
    abholungPersonen: parseNumber(row.Abholung_Personen),
    uebernachtung: parseString(row.Übernachtung),
    uebernachtungPersonen: parseNumber(row.Übernachtung_Personen),
  }));
}

export function useLogistik(): SheetDataState<Logistik> {
  const transform = useCallback(transformLogistik, []);
  return useSheetData<Logistik>("Logistik", transform);
}
