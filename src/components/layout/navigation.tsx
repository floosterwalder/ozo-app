export type TabId = "zeitplan" | "bands" | "logistik";

interface Tab {
  id: TabId;
  label: string;
}

const TABS: Tab[] = [
  { id: "bands", label: "Bands" },
  { id: "zeitplan", label: "Zeitplan" },
  { id: "logistik", label: "Logistik" },
];

interface NavigationProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="app-nav">
      {TABS.map((tab) => (
        <button
          aria-current={activeTab === tab.id ? "page" : undefined}
          className={`app-nav__tab ${activeTab === tab.id ? "app-nav__tab--active" : ""}`}
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          type="button"
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
