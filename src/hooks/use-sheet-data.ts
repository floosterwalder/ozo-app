import { useEffect, useState } from "react";
import { fetchSheet, type RawRow } from "../utils/sheet-parser";

export interface SheetDataState<T> {
  data: T[];
  error: string | null;
  loading: boolean;
}

export function useSheetData<T>(
  sheetName: string,
  transform: (rows: RawRow[]) => T[]
): SheetDataState<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchSheet(sheetName)
      .then((rows) => {
        if (!cancelled) {
          setData(transform(rows));
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Unbekannter Fehler");
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [sheetName, transform]);

  return { data, loading, error };
}
