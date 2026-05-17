interface ErrorStateProps {
  message: string;
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className="error-state">
      <p className="error-title">Fehler beim Laden</p>
      <p className="error-message">{message}</p>
      <p className="error-hint">
        Bitte Seite neu laden oder Google Sheet-Zugriff prüfen.
      </p>
    </div>
  );
}
