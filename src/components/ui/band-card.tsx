import type { Band } from "../../types/band";
import { StatusBadge } from "./status-badge";

interface BandCardProps {
  band: Band;
}

export function BandCard({ band }: BandCardProps) {
  return (
    <article className="band-card">
      <h2 className="band-card__name">{band.bandname}</h2>
      <dl className="band-card__details">
        {band.kontaktperson && (
          <>
            <dt>Kontakt</dt>
            <dd>{band.kontaktperson}</dd>
          </>
        )}
        {band.telefon && (
          <>
            <dt>Telefon</dt>
            <dd>
              <a href={`tel:${band.telefon}`}>{band.telefon}</a>
            </dd>
          </>
        )}
        {band.email && (
          <>
            <dt>E-Mail</dt>
            <dd>
              <a href={`mailto:${band.email}`}>{band.email}</a>
            </dd>
          </>
        )}
        {band.personenBuehne > 0 && (
          <>
            <dt>Pers. Bühne</dt>
            <dd>{band.personenBuehne}</dd>
          </>
        )}
        {band.eigeneTechniker && (
          <>
            <dt>Techniker</dt>
            <dd>{band.eigeneTechniker}</dd>
          </>
        )}
        {band.zahlungsart && (
          <>
            <dt>Zahlung</dt>
            <dd>{band.zahlungsart}</dd>
          </>
        )}
        {band.iban && (
          <>
            <dt>IBAN</dt>
            <dd>{band.iban}</dd>
          </>
        )}
        {band.twintNr && (
          <>
            <dt>TWINT</dt>
            <dd>{band.twintNr}</dd>
          </>
        )}
      </dl>
      <div className="band-card__indicators">
        <StatusBadge active={band.suisa} label="SUISA" />
        <StatusBadge active={band.rider} label="Rider" />
      </div>
    </article>
  );
}
