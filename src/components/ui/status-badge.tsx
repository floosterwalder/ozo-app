interface StatusBadgeProps {
  active: boolean;
  label: string;
}

export function StatusBadge({ label, active }: StatusBadgeProps) {
  return (
    <span
      className={`status-badge ${active ? "status-badge--active" : "status-badge--inactive"}`}
    >
      {active ? "✓" : "☐"} {label}
    </span>
  );
}
