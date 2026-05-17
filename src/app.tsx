import { useState } from "react";
import { Header } from "./components/layout/header";
import { Navigation, type TabId } from "./components/layout/navigation";
import { BandsTab } from "./components/tabs/bands-tab";
import { LogistikTab } from "./components/tabs/logistik-tab";
import { ZeitplanTab } from "./components/tabs/zeitplan-tab";

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>("bands");

  return (
    <div className="app">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="app-main">
        {activeTab === "zeitplan" && <ZeitplanTab />}
        {activeTab === "bands" && <BandsTab />}
        {activeTab === "logistik" && <LogistikTab />}
      </main>
    </div>
  );
}
