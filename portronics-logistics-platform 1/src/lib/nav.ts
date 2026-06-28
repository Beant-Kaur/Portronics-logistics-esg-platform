import {
  LayoutDashboard,
  Gauge,
  IndianRupee,
  Sparkles,
  Warehouse,
  MapPinned,
  Leaf,
  Atom,
  Lightbulb,
  BarChart3,
  Target,
  type LucideIcon,
} from "lucide-react";

export type ModuleKey =
  | "command"
  | "courier"
  | "cost"
  | "recommend"
  | "warehouse"
  | "tracking"
  | "esg"
  | "carbon"
  | "esgRec"
  | "analytics"
  | "vision";

export type NavItem = { key: ModuleKey; label: string; icon: LucideIcon; hint?: string };
export type NavGroup = { group: string; items: NavItem[] };

export const nav: NavGroup[] = [
  {
    group: "Overview",
    items: [{ key: "command", label: "Executive Command Center", icon: LayoutDashboard }],
  },
  {
    group: "Operations",
    items: [
      { key: "courier", label: "Courier Performance", icon: Gauge },
      { key: "cost", label: "Cost Optimization", icon: IndianRupee },
      { key: "recommend", label: "AI Courier Engine", icon: Sparkles, hint: "AI" },
      { key: "warehouse", label: "Warehouse Intelligence", icon: Warehouse },
      { key: "tracking", label: "Shipment Tracking", icon: MapPinned },
    ],
  },
  {
    group: "ESG Intelligence",
    items: [
      { key: "esg", label: "ESG Dashboard", icon: Leaf },
      { key: "carbon", label: "Carbon Simulator", icon: Atom },
      { key: "esgRec", label: "AI ESG Center", icon: Lightbulb, hint: "AI" },
    ],
  },
  {
    group: "Intelligence",
    items: [{ key: "analytics", label: "Business Analytics Lab", icon: BarChart3 }],
  },
  {
    group: "About",
    items: [{ key: "vision", label: "Project Vision", icon: Target }],
  },
];

export const moduleMeta: Record<ModuleKey, { title: string; subtitle: string }> = {
  command: { title: "Executive Command Center", subtitle: "Unified view of logistics cost, performance & ESG health" },
  courier: { title: "Courier Performance Intelligence", subtitle: "Multi-partner benchmarking with AI ranking" },
  cost: { title: "Transportation Cost Optimization", subtitle: "Identify waste and reallocate spend intelligently" },
  recommend: { title: "AI Courier Recommendation Engine", subtitle: "Explainable courier selection with twin impact" },
  warehouse: { title: "Warehouse Intelligence", subtitle: "Utilization, throughput & bottleneck analytics" },
  tracking: { title: "Shipment Tracking Center", subtitle: "Live network movement across India" },
  esg: { title: "ESG Logistics Dashboard", subtitle: "Sustainability metrics embedded in operations" },
  carbon: { title: "Carbon Reduction Simulator", subtitle: "Model before-and-after business & ESG outcomes" },
  esgRec: { title: "AI ESG Recommendation Center", subtitle: "Actions that improve both efficiency & planet" },
  analytics: { title: "Business Analytics Lab", subtitle: "Pareto, ABC, forecasting & decomposition" },
  vision: { title: "Project Vision", subtitle: "Business case, methodology & AI roadmap" },
};
