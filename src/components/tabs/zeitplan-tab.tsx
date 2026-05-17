import { useZeitplan } from "../../hooks/use-zeitplan";
import type { ZeitplanEintrag } from "../../types/zeitplan";
import { ErrorState } from "../ui/error-state";
import { LoadingState } from "../ui/loading-state";

const CURRENT_YEAR = new Date().getFullYear();
const SECONDS_PATTERN = /(:\d{2}):\d{2}$/;
const YEAR_PATTERN = /\d{4}/;

function isPause(eintrag: ZeitplanEintrag): boolean {
  return eintrag.von === "" && eintrag.bandname !== "";
}

function formatTime(time: string): string {
  return time.replace(SECONDS_PATTERN, "$1");
}

interface ZeitslotProps {
  eintrag: ZeitplanEintrag;
}

function Zeitslot({ eintrag }: ZeitslotProps) {
  if (isPause(eintrag)) {
    return (
      <div className="zeitplan__pause">
        <span>{eintrag.bandname}</span>
      </div>
    );
  }

  return (
    <div className="zeitplan__slot">
      <span className="zeitplan__slot-time">{formatTime(eintrag.von)}</span>
      <div className="zeitplan__slot-info">
        <span className="zeitplan__slot-band">{eintrag.bandname}</span>
        {eintrag.notizen && (
          <span className="zeitplan__slot-notes">{eintrag.notizen}</span>
        )}
      </div>
    </div>
  );
}

interface TagSektionProps {
  eintraege: ZeitplanEintrag[];
  tag: string;
}

function TagSektion({ tag, eintraege }: TagSektionProps) {
  return (
    <section className="zeitplan__tag">
      <h2 className="zeitplan__tag-title">{tag}</h2>
      <div className="zeitplan__slots">
        {eintraege.map((eintrag, index) => (
          <Zeitslot
            eintrag={eintrag}
            key={`${eintrag.datum}-${eintrag.von}-${index}`}
          />
        ))}
      </div>
    </section>
  );
}

export function ZeitplanTab() {
  const { data, loading, error } = useZeitplan();

  if (loading) {
    return <LoadingState />;
  }
  if (error) {
    return <ErrorState message={error} />;
  }

  const aktuellesJahr = data.filter((e) => {
    const jahrMatch = e.datum.match(YEAR_PATTERN);
    return jahrMatch
      ? Number.parseInt(jahrMatch[0], 10) === CURRENT_YEAR
      : true;
  });

  const tags = [...new Set(aktuellesJahr.map((e) => e.tag))].filter(Boolean);

  if (tags.length === 0) {
    return (
      <div className="tab-content">
        <p className="empty-state">
          Kein Zeitplan für {CURRENT_YEAR} gefunden.
        </p>
      </div>
    );
  }

  return (
    <div className="tab-content zeitplan">
      {tags.map((tag) => (
        <TagSektion
          eintraege={aktuellesJahr.filter((e) => e.tag === tag)}
          key={tag}
          tag={tag}
        />
      ))}
    </div>
  );
}
