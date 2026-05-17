import { useMemo, useState } from "react";
import { useBands } from "../../hooks/use-bands";
import { BandCard } from "../ui/band-card";
import { ErrorState } from "../ui/error-state";
import { LoadingState } from "../ui/loading-state";

const CURRENT_YEAR = new Date().getFullYear();
const ALLE_JAHRE = "alle";

export function BandsTab() {
  const { data, loading, error } = useBands();
  const [selectedJahr, setSelectedJahr] = useState<string>(
    String(CURRENT_YEAR)
  );

  const verfuegbareJahre = useMemo(() => {
    const jahre = [...new Set(data.map((b) => b.jahr))]
      .filter(Boolean)
      .sort((a, b) => b - a);
    return jahre;
  }, [data]);

  const gefilterteBands = useMemo(() => {
    if (selectedJahr === ALLE_JAHRE) {
      return data;
    }
    return data.filter((b) => String(b.jahr) === selectedJahr);
  }, [data, selectedJahr]);

  if (loading) {
    return <LoadingState />;
  }
  if (error) {
    return <ErrorState message={error} />;
  }

  return (
    <div className="tab-content bands">
      <div className="bands__filter">
        <label className="bands__filter-label" htmlFor="jahres-filter">
          Jahr
        </label>
        <select
          className="bands__filter-select"
          id="jahres-filter"
          onChange={(e) => setSelectedJahr(e.target.value)}
          value={selectedJahr}
        >
          <option value={ALLE_JAHRE}>Alle</option>
          {verfuegbareJahre.map((jahr) => (
            <option key={jahr} value={String(jahr)}>
              {jahr}
            </option>
          ))}
        </select>
      </div>

      {gefilterteBands.length === 0 ? (
        <p className="empty-state">Keine Bands für dieses Jahr gefunden.</p>
      ) : (
        <div className="bands__grid">
          {gefilterteBands.map((band) => (
            <BandCard band={band} key={`${band.jahr}-${band.bandId}`} />
          ))}
        </div>
      )}
    </div>
  );
}
