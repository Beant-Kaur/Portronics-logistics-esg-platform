import {
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, CartesianGrid,
  XAxis, YAxis, Tooltip, AreaChart, Area,
} from "recharts";
import { IndianRupee, TrendingDown, PiggyBank, Layers, Sparkles, ArrowRight, Percent } from "lucide-react";
import { Card, Badge, SectionHeading, TwinScore, ProgressBar, Delta } from "@/components/ui";
import { ChartTooltip, AXIS, GRID, PALETTE } from "@/components/charts";
import { costByRegion, costByMode, costByWeight, costByCourier, optimizationOpportunities } from "@/lib/data";

const summary = [
  { label: "Monthly Transport Spend", value: "₹84.2 Cr", icon: IndianRupee, accent: "#f97316", delta: -4.2, invert: true, sub: "vs ₹88 Cr budget" },
  { label: "Identified Savings", value: "₹14.8 Cr", icon: TrendingDown, accent: "#10b981", delta: 14.7, invert: false, sub: "17.6% of spend" },
  { label: "Cost per Shipment", value: "₹75.5", icon: PiggyBank, accent: "#8b5cf6", delta: -6.1, invert: true, sub: "↓ ₹4.9 YoY" },
  { label: "Avg Margin Uplift", value: "+2.3%", icon: Percent, accent: "#3b82f6", delta: 2.3, invert: false, sub: "from freight savings" },
];

export default function CostOptimization() {
  const modeTotal = costByMode.reduce((s, d) => s + d.cost, 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {summary.map((s) => (
          <Card key={s.label} hover className="p-4">
            <div className="flex items-start justify-between">
              <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${s.accent}14`, color: s.accent }}>
                <s.icon className="h-[18px] w-[18px]" />
              </span>
              <Delta value={s.delta} invert={s.invert} />
            </div>
            <p className="mt-3 text-[12.5px] font-medium text-slate-500">{s.label}</p>
            <p className="text-[22px] font-semibold tracking-tight text-slate-900">{s.value}</p>
            <p className="text-[11.5px] text-slate-400">{s.sub}</p>
          </Card>
        ))}
      </div>

      {/* breakdown charts */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="p-5">
          <SectionHeading title="Spend by Shipping Mode" subtitle="Share of ₹84.2 Cr" icon={Layers} />
          <div className="relative h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={costByMode} dataKey="cost" nameKey="name" innerRadius={52} outerRadius={78} paddingAngle={2} strokeWidth={0}>
                  {PALETTE.map((c, i) => <Cell key={i} fill={c} />)}
                </Pie>
                <Tooltip content={<ChartTooltip unit=" Cr" />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="text-center">
                <p className="text-[11px] text-slate-400">Surface + Air</p>
                <p className="text-base font-semibold text-slate-900">{(((costByMode[0].cost + costByMode[1].cost) / modeTotal) * 100).toFixed(0)}%</p>
              </div>
            </div>
          </div>
          <div className="mt-2 space-y-1.5">
            {costByMode.map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-[12px]">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: PALETTE[i] }} />
                <span className="text-slate-600">{d.name}</span>
                <span className="ml-auto font-medium text-slate-800">₹{d.cost} Cr · {d.pct}%</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="Spend by Region" subtitle="Geographic cost concentration" icon={Layers} />
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costByRegion} layout="vertical" margin={{ left: 8, right: 8 }}>
                <CartesianGrid {...GRID} horizontal={false} />
                <XAxis type="number" {...AXIS} unit="" />
                <YAxis type="category" dataKey="name" {...AXIS} width={56} />
                <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip unit=" Cr" />} />
                <Bar dataKey="cost" name="Cost" radius={[0, 6, 6, 0]} maxBarSize={26}>
                  {costByRegion.map((_, i) => <Cell key={i} fill={i === 1 ? "#f97316" : "#fdba74"} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="Spend by Package Weight" subtitle="Where heavy freight hides" icon={Layers} />
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costByWeight} margin={{ left: -18, right: 6 }}>
                <CartesianGrid {...GRID} />
                <XAxis dataKey="band" {...AXIS} />
                <YAxis {...AXIS} width={44} unit="" />
                <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip unit=" Cr" />} />
                <Bar dataKey="cost" name="Cost" fill="#3b82f6" radius={[6, 6, 0, 0]} maxBarSize={42} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* courier pricing comparison */}
      <Card className="p-5">
        <SectionHeading title="Courier Pricing Comparison" subtitle="₹ per kg across partners — find arbitrage" icon={IndianRupee} action={<Badge tone="orange">Cheapest → Priciest</Badge>} />
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[...costByCourier].sort((a, b) => a.cost - b.cost)} layout="vertical" margin={{ left: 8, right: 16 }}>
              <CartesianGrid {...GRID} horizontal={false} />
              <XAxis type="number" {...AXIS} unit=" Cr" />
              <YAxis type="category" dataKey="name" {...AXIS} width={78} />
              <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip unit=" Cr" />} />
              <Bar dataKey="cost" name="Monthly Cost" radius={[0, 6, 6, 0]} maxBarSize={24}>
                {costByCourier.map((c, i) => <Cell key={i} fill={c.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* opportunities */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <SectionHeading title="Optimization Opportunities" subtitle="Smarter courier allocation & mode shift" icon={Sparkles}
            action={<button className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-600 hover:text-brand-700">Simulate all <ArrowRight className="h-3.5 w-3.5" /></button>} />
          <div className="grid gap-3 sm:grid-cols-2">
            {optimizationOpportunities.map((o) => (
              <div key={o.id} className="rounded-xl border border-slate-100 p-4 transition-all hover:border-brand-200 hover:shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <Badge tone={o.effort === "Low" ? "green" : o.effort === "Medium" ? "amber" : "red"}>{o.effort} effort</Badge>
                  <span className="text-right text-[13px] font-bold text-emerald-600">₹{o.saving} Cr<span className="block text-[10px] font-normal text-slate-400">/ month</span></span>
                </div>
                <p className="mt-2 text-[13px] font-medium leading-snug text-slate-800">{o.title}</p>
                {o.co2 > 0 && <p className="mt-1 text-[11.5px] text-emerald-600">↓ {o.co2} t CO₂ / month</p>}
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white">
            <div className="flex items-center gap-2">
              <PiggyBank className="h-5 w-5 text-emerald-400" />
              <h3 className="text-[15px] font-semibold">Projected Annual Savings</h3>
            </div>
            <p className="mt-3 text-3xl font-bold tracking-tight">₹177.6 Cr</p>
            <p className="text-[12px] text-slate-300">if all opportunities are executed</p>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-[11px] text-slate-300"><span>Capture rate</span><span>78%</span></div>
              <ProgressBar value={78} color="#10b981" track="rgba(255,255,255,0.14)" height={7} />
            </div>
          </Card>
          <Card className="p-5">
            <div className="h-[120px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={costByCourier} margin={{ left: -34, right: 4, top: 4, bottom: 0 }}>
                  <defs>
                    <linearGradient id="sav" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <Tooltip content={<ChartTooltip />} />
                  <Area type="monotone" dataKey="cost" stroke="#10b981" strokeWidth={2} fill="url(#sav)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="mt-2 text-center text-[12px] font-medium text-slate-500">Cumulative savings curve</p>
          </Card>
        </div>
      </div>

      <TwinScore size="lg" twin={{ business: 92, esg: 71 }} />
    </div>
  );
}
