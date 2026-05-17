import { useLogistik } from "../../hooks/use-logistik";
import type { Logistik } from "../../types/logistik";
import { ErrorState } from "../ui/error-state";
import { LoadingState } from "../ui/loading-state";

const CURRENT_YEAR = new Date().getFullYear();

function abholungBadge(eintrag: Logistik): string {
  if (!eintrag.abholungBahnhof) {
    return "Kein Bedarf";
  }
  const teile = [eintrag.abholungBahnhof];
  if (eintrag.abholungPersonen > 0) {
    teile.push(`${eintrag.abholungPersonen} Pers.`);
  }
  return teile.join(", ");
}

function uebernachtungBadge(eintrag: Logistik): string {
  if (
    !eintrag.uebernachtung ||
    eintrag.uebernachtung.toLowerCase() === "nein"
  ) {
    return "Kein Bedarf";
  }
  const teile = [eintrag.uebernachtung];
  if (eintrag.uebernachtungPersonen > 0) {
    teile.push(`${eintrag.uebernachtungPersonen} Pers.`);
  }
  return teile.join(", ");
}

interface LogistikZeileProps {
  badge: string;
  eintrag: Logistik;
}

function LogistikZeile({ eintrag, badge }: LogistikZeileProps) {
  const keinBedarf = badge === "Kein Bedarf";
  return (
    <div className="logistik__zeile">
      <span className="logistik__bandname">{eintrag.bandname}</span>
      <span
        className={`logistik__badge ${keinBedarf ? "logistik__badge--inaktiv" : "logistik__badge--aktiv"}`}
      >
        {badge}
      </span>
    </div>
  );
}

export function LogistikTab() {
  const { data, loading, error } = useLogistik();

  if (loading) {
    return <LoadingState />;
  }
  if (error) {
    return <ErrorState message={error} />;
  }

  const aktuell = data.filter((e) => e.jahr === CURRENT_YEAR);

  if (aktuell.length === 0) {
    return (
      <div className="tab-content">
        <p className="empty-state">
          Keine Logistik-Daten für {CURRENT_YEAR} gefunden.
        </p>
      </div>
    );
  }

  return (
    <div className="tab-content logistik">
      <section className="logistik__sektion">
        <h2 className="logistik__sektion-title">Abholung</h2>
        <div className="logistik__liste">
          {aktuell.map((eintrag) => (
            <LogistikZeile
              badge={abholungBadge(eintrag)}
              eintrag={eintrag}
              key={eintrag.bandId}
            />
          ))}
        </div>
      </section>

      <div className="logistik__divider" />

      <section className="logistik__sektion">
        <h2 className="logistik__sektion-title">Übernachtung</h2>
        <div className="logistik__liste">
          {aktuell.map((eintrag) => (
            <LogistikZeile
              badge={uebernachtungBadge(eintrag)}
              eintrag={eintrag}
              key={eintrag.bandId}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
