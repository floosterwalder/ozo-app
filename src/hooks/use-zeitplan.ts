import { useCallback } from "react";
import type { ZeitplanEintrag } from "../types/zeitplan";
import { parseString, parseTime, type RawRow } from "../utils/sheet-parser";
import { type SheetDataState, useSheetData } from "./use-sheet-data";

function transformZeitplan(rows: RawRow[]): ZeitplanEintrag[] {
  // "Tag" is only set on the first row of each day; subsequent rows inherit it
  let currentTag = "";
  return rows.map((row) => {
    const tag = parseString(row.Tag);
    if (tag) {
      currentTag = tag;
    }
    return {
      datum: parseString(row.Datum),
      tag: currentTag,
      von: parseTime(row.Von),
      bis: parseTime(row.Bis),
      bandId: parseString(row.Band_ID),
      bandname: parseString(row.Bandname),
      notizen: parseString(row.Notizen),
    };
  });
}

export function useZeitplan(): SheetDataState<ZeitplanEintrag> {
  const transform = useCallback(transformZeitplan, []);
  return useSheetData<ZeitplanEintrag>("Zeitplan", transform);
}
