import { useState } from "react";
import {
  ResponsiveContainer, ComposedChart, Bar, Line, BarChart, XAxis, YAxis,
  CartesianGrid, Tooltip, Cell, ReferenceLine, PieChart, Pie, Legend, ScatterChart, Scatter, ZAxis,
} from "recharts";
import { BarChart3, Sigma, TrendingUp, Route, Flame, GitBranch } from "lucide-react";
import { Card, Badge, SectionHeading } from "@/components/ui";
import { ChartTooltip, AXIS, GRID, PALETTE } from "@/components/charts";
import {
  paretoData, abcData, varianceData, forecastData, routeEfficiency, slaMatrix, riskHeatmap, kpiDecomposition,
} from "@/lib/data";

const tabs = [
  { key: "pareto", label: "Pareto & ABC", icon: Sigma },
  { key: "variance", label: "Variance & Forecast", icon: TrendingUp },
  { key: "route", label: "Route & SLA", icon: Route },
  { key: "risk", label: "Risk Heatmap", icon: Flame },
  { key: "kpi", label: "KPI Decomposition", icon: GitBranch },
] as const;

export default function AnalyticsLab() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("pareto");

  return (
    <div className="space-y-5">
      {/* tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="flex items-center gap-1.5 pr-1 text-[13px] font-semibold text-slate-700"><BarChart3 className="h-4 w-4 text-brand-500" /></span>
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-[12.5px] font-medium transition-all ${tab === t.key ? "bg-brand-500 text-white shadow-sm" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"}`}
          >
            <t.icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        ))}
      </div>

      {tab === "pareto" && <ParetoTab />}
      {tab === "variance" && <VarianceTab />}
      {tab === "route" && <RouteTab />}
      {tab === "risk" && <RiskTab />}
      {tab === "kpi" && <KpiTab />}
    </div>
  );
}

function ParetoTab() {
  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-5">
          <SectionHeading title="Pareto Analysis — Lane Volume" subtitle="80/20 rule: vital few lanes drive most volume" icon={Sigma} action={<Badge tone="orange">80% threshold</Badge>} />
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={paretoData} margin={{ left: -18, right: 8 }}>
                <CartesianGrid {...GRID} />
                <XAxis dataKey="lane" {...AXIS} angle={-25} textAnchor="end" height={60} interval={0} />
                <YAxis yAxisId="l" {...AXIS} width={44} />
                <YAxis yAxisId="r" orientation="right" {...AXIS} domain={[0, 100]} unit="%" width={44} />
                <Tooltip content={<ChartTooltip />} />
                <Bar yAxisId="l" dataKey="value" name="Volume %" radius={[5, 5, 0, 0]} maxBarSize={40}>
                  {paretoData.map((d, i) => <Cell key={i} fill={d.cumPct <= 80 ? "#f97316" : "#fdba74"} />)}
                </Bar>
                <Line yAxisId="r" type="monotone" dataKey="cumPct" name="Cumulative %" stroke="#0f172a" strokeWidth={2.2} dot={{ r: 3 }} />
                <ReferenceLine yAxisId="r" y={80} stroke="#ef4444" strokeDasharray="5 4" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="ABC Inventory Analysis" subtitle="Value concentration by class" icon={Sigma} />
          <div className="relative h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={abcData} dataKey="value" nameKey="class" innerRadius={50} outerRadius={78} paddingAngle={2} strokeWidth={0}>
                  {abcData.map((d) => <Cell key={d.class} fill={d.color} />)}
                </Pie>
                <Tooltip content={<ChartTooltip unit="%" />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-items-center"><div className="text-center"><p className="text-lg font-bold text-slate-900">68%</p><p className="text-[10px] text-slate-400">Class A value</p></div></div>
          </div>
          <div className="mt-3 space-y-2">
            {abcData.map((d) => (
              <div key={d.class} className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg text-[12px] font-bold text-white" style={{ background: d.color }}>{d.class}</span>
                <div className="flex-1">
                  <p className="text-[12.5px] font-semibold text-slate-800">{d.items}% of SKUs</p>
                  <p className="text-[11px] text-slate-400">{d.value}% of value</p>
                </div>
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full" style={{ width: `${d.value}%`, background: d.color }} /></div>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-brand-50 p-3 text-[11.5px] leading-relaxed text-brand-800">
            <b>Insight:</b> 12% of lanes (Class A) generate 68% of volume — prioritize capacity & carrier negotiation here.
          </div>
        </Card>
      </div>
    </>
  );
}

function VarianceTab() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-5">
        <SectionHeading title="Cost Variance Analysis" subtitle="Actual vs planned spend (₹ Cr)" icon={TrendingUp} />
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={varianceData} margin={{ left: -18, right: 8 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="month" {...AXIS} />
              <YAxis {...AXIS} width={44} domain={[60, 95]} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="actual" name="Actual" fill="#f97316" radius={[4, 4, 0, 0]} maxBarSize={26} />
              <Line dataKey="planned" name="Planned" stroke="#94a3b8" strokeDasharray="5 4" strokeWidth={2} dot={false} />
              <Line dataKey="variance" name="Variance" stroke="#ef4444" strokeWidth={2} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5">
        <SectionHeading title="Moving Average Forecast" subtitle="3-mo MA + forward projection" icon={TrendingUp} action={<Badge tone="blue">Forecasting</Badge>} />
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={forecastData} margin={{ left: -18, right: 8 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="month" {...AXIS} />
              <YAxis {...AXIS} width={44} domain={[60, 95]} />
              <Tooltip content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="actual" name="Actual" fill="#cbd5e1" radius={[4, 4, 0, 0]} maxBarSize={22} />
              <Line dataKey="ma" name="Moving Avg" stroke="#3b82f6" strokeWidth={2.4} dot={false} />
              <Line dataKey="forecast" name="Forecast" stroke="#f97316" strokeWidth={2.4} strokeDasharray="6 4" dot={{ r: 3, fill: "#f97316" }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function RouteTab() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Card className="p-5">
        <SectionHeading title="Route Efficiency Analysis" subtitle="Composite lane efficiency by courier" icon={Route} />
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={routeEfficiency} margin={{ left: -18, right: 8 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="name" {...AXIS} />
              <YAxis {...AXIS} width={44} domain={[0, 100]} />
              <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip />} />
              <Bar dataKey="efficiency" name="Efficiency" radius={[6, 6, 0, 0]} maxBarSize={42}>
                {routeEfficiency.map((r, i) => <Cell key={i} fill={r.efficiency > 75 ? "#10b981" : r.efficiency > 60 ? "#f59e0b" : "#ef4444"} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="p-5">
        <SectionHeading title="SLA vs Utilization" subtitle="Capacity pressure on service quality" icon={Route} />
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ left: -8, right: 12, top: 12, bottom: 4 }}>
              <CartesianGrid {...GRID} />
              <XAxis type="number" dataKey="util" name="Utilization %" {...AXIS} domain={[50, 100]} unit="%" />
              <YAxis type="number" dataKey="sla" name="SLA %" {...AXIS} domain={[85, 100]} width={42} />
              <ZAxis range={[200, 200]} />
              <Tooltip cursor={{ strokeDasharray: "3 3", stroke: "#cbd5e1" }} content={<ChartTooltip />} />
              <ReferenceLine y={95} stroke="#10b981" strokeDasharray="4 4" label={{ value: "SLA target", fontSize: 10, fill: "#10b981" }} />
              <Scatter data={slaMatrix} fill="#f97316" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11.5px] text-slate-400">Watch the inverse relationship — hubs above ~88% utilization trend below SLA target.</p>
      </Card>
    </div>
  );
}

function RiskTab() {
  const { rows, cols, values } = riskHeatmap;
  const color = (v: number) => {
    if (v >= 70) return "#dc2626";
    if (v >= 55) return "#f97316";
    if (v >= 42) return "#f59e0b";
    if (v >= 30) return "#fcd34d";
    return "#bbf7d0";
  };
  const textColor = (v: number) => (v >= 55 ? "text-white" : "text-slate-700");
  return (
    <Card className="p-5">
      <SectionHeading title="Risk Heatmap" subtitle="Severity by warehouse × risk dimension (0–100)" icon={Flame} action={<Badge tone="red">5 critical zones</Badge>} />
      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-[120px_repeat(5,1fr)] gap-1.5">
            <div />
            {cols.map((c) => <div key={c} className="pb-1 text-center text-[12px] font-semibold text-slate-500">{c}</div>)}
            {rows.map((r, ri) => (
              <RowFragment key={r} row={r} vals={values[ri]} color={color} textColor={textColor} />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3 text-[11.5px] text-slate-500">
        <span>Low</span>
        {["#bbf7d0", "#fcd34d", "#f59e0b", "#f97316", "#dc2626"].map((c) => <span key={c} className="h-3 w-8 rounded" style={{ background: c }} />)}
        <span>Critical</span>
      </div>
    </Card>
  );
}

function RowFragment({ row, vals, color, textColor }: { row: string; vals: number[]; color: (v: number) => string; textColor: (v: number) => string }) {
  return (
    <>
      <div className="flex items-center text-[12.5px] font-medium text-slate-600">{row}</div>
      {vals.map((v, i) => (
        <div key={i} className={`grid aspect-[2.6/1] place-items-center rounded-lg text-[12.5px] font-semibold ${textColor(v)}`} style={{ background: color(v) }}>{v}</div>
      ))}
    </>
  );
}

function KpiTab() {
  // waterfall positions
  let cum = 0;
  const wf = kpiDecomposition.map((d) => {
    const prev = cum;
    cum += d.value;
    return { ...d, base: Math.min(prev, cum), height: Math.abs(d.value), cum: +cum.toFixed(1) };
  });
  const total = +cum.toFixed(1);

  return (
    <Card className="p-5">
      <SectionHeading title="KPI Decomposition — Cost per Shipment" subtitle="Waterfall: what builds (or saves) the ₹62.5 landed cost" icon={GitBranch} action={<Badge tone="orange">Waterfall</Badge>} />
      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={wf} margin={{ left: -16, right: 12 }}>
            <CartesianGrid {...GRID} />
            <XAxis dataKey="stage" {...AXIS} interval={0} angle={-15} textAnchor="end" height={60} />
            <YAxis {...AXIS} width={44} domain={[0, 75]} unit="₹" />
            <Tooltip content={<ChartTooltip unit="₹" />} cursor={{ fill: "#f8fafc" }} />
            <Bar dataKey="base" stackId="a" fill="transparent" />
            <Bar dataKey="height" stackId="a" name="Amount" radius={[4, 4, 0, 0]} maxBarSize={54}>
              {wf.map((d, i) => <Cell key={i} fill={d.value < 0 ? "#10b981" : d.stage === "Base Rate" ? "#94a3b8" : PALETTE[i % PALETTE.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {kpiDecomposition.map((d) => (
          <span key={d.stage} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1 text-[11.5px] text-slate-600">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} />
            {d.stage}: <b className={d.value < 0 ? "text-emerald-600" : "text-slate-800"}>₹{d.value > 0 ? "+" : ""}{d.value}</b>
          </span>
        ))}
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-2.5 py-1 text-[11.5px] font-semibold text-white">Net: ₹{total}</span>
      </div>
    </Card>
  );
}
