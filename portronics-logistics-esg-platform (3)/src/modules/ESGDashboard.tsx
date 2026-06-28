import {
  ResponsiveContainer, BarChart, Bar, Cell, AreaChart, Area, CartesianGrid,
  XAxis, YAxis, Tooltip, RadialBarChart, RadialBar, PolarAngleAxis,
} from "recharts";
import { Leaf, Recycle, FileText, Route, Boxes, Truck, CloudCog, Users, Scale } from "lucide-react";
import { Card, Badge, SectionHeading, Gauge, ProgressBar, Delta } from "@/components/ui";
import { ChartTooltip, AXIS, GRID } from "@/components/charts";
import { esgBreakdown, sustainability, co2ByCourier, co2ByWarehouse, esgTrend } from "@/lib/data";

const pillars = [
  {
    name: "Environmental", icon: CloudCog, color: "#10b981", score: 81,
    kpis: [
      { l: "CO₂ / shipment", v: "0.84 kg", d: -12 },
      { l: "Recyclable packaging", v: "68%", d: 9 },
      { l: "EV last-mile fleet", v: "23%", d: 31 },
    ],
  },
  {
    name: "Social", icon: Users, color: "#3b82f6", score: 76,
    kpis: [
      { l: "On-time to customers", v: "93.6%", d: 2.3 },
      { l: "Driver safety index", v: "88", d: 4 },
      { l: "Local sourcing", v: "54%", d: 7 },
    ],
  },
  {
    name: "Governance", icon: Scale, color: "#f97316", score: 84,
    kpis: [
      { l: "Audit compliance", v: "100%", d: 0 },
      { l: "Data transparency", v: "92%", d: 6 },
      { l: "Supplier ESG screening", v: "79%", d: 11 },
    ],
  },
];

const adoption = [
  { l: "Paperless logistics", v: sustainability.paperlessAdoption, icon: FileText, c: "#3b82f6" },
  { l: "Route optimization", v: sustainability.routeOptimization, icon: Route, c: "#f97316" },
  { l: "Recyclable packaging", v: sustainability.recyclablePackaging, icon: Recycle, c: "#10b981" },
  { l: "Shipment consolidation", v: sustainability.shipmentConsolidation, icon: Boxes, c: "#8b5cf6" },
  { l: "Green warehouses", v: sustainability.greenWarehouses, icon: Leaf, c: "#06b6d4" },
  { l: "EV fleet adoption", v: sustainability.evFleet, icon: Truck, c: "#f59e0b" },
];

