import { Card, CardHeader, Badge, PageHeader, Progress } from "../components/ui";
import { esgTrend, esgByCourier, warehouses } from "../data/mockData";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  Legend,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Leaf, Factory, Recycle, FileText, Trees, TrendingDown, Droplets, Wind } from "lucide-react";

const COLORS_ESG = ["#22c55e", "#f97316", "#0f172a", "#0ea5e9", "#a855f7", "#eab308"];

const kpis = [
  { label: "CO₂ Emissions (YTD)", value: "2,841 t", delta: "-14.2%", positive: true, icon: Wind, tone: "success" as const },
  { label: "Sustainable Packaging", value: "78%", delta: "+18pp", positive: true, icon: Recycle, tone: "brand" as const },
  { label: "Paperless Logistics", value: "94%", delta: "+12pp", positive: true, icon: FileText, tone: "brand" as const },
  { label: "Route Optimization Impact", value: "₹1.4 Cr", delta: "saved YTD", positive: true, icon: TrendingDown, tone: "success" as const },
  { label: "Shipment Consolidation", value: "24%", delta: "+6pp YoY", positive: true, icon: Factory, tone: "brand" as const },
  { label: "Recyclable Packaging", value: "82%", delta: "+11pp", positive: true, icon: Droplets, tone: "success" as const },
];

const esgPillars = [
  { pillar: "Environmental", score: 84, items: [
    { label: "CO₂ per shipment", value: "2.14 kg", target: "≤ 2.00 kg" },
    { label: "Empty truck-miles", value: "14%", target: "≤ 10%" },
    { label: "Renewable warehouse energy", value: "62%", target: "75%" },
  ]},
  { pillar: "Social", score: 88, items: [
    { label: "Driver safety incidents", value: "0.8 / 1M km", target: "≤ 0.5" },
    { label: "Fair wage compliance", value: "98%", target: "100%" },
    { label: "Community deliveries", value: "14,280", target: "15K" },
  ]},
  { pillar: "Governance", score: 81, items: [
    { label: "Supplier ESG audits", value: "74%", target: "90%" },
    { label: "Data privacy score", value: "94%", target: "95%" },
    { label: "Board ESG representation", value: "33%", target: "40%" },
  ]},
];

export default function ESGDashboard() {
  return (
    <div>
      <PageHeader
        eyebrow="ESG Intelligence"
        title="Sustainability Performance Dashboard"
        description="Integrate environmental, social and governance metrics directly into logistics operations. Track how every shipment, courier and warehouse contributes to Portronics' net-zero 2035 commitment."
      />

      {/* Hero ESG banner */}
      <div className="mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 p-6 text-white shadow-lg shadow-emerald-200">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur">
              <Leaf className="h-3 w-3" /> ESG Score · FY26
            </div>
            <div className="mt-3 flex items-baseline gap-4">
              <div className="font-mono text-6xl font-bold tracking-tight">82<span className="text-3xl text-emerald-300">/100</span></div>
              <div>
                <div className="text-xs font-semibold text-emerald-200">▲ +8 points YoY</div>
                <div className="text-xs text-emerald-100/80">Top quartile among Indian D2C logistics operators</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 md:w-1/2">
            {esgPillars.map((p) => (
              <div key={p.pillar} className="rounded-xl bg-white/10 p-3 ring-1 ring-white/20 backdrop-blur">
                <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-200">{p.pillar[0]}</div>
                <div className="mt-0.5 font-mono text-2xl font-bold">{p.score}</div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full bg-emerald-300" style={{ width: `${p.score}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KPI grid */}
      <div className="mb-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <Card key={k.label}>
              <div className="flex items-start justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                  {k.label}
                </span>
                <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg ${
                  k.tone === "success" ? "bg-emerald-50 text-emerald-600" : "bg-brand-50 text-brand-600"
                }`}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-3 font-mono text-[26px] font-bold tracking-tight text-slate-900">
                {k.value}
              </div>
              <Badge tone={k.positive ? "success" : "danger"} className="mt-2">
                {k.delta}
              </Badge>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="CO₂ Emissions Trend"
            subtitle="Monthly transportation emissions (tonnes) · vs sustainable packaging & paperless adoption"
            badge={<Badge tone="success"><Trees className="h-3 w-3" /> ↓ 35% vs Jan</Badge>}
          />
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={esgTrend} margin={{ top: 10, right: 10, left: -10 }}>
                <defs>
                  <linearGradient id="gCO2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f172a" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gSus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Area type="monotone" dataKey="co2" name="CO₂ (t)" stroke="#0f172a" fill="url(#gCO2)" strokeWidth={2.5} />
                <Area type="monotone" dataKey="sustainable" name="Sustainable %" stroke="#22c55e" fill="url(#gSus)" strokeWidth={2} />
                <Line type="monotone" dataKey="paperless" name="Paperless %" stroke="#f97316" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="CO₂ by Courier" subtitle="kg CO₂ per shipment" />
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={esgByCourier} layout="vertical" margin={{ left: 10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} width={80} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
                <Bar dataKey="co2" radius={[0, 6, 6, 0]} barSize={14}>
                  {esgByCourier.map((_, i) => (
                    <Cell key={i} fill={COLORS_ESG[i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title="ESG by Warehouse" subtitle="Performance across 14 hubs" />
          <div className="space-y-3">
            {warehouses.map((w, i) => {
              const esgScore = 92 - i * 4 - (100 - w.utilization) * 0.1;
              const renewable = 50 + (100 - w.utilization) * 0.4 + i * 2;
              return (
                <div key={w.id}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-bold text-slate-400">{w.id}</span>
                      <span className="font-medium text-slate-900">{w.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-slate-500">Renewable {renewable.toFixed(0)}%</span>
                      <span className="font-mono font-semibold text-emerald-700">ESG {esgScore.toFixed(0)}</span>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Progress value={esgScore} tone="success" />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <CardHeader title="Initiative Mix" subtitle="Where CO₂ reduction comes from" />
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: "Route optimization", value: 34 },
                    { name: "Shipment consolidation", value: 22 },
                    { name: "Sustainable packaging", value: 18 },
                    { name: "Mode shift", value: 14 },
                    { name: "EV last-mile", value: 12 },
                  ]}
                  dataKey="value"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Cell key={i} fill={COLORS_ESG[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-1.5 text-xs">
            {[
              { name: "Route optimization", v: 34 },
              { name: "Shipment consolidation", v: 22 },
              { name: "Sustainable packaging", v: 18 },
              { name: "Mode shift", v: 14 },
              { name: "EV last-mile", v: 12 },
            ].map((x, i) => (
              <div key={x.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLORS_ESG[i] }} />
                  <span className="text-slate-600">{x.name}</span>
                </div>
                <span className="font-mono text-slate-900">{x.v}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
