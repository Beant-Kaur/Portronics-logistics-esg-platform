import {
  LayoutDashboard,
  Truck,
  Wallet,
  Sparkles,
  Warehouse,
  MapPin,
  Leaf,
  Gauge,
  Lightbulb,
  BarChart3,
  Info,
  LogOut,
  Bell,
  Settings,
  Search,
} from "lucide-react";
import { cn } from "../utils/cn";

export type ViewId =
  | "executive"
  | "couriers"
  | "cost"
  | "recommend"
  | "warehouse"
  | "tracking"
  | "esg"
  | "simulator"
  | "esg-ai"
  | "analytics"
  | "about";

export const navItems: {
  group: string;
  items: { id: ViewId; label: string; icon: typeof LayoutDashboard }[];
}[] = [
  {
    group: "Command",
    items: [
      { id: "executive", label: "Executive Center", icon: LayoutDashboard },
      { id: "couriers", label: "Courier Intelligence", icon: Truck },
      { id: "cost", label: "Cost Optimization", icon: Wallet },
      { id: "recommend", label: "AI Recommendation", icon: Sparkles },
    ],
  },
  {
    group: "Operations",
    items: [
      { id: "warehouse", label: "Warehouse Intel", icon: Warehouse },
      { id: "tracking", label: "Shipment Tracking", icon: MapPin },
    ],
  },
  {
    group: "ESG Intelligence",
    items: [
      { id: "esg", label: "ESG Dashboard", icon: Leaf },
      { id: "simulator", label: "Carbon Simulator", icon: Gauge },
      { id: "esg-ai", label: "AI ESG Advisor", icon: Lightbulb },
    ],
  },
  {
    group: "Insights",
    items: [
      { id: "analytics", label: "Analytics Lab", icon: BarChart3 },
      { id: "about", label: "Project Vision", icon: Info },
    ],
  },
];

export function Sidebar({
  active,
  onChange,
}: {
  active: ViewId;
  onChange: (v: ViewId) => void;
}) {
  return (
    <aside className="sticky top-0 flex h-screen w-[264px] shrink-0 flex-col border-r border-slate-200/70 bg-white">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 opacity-90" />
          <span className="relative font-mono text-sm font-bold text-white">
            P
          </span>
        </div>
        <div className="leading-tight">
          <div className="text-[13px] font-semibold tracking-tight text-slate-900">
            Portronics
          </div>
          <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500">
            PLEIP · v2.6
          </div>
        </div>
      </div>

      <div className="mx-4 mb-4 rounded-xl border border-slate-200/70 bg-slate-50/70 px-3 py-2">
        <div className="flex items-center gap-2 text-slate-400">
          <Search className="h-3.5 w-3.5" />
          <span className="text-xs">Search modules, KPIs…</span>
          <span className="ml-auto rounded border border-slate-200 bg-white px-1.5 text-[10px] font-medium text-slate-500">
            ⌘K
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {navItems.map((group) => (
          <div key={group.group}>
            <div className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              {group.group}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => onChange(item.id)}
                      className={cn(
                        "group flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium transition",
                        isActive
                          ? "bg-slate-900 text-white shadow-sm"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-4 w-4 transition",
                          isActive ? "text-brand-400" : "text-slate-400 group-hover:text-brand-500"
                        )}
                      />
                      <span className="flex-1">{item.label}</span>
                      {item.id === "recommend" && (
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider",
                            isActive
                              ? "bg-brand-500 text-white"
                              : "bg-brand-50 text-brand-700"
                          )}
                        >
                          AI
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-200/70 p-3">
        <div className="rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 p-4 text-white">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-xs font-bold">
              AR
            </div>
            <div className="leading-tight">
              <div className="text-[13px] font-semibold">Aarav Rao</div>
              <div className="text-[10px] text-slate-400">
                Head · Logistics Ops
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3 text-slate-300">
            <button className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/10">
              <Bell className="h-3.5 w-3.5" />
            </button>
            <button className="inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/10">
              <Settings className="h-3.5 w-3.5" />
            </button>
            <button className="ml-auto inline-flex h-7 w-7 items-center justify-center rounded-md hover:bg-white/10">
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function Topbar({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200/70 bg-white/80 px-8 py-4 backdrop-blur">
      <div>
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
          {subtitle}
        </div>
        <h2 className="text-[17px] font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
      </div>
      <div className="flex items-center gap-2">
        {right}
        <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
          Last 30 days
          <span className="text-slate-400">▾</span>
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800">
          Export Report
        </button>
      </div>
    </header>
  );
}