export default function ESGDashboard() {
  const radial = esgBreakdown.map((e) => ({ name: e.name, value: e.score, fill: e.color }));

  return (
    <div className="space-y-5">
      {/* Hero */}
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr_1fr]">
        <Card className="flex items-center gap-5 bg-gradient-to-br from-emerald-600 to-emerald-700 p-6 text-white">
          <Gauge value={78.4} size={132} color="#a7f3d0" track="rgba(255,255,255,0.16)" label="ESG" light />
          <div>
            <p className="text-[12px] font-medium uppercase tracking-wide text-emerald-100">Composite ESG Score</p>
            <p className="mt-1 text-3xl font-bold tracking-tight">78.4 / 100</p>
            <div className="mt-2 flex items-center gap-2">
              <Badge tone="green" className="bg-white/20 text-white ring-white/30">A− Rating</Badge>
              <span className="inline-flex items-center gap-0.5 text-[12.5px] font-semibold text-emerald-100">▲ 5.1 pts QoQ</span>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="E · S · G Pillars" subtitle="Weighted score breakdown" icon={Scale} />
          <div className="h-[150px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="38%" outerRadius="100%" data={radial} startAngle={90} endAngle={-270}>
                <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                <RadialBar background={{ fill: "#f1f5f9" }} dataKey="value" cornerRadius={10} />
                <Tooltip content={<ChartTooltip />} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div className="-mt-2 flex justify-around">
            {esgBreakdown.map((e) => (
              <div key={e.name} className="text-center">
                <p className="text-lg font-bold" style={{ color: e.color }}>{e.score}</p>
                <p className="text-[10.5px] text-slate-400">{e.name.slice(0, 5)}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="Carbon Performance" subtitle="Scope 1 + 3 transport" icon={CloudCog} />
          <div className="space-y-3 pt-1">
            <div>
              <div className="mb-1 flex justify-between text-[12px]"><span className="text-slate-500">Monthly emissions</span><span className="font-semibold text-slate-800">1,240 t CO₂</span></div>
              <ProgressBar value={84} color="#10b981" />
              <p className="mt-1 text-[11px] text-emerald-600"><Delta value={-7.8} invert /> vs baseline · target 1,100 t</p>
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[12px]"><span className="text-slate-500">Emission intensity</span><span className="font-semibold text-slate-800">0.49 kg/shipment</span></div>
              <ProgressBar value={72} color="#06b6d4" />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-[12px]"><span className="text-slate-500">Offset coverage</span><span className="font-semibold text-slate-800">42%</span></div>
              <ProgressBar value={42} color="#8b5cf6" />
            </div>
          </div>
        </Card>
      </div>

      {/* emissions charts */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <SectionHeading title="CO₂ Emissions by Courier" subtitle="Tonnes this month · target lower" icon={Truck} />
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={co2ByCourier} margin={{ left: -18, right: 6 }}>
                <CartesianGrid {...GRID} />
                <XAxis dataKey="name" {...AXIS} interval={0} angle={-18} textAnchor="end" height={50} />
                <YAxis {...AXIS} width={44} />
                <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip unit=" t" />} />
                <Bar dataKey="co2" name="CO₂" radius={[6, 6, 0, 0]} maxBarSize={40}>
                  {co2ByCourier.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="ESG Score Trend" subtitle="12-month sustainability trajectory" icon={Leaf} />
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={esgTrend} margin={{ left: -20, right: 6, top: 6 }}>
                <defs>
                  <linearGradient id="esgG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid {...GRID} />
                <XAxis dataKey="month" {...AXIS} />
                <YAxis {...AXIS} width={40} domain={[60, 90]} />
                <Tooltip content={<ChartTooltip />} />
                <Area type="monotone" dataKey="score" name="ESG Score" stroke="#10b981" strokeWidth={2.5} fill="url(#esgG)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* adoption */}
      <Card className="p-5">
        <SectionHeading title="Sustainability Adoption" subtitle="Initiatives embedded across operations" icon={Recycle} />
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {adoption.map((a) => (
            <div key={a.l}>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12.5px] font-medium text-slate-600"><a.icon className="h-4 w-4" style={{ color: a.c }} />{a.l}</span>
                <span className="text-[13px] font-bold text-slate-800">{a.v}%</span>
              </div>
              <ProgressBar value={a.v} color={a.c} />
            </div>
          ))}
        </div>
      </Card>

      {/* pillars detail */}
      <div className="grid gap-5 lg:grid-cols-3">
        {pillars.map((p) => (
          <Card key={p.name} hover className="p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl" style={{ background: `${p.color}14`, color: p.color }}><p.icon className="h-5 w-5" /></span>
              <div>
                <h3 className="text-[14px] font-semibold text-slate-900">{p.name}</h3>
                <p className="text-[11.5px] text-slate-400">Score {p.score}/100</p>
              </div>
              <span className="ml-auto text-2xl font-bold" style={{ color: p.color }}>{p.score}</span>
            </div>
            <div className="mt-4 space-y-2.5">
              {p.kpis.map((k) => (
                <div key={k.l} className="flex items-center justify-between border-t border-slate-50 pt-2.5 text-[12.5px]">
                  <span className="text-slate-500">{k.l}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800">{k.v}</span>
                    {k.d !== 0 && <Delta value={k.d} invert={k.l.includes("CO₂")} />}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <SectionHeading title="CO₂ by Warehouse" subtitle="Identify high-emission hubs for intervention" icon={Boxes} />
        <div className="h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={co2ByWarehouse} layout="vertical" margin={{ left: 8, right: 16 }}>
              <CartesianGrid {...GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} unit=" t" />
              <YAxis type="category" dataKey="name" {...AXIS} width={78} />
              <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip unit=" t" />} />
              <Bar dataKey="co2" name="CO₂" radius={[0, 6, 6, 0]} maxBarSize={22}>
                {co2ByWarehouse.map((w, i) => <Cell key={i} fill={w.co2 > 180 ? "#ef4444" : w.co2 > 130 ? "#f59e0b" : "#10b981"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
