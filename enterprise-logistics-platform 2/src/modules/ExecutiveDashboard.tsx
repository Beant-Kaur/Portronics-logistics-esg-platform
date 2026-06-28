import {
  Package,
  Wallet,
  Truck,
  CheckCircle2,
  PiggyBank,
  Leaf,
  Award,
  Warehouse as WarehouseIcon,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import { Card, CardHeader, Stat, Badge } from "../components/ui";
import { kpis, shipmentsTrend, esgTrend, costByMode, aiRecommendations } from "../data/mockData";
import type { ViewId } from "../components/Layout";

const fmtINR = (n: number) =>
  n >= 1_00_00_000
    ? `₹${(n / 1_00_00_000).toFixed(2)} Cr`
    : n >= 1_00_000
    ? `₹${(n / 1_00_000).toFixed(2)} L`
    : `₹${n.toLocaleString("en-IN")}`;

const fmtK = (n: number) =>
  n >= 10_00_000
    ? `${(n / 10_00_000).toFixed(2)}M`
    : n >= 1_00_000
    ? `${(n / 1_00_000).toFixed(2)}L`
    : n >= 1000
    ? `${(n / 1000).toFixed(1)}K`
    : `${n}`;

export default function ExecutiveDashboard({ onNav }: { onNav: (v: ViewId) => void }) {
  const health = [
    {
      name: "Health",
      value: kpis.supplyChainHealthIndex,
      fill: "#f97316",
    },
  ];

  const riskAlerts = [
    { level: "Critical", label: "East India surface delays spike", tag: "danger" as const, courier: "Xpressbees · East" },
    { level: "Warning", label: "Mumbai hub utilization > 90%", tag: "warn" as const, courier: "WH-BOM" },
    { level: "Advisory", label: "Air freight costs trending up", tag: "info" as const, courier: "2–5kg category" },
    { level: "Info", label: "Blue Dart SLA breach risk on 12 SKUs", tag: "slate" as const, courier: "South region" },
  ];

  return (
    <div className="space-y-6">
      {/* KPI GRID */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <Stat
          label="Total Shipments"
          value={fmtK(kpis.totalShipments)}
          delta={{ value: "8.4%", positive: true }}
          tone="brand"
          icon={<Package className="h-3.5 w-3.5" />}
        />
        <Stat
          label="Logistics Cost"
          value={fmtINR(kpis.monthlyLogisticsCost)}
          delta={{ value: "3.1%", positive: true }}
          tone="default"
          icon={<Wallet className="h-3.5 w-3.5" />}
        />
        <Stat
          label="Cost / Shipment"
          value={`₹${kpis.transportationCostPerShipment}`}
          delta={{ value: "₹1.82", positive: true }}
          tone="success"
          icon={<TrendingUp className="h-3.5 w-3.5" />}
          mono
        />
        <Stat
          label="On-Time Delivery"
          value={`${kpis.onTimeDelivery}%`}
          delta={{ value: "0.9pp", positive: true }}
          tone="success"
          icon={<CheckCircle2 className="h-3.5 w-3.5" />}
        />
        <Stat
          label="Total Savings"
          value={fmtINR(kpis.totalSavings)}
          delta={{ value: "12.4%", positive: true }}
          tone="brand"
          icon={<PiggyBank className="h-3.5 w-3.5" />}
        />
        <Stat
          label="Carbon (tCO₂e)"
          value={kpis.carbonEmissions.toFixed(0)}
          delta={{ value: "14.2%", positive: true }}
          tone="success"
          icon={<Leaf className="h-3.5 w-3.5" />}
        />
      </div>

      {/* SECONDARY KPIs */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
        <Stat label="ESG Score" value={`${kpis.esgScore}/100`} tone="success" icon={<Award className="h-3.5 w-3.5" />} />
        <Stat label="Warehouses" value={`${kpis.activeWarehouses}`} icon={<WarehouseIcon className="h-3.5 w-3.5" />} />
        <Stat label="Courier Partners" value={`${kpis.activeCourierPartners}`} icon={<Truck className="h-3.5 w-3.5" />} />
        <Stat label="AI Risk Alerts" value={`${kpis.aiRiskAlerts}`} tone="warn" icon={<AlertTriangle className="h-3.5 w-3.5" />} />
        <Stat label="Health Index" value={`${kpis.supplyChainHealthIndex}/100`} tone="brand" icon={<Activity className="h-3.5 w-3.5" />} />
      </div>

      {/* MAIN CHARTS ROW */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Shipments & Transportation Cost Trend"
            subtitle="Monthly volume (thousands) vs. cost per shipment (₹)"
            badge={<Badge tone="brand">Live · 12M</Badge>}
          />
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={shipmentsTrend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="gShip" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f172a" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "#0f172a",
                    border: "none",
                    borderRadius: 12,
                    color: "#fff",
                    fontSize: 12,
                    boxShadow: "0 10px 30px -10px rgba(0,0,0,0.3)",
                  }}
                  cursor={{ stroke: "#e2e8f0" }}
                />
                <Area type="monotone" dataKey="shipments" stroke="#f97316" strokeWidth={2.5} fill="url(#gShip)" />
                <Area type="monotone" dataKey="cost" stroke="#0f172a" strokeWidth={2} fill="url(#gCost)" strokeDasharray="4 3" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Supply Chain Health"
            subtitle="Composite AI score"
            right={<Badge tone="success">● Healthy</Badge>}
          />
          <div className="relative flex h-[220px] items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                innerRadius="72%"
                outerRadius="100%"
                data={health}
                startAngle={90}
                endAngle={-270}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar dataKey="value" cornerRadius={20} fill="#f97316" background={{ fill: "#f1f5f9" }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-mono text-[40px] font-bold tracking-tight text-slate-900">
                {kpis.supplyChainHealthIndex}
              </div>
              <div className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
                Index Score
              </div>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-slate-50 p-2">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Ops</div>
              <div className="text-sm font-semibold text-slate-900">91</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-2">
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Cost</div>
              <div className="text-sm font-semibold text-slate-900">84</div>
            </div>
            <div className="rounded-lg bg-brand-50 p-2">
              <div className="text-[10px] uppercase tracking-wider text-brand-600">ESG</div>
              <div className="text-sm font-semibold text-brand-700">82</div>
            </div>
          </div>
        </Card>
      </div>

      {/* ROW 3 */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader title="Shipment Mode Mix" subtitle="Cost efficiency by shipping mode" />
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costByMode} layout="vertical" margin={{ left: 10, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="mode" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} width={70} />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }}
                  cursor={{ fill: "#fef3c7", opacity: 0.4 }}
                />
                <Bar dataKey="value" fill="#f97316" radius={[0, 6, 6, 0]} barSize={14} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="ESG Performance Trajectory"
            subtitle="CO₂ emissions (t) · Sustainable packaging (%) · Paperless (%)"
            right={
              <button
                onClick={() => onNav("esg")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
              >
                Explore ESG module <ArrowUpRight className="h-3 w-3" />
              </button>
            }
          />
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={esgTrend} margin={{ top: 10, right: 10, left: -10 }}>
                <defs>
                  <linearGradient id="gLeaf" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Area type="monotone" dataKey="co2" name="CO₂ (t)" stroke="#0f172a" strokeWidth={2} fill="none" />
                <Area type="monotone" dataKey="sustainable" name="Sustainable %" stroke="#22c55e" strokeWidth={2} fill="url(#gLeaf)" />
                <Area type="monotone" dataKey="paperless" name="Paperless %" stroke="#f97316" strokeWidth={2} fill="none" strokeDasharray="4 3" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* AI ALERTS + RECOMMENDATIONS */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader
            title="AI Risk Alerts"
            subtitle="Auto-generated from live operations"
            right={<Badge tone="warn">{kpis.aiRiskAlerts} active</Badge>}
          />
          <ul className="space-y-2.5">
            {riskAlerts.map((a, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-3 transition hover:border-slate-200"
              >
                <div
                  className={`mt-0.5 h-2 w-2 shrink-0 rounded-full ${
                    a.tag === "danger"
                      ? "bg-rose-500 pulse-ring"
                      : a.tag === "warn"
                      ? "bg-amber-500"
                      : a.tag === "info"
                      ? "bg-sky-500"
                      : "bg-slate-400"
                  }`}
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-medium text-slate-900">{a.label}</span>
                    <Badge tone={a.tag}>{a.level}</Badge>
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">{a.courier}</div>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Twin Optimization · Top AI Recommendations"
            subtitle="Each action is scored for Business Impact + ESG Impact simultaneously"
            right={
              <button
                onClick={() => onNav("esg-ai")}
                className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 hover:bg-brand-100"
              >
                View all <ArrowUpRight className="h-3 w-3" />
              </button>
            }
          />
          <div className="space-y-2.5">
            {aiRecommendations.slice(0, 4).map((r) => (
              <div
                key={r.id}
                className="group rounded-xl border border-slate-100 bg-white p-4 transition hover:border-slate-200 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={r.priority === "High" ? "brand" : r.priority === "Medium" ? "warn" : "slate"}>
                        {r.priority}
                      </Badge>
                      <Badge tone="slate">{r.category}</Badge>
                      <span className="text-[11px] text-slate-500">Complexity · {r.complexity}</span>
                    </div>
                    <div className="mt-1.5 text-[13px] font-medium text-slate-900">{r.title}</div>
                    <div className="mt-0.5 text-xs text-slate-500">{r.impact}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-[11px] text-slate-400">Confidence</div>
                    <div className="font-mono text-xl font-bold text-brand-600">{r.confidence}%</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-slate-50 p-2.5">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      💼 Business
                    </div>
                    <div className="mt-0.5 font-mono text-sm font-semibold text-slate-900">
                      ₹{(r.savingsINR / 1_00_000).toFixed(1)}L saved
                    </div>
                  </div>
                  <div className="rounded-lg bg-emerald-50/70 p-2.5">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                      🌱 ESG
                    </div>
                    <div className="mt-0.5 font-mono text-sm font-semibold text-emerald-800">
                      {r.co2Saved} tCO₂e reduced
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
