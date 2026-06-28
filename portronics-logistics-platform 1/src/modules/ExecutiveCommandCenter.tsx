import {
  Package, Wallet, Coins, Truck, PiggyBank, CloudCog, Leaf, AlertTriangle,
  Activity, ArrowRight, Sparkles,
} from "lucide-react";
import {
  ResponsiveContainer, Area, ComposedChart, Line,
  CartesianGrid, XAxis, YAxis, Tooltip, PieChart, Pie, Cell,
} from "recharts";
import { Card, KpiCard, Gauge, Badge, TwinScore, ProgressBar, SectionHeading } from "@/components/ui";
import { ChartTooltip, AXIS, GRID } from "@/components/charts";
import {
  executiveKPIs as K, costTrend, costByCourier, riskAlerts, optimizationOpportunities,
  fmtCompact, fmtNum,
} from "@/lib/data";

const levelTone: Record<string, "red" | "amber" | "orange" | "slate"> = {
  Critical: "red", High: "orange", Medium: "amber", Low: "slate",
};

export default function ExecutiveCommandCenter() {
  const cr = (n: number) => "₹" + (n / 1e7).toFixed(2) + " Cr";

  const donut = costByCourier.slice(0, 5);
  const totalCost = donut.reduce((s, d) => s + d.cost, 0);

  return (
    <div className="space-y-5">
      {/* Hero band */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Health Index */}
        <Card className="lg:col-span-2 overflow-hidden">
          <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:p-6">
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white sm:w-[200px]">
              <Gauge value={K.healthIndex.value} size={140} color="#ff8a3d" track="rgba(255,255,255,0.12)" label="Health" light />
              <div className="text-center">
                <div className="flex items-center justify-center gap-1.5">
                  <Activity className="h-4 w-4 text-emerald-400" />
                  <span className="text-sm font-semibold">Supply Chain Healthy</span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-400">+{K.healthIndex.delta}% vs last month</p>
              </div>
            </div>

            <div className="flex flex-col">
              <SectionHeading
                title="Supply Chain Health Index"
                subtitle="Composite of cost, service, capacity & ESG signals"
                icon={Sparkles}
                action={<Badge tone="green" dot>Live</Badge>}
              />
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {[
                  { l: "Cost Efficiency", v: 84, c: "#f97316" },
                  { l: "On-Time Service", v: 93.6, c: "#3b82f6" },
                  { l: "Network Capacity", v: 76, c: "#8b5cf6" },
                  { l: "ESG Performance", v: 78.4, c: "#10b981" },
                ].map((m) => (
                  <div key={m.l}>
                    <div className="mb-1.5 flex items-baseline justify-between">
                      <span className="text-[12px] font-medium text-slate-500">{m.l}</span>
                      <span className="text-[13px] font-semibold tabular-nums text-slate-800">{m.v}</span>
                    </div>
                    <ProgressBar value={m.v} color={m.c} />
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <TwinScore size="md" twin={{ business: 86, esg: 79 }} />
              </div>
            </div>
          </div>
        </Card>

        {/* Risk alerts */}
        <Card className="flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 p-5 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-red-50 text-red-500">
                <AlertTriangle className="h-[18px] w-[18px]" />
              </span>
              <div>
                <h3 className="text-[15px] font-semibold text-slate-900">AI Risk Alerts</h3>
                <p className="text-[12px] text-slate-500">{K.riskAlerts.value} active · auto-triaged</p>
              </div>
            </div>
            <Badge tone="red">-{K.riskAlerts.delta}%</Badge>
          </div>
          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {riskAlerts.map((a) => (
              <div key={a.id} className="rounded-xl border border-slate-100 p-3 transition-colors hover:bg-slate-50">
                <div className="flex items-center justify-between">
                  <Badge tone={levelTone[a.level]} dot>{a.level}</Badge>
                  <span className="text-[11px] text-slate-400">{a.time}</span>
                </div>
                <p className="mt-1.5 text-[13px] font-medium leading-snug text-slate-800">{a.title}</p>
                <p className="mt-0.5 text-[11.5px] text-slate-500">{a.detail}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* KPI grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Total Shipments" value={fmtCompact(K.shipments.value)} icon={Package} delta={K.shipments.delta} spark={K.shipments.spark} accent="#3b82f6" suffix="/mo" />
        <KpiCard label="Monthly Logistics Cost" value={cr(K.monthlyCost.value)} icon={Wallet} delta={K.monthlyCost.delta} invertDelta spark={K.monthlyCost.spark} accent="#f97316" />
        <KpiCard label="Cost per Shipment" value={(K.costPerShipment.value).toFixed(1)} prefix="₹" icon={Coins} delta={K.costPerShipment.delta} invertDelta spark={K.costPerShipment.spark} accent="#8b5cf6" />
        <KpiCard label="On-Time Delivery" value={K.onTime.value.toFixed(1)} icon={Truck} delta={K.onTime.delta} spark={K.onTime.spark} accent="#10b981" suffix="%" />
        <KpiCard label="Total Savings (run-rate)" value={cr(K.savings.value)} icon={PiggyBank} delta={K.savings.delta} spark={K.savings.spark} accent="#10b981" />
        <KpiCard label="Carbon Emissions" value={fmtNum(K.carbon.value)} icon={CloudCog} delta={K.carbon.delta} invertDelta spark={K.carbon.spark} accent="#06b6d4" suffix="t" />
        <KpiCard label="ESG Score" value={K.esgScore.value.toFixed(1)} icon={Leaf} delta={K.esgScore.delta} spark={K.esgScore.spark} accent="#10b981" suffix="/100" />
        <KpiCard label="Active Risk Alerts" value={String(K.riskAlerts.value)} icon={AlertTriangle} delta={K.riskAlerts.delta} invertDelta spark={K.riskAlerts.spark} accent="#ef4444" />
      </div>

      {/* secondary strip: warehouses, couriers, savings */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { l: "Active Warehouses", v: K.warehouses.value, sub: "6 regions · 91 zones", icon: "🏭" },
          { l: "Active Courier Partners", v: K.couriers.value, sub: "11.2L shipments/mo", icon: "🚚" },
          { l: "YTD Net Savings", v: cr(K.savings.value * 7.4), sub: "₹9.4 Cr annualized", icon: "💚" },
        ].map((s) => (
          <Card key={s.l} hover className="flex items-center gap-4 p-5">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-2xl">{s.icon}</span>
            <div>
              <p className="text-[12.5px] font-medium text-slate-500">{s.l}</p>
              <p className="text-2xl font-semibold tracking-tight text-slate-900">{s.v}</p>
              <p className="text-[11.5px] text-slate-400">{s.sub}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* charts */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-5">
          <SectionHeading title="Logistics Cost vs Budget" subtitle="Monthly spend with 3-month forward forecast" icon={Wallet}
            action={<Badge tone="orange">Forecast included</Badge>} />
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={costTrend} margin={{ left: -18, right: 6, top: 6 }}>
                <defs>
                  <linearGradient id="gCost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid {...GRID} />
                <XAxis dataKey="month" {...AXIS} />
                <YAxis {...AXIS} unit="" width={44} />
                <Tooltip content={<ChartTooltip unit=" Cr" />} />
                <Area type="monotone" dataKey="cost" name="Actual Cost" stroke="#f97316" strokeWidth={2.5} fill="url(#gCost)" />
                <Line type="monotone" dataKey="forecast" name="AI Forecast" stroke="#f97316" strokeWidth={2} strokeDasharray="5 4" dot={false} />
                <Line type="monotone" dataKey="budget" name="Budget" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="3 3" dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="Cost Share by Courier" subtitle="Top 5 partners" icon={Truck} />
          <div className="relative h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donut} dataKey="cost" nameKey="name" innerRadius={58} outerRadius={84} paddingAngle={2} strokeWidth={0}>
                  {donut.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip content={<ChartTooltip unit=" Cr" />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 grid place-items-center">
              <div className="text-center">
                <p className="text-[11px] text-slate-400">Total / mo</p>
                <p className="text-lg font-semibold text-slate-900">₹{totalCost.toFixed(1)} Cr</p>
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {donut.map((d) => (
              <div key={d.name} className="flex items-center gap-2 text-[11.5px]">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: d.color }} />
                <span className="truncate text-slate-500">{d.name}</span>
                <span className="ml-auto font-medium text-slate-700">{((d.cost / totalCost) * 100).toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* opportunities */}
      <Card className="p-5">
        <SectionHeading title="Top Optimization Opportunities" subtitle="AI-identified, ranked by twin impact" icon={Sparkles}
          action={<button className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand-600 hover:text-brand-700">View all <ArrowRight className="h-3.5 w-3.5" /></button>} />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="pb-2 font-medium">Opportunity</th>
                <th className="pb-2 text-right font-medium">Saving/mo</th>
                <th className="pb-2 text-right font-medium">CO₂ /mo</th>
                <th className="pb-2 text-center font-medium">Effort</th>
                <th className="pb-2 font-medium">Twin Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {optimizationOpportunities.map((o) => (
                <tr key={o.id} className="group">
                  <td className="py-3 pr-4 text-[13px] font-medium text-slate-800">{o.title}</td>
                  <td className="py-3 text-right text-[13px] font-semibold text-emerald-600">₹{o.saving} Cr</td>
                  <td className="py-3 text-right text-[13px] text-slate-600">{o.co2 > 0 ? `${o.co2} t` : "—"}</td>
                  <td className="py-3 text-center">
                    <Badge tone={o.effort === "Low" ? "green" : o.effort === "Medium" ? "amber" : "red"}>{o.effort}</Badge>
                  </td>
                  <td className="py-3">
                    <div className="flex w-32 items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-emerald-500" style={{ width: `${60 + o.id * 6}%` }} />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
