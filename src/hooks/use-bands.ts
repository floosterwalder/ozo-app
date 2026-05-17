import { useCallback } from "react";
import type { Band } from "../types/band";
import {
  parseBoolean,
  parseNumber,
  parseString,
  type RawRow,
} from "../utils/sheet-parser";
import { type SheetDataState, useSheetData } from "./use-sheet-data";

function transformBands(rows: RawRow[]): Band[] {
  return rows.map((row) => ({
    jahr: parseNumber(row.Jahr),
    bandId: parseString(row.Band_ID),
    bandname: parseString(row.Bandname),
    kontaktperson: parseString(row.Kontaktperson),
    telefon: parseString(row.Telefon),
    email: parseString(row.Email),
    personenBuehne: parseNumber(row.Personen_Bühne),
    eigeneTechniker: parseString(row.Eigene_Techniker),
    zahlungsart: parseString(row.Zahlungsart),
    iban: parseString(row.IBAN),
    twintNr: parseString(row.TWINT_Nummer),
    suisa: parseBoolean(row.SUISA),
    rider: parseBoolean(row.Rider),
  }));
}

export function useBands(): SheetDataState<Band> {
  const transform = useCallback(transformBands, []);
  return useSheetData<Band>("Bands", transform);
}
