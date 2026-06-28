import { useState, useEffect } from "react";
import Shell from "@/components/Shell";
import ErrorBoundary from "@/components/ErrorBoundary";
import type { ModuleKey } from "@/lib/nav";
import ExecutiveCommandCenter from "@/modules/ExecutiveCommandCenter";
import CourierPerformance from "@/modules/CourierPerformance";
import CostOptimization from "@/modules/CostOptimization";
import CourierRecommendation from "@/modules/CourierRecommendation";
import WarehouseIntelligence from "@/modules/WarehouseIntelligence";
import ShipmentTracking from "@/modules/ShipmentTracking";
import ESGDashboard from "@/modules/ESGDashboard";
import CarbonSimulator from "@/modules/CarbonSimulator";
import ESGRecommendation from "@/modules/ESGRecommendation";
import AnalyticsLab from "@/modules/AnalyticsLab";
import ProjectVision from "@/modules/ProjectVision";

export default function App() {
  const [active, setActive] = useState<ModuleKey>(() => {
    if (typeof window !== "undefined") {
      const h = window.location.hash.replace("#", "");
      return (h as ModuleKey) || "command";
    }
    return "command";
  });

  useEffect(() => {
    window.location.hash = active;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [active]);

  const render = () => {
    switch (active) {
      case "command": return <ExecutiveCommandCenter />;
      case "courier": return <CourierPerformance />;
      case "cost": return <CostOptimization />;
      case "recommend": return <CourierRecommendation />;
      case "warehouse": return <WarehouseIntelligence />;
      case "tracking": return <ShipmentTracking />;
      case "esg": return <ESGDashboard />;
      case "carbon": return <CarbonSimulator />;
      case "esgRec": return <ESGRecommendation />;
      case "analytics": return <AnalyticsLab />;
      case "vision": return <ProjectVision />;
      default: return <ExecutiveCommandCenter />;
    }
  };

  return (
    <Shell active={active} onNavigate={setActive}>
      <ErrorBoundary key={active}>{render()}</ErrorBoundary>
    </Shell>
  );
}
