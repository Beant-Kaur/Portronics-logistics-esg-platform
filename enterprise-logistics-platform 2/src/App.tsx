import { useState } from "react";
import { Sidebar, Topbar, type ViewId } from "./components/Layout";
import ExecutiveDashboard from "./modules/ExecutiveDashboard";
import CourierPerformance from "./modules/CourierPerformance";
import CostOptimization from "./modules/CostOptimization";
import CourierRecommendation from "./modules/CourierRecommendation";
import WarehouseIntelligence from "./modules/WarehouseIntelligence";
import ShipmentTracking from "./modules/ShipmentTracking";
import ESGDashboard from "./modules/ESGDashboard";
import CarbonSimulator from "./modules/CarbonSimulator";
import AIESGRecommendations from "./modules/AIESGRecommendations";
import AnalyticsLab from "./modules/AnalyticsLab";
import About from "./modules/About";

const viewMeta: Record<
  ViewId,
  { title: string; subtitle: string; component: React.ComponentType<any> }
> = {
  executive: {
    title: "Executive Command Center",
    subtitle: "PLEIP · Overview",
    component: ExecutiveDashboard,
  },
  couriers: {
    title: "Courier Performance Intelligence",
    subtitle: "PLEIP · Logistics Operations",
    component: CourierPerformance,
  },
  cost: {
    title: "Transportation Cost Optimization",
    subtitle: "PLEIP · Financial Intelligence",
    component: CostOptimization,
  },
  recommend: {
    title: "AI Courier Recommendation Engine",
    subtitle: "PLEIP · Decision AI",
    component: CourierRecommendation,
  },
  warehouse: {
    title: "Warehouse Intelligence",
    subtitle: "PLEIP · Operations",
    component: WarehouseIntelligence,
  },
  tracking: {
    title: "Shipment Tracking Center",
    subtitle: "PLEIP · Live Visibility",
    component: ShipmentTracking,
  },
  esg: {
    title: "ESG Logistics Dashboard",
    subtitle: "PLEIP · Sustainability",
    component: ESGDashboard,
  },
  simulator: {
    title: "Carbon Reduction Simulator",
    subtitle: "PLEIP · ESG Intelligence",
    component: CarbonSimulator,
  },
  "esg-ai": {
    title: "AI ESG Recommendation Center",
    subtitle: "PLEIP · Sustainability AI",
    component: AIESGRecommendations,
  },
  analytics: {
    title: "Business Analytics Lab",
    subtitle: "PLEIP · Advanced Analytics",
    component: AnalyticsLab,
  },
  about: {
    title: "Project Vision",
    subtitle: "PLEIP · About",
    component: About,
  },
};

export default function App() {
  const [view, setView] = useState<ViewId>("executive");
  const meta = viewMeta[view];
  const Component = meta.component;

  return (
    <div className="flex min-h-screen bg-[#fafafa]">
      <Sidebar active={view} onChange={setView} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar title={meta.title} subtitle={meta.subtitle} />
        <main className="flex-1 px-8 py-8">
          <Component onNav={setView} />
          <footer className="mt-10 border-t border-slate-200 pt-6 pb-4 text-center text-[11px] text-slate-400">
            <div className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 pulse-ring" />
              PLEIP v2.6 · All systems operational
              <span className="mx-1">·</span>
              <span>Portronics Logistics & ESG Intelligence Platform</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
