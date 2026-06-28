import { useState } from "react";
import { Card, CardHeader, Badge, PageHeader } from "../components/ui";
import { paretoAnalysis, forecast, riskHeatmap, couriers } from "../data/mockData";
import {
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Line,
  Legend,
  AreaChart,
  Area,
  ComposedChart,
} from "recharts";
import { TrendingUp, Activity, BarChart3, Target, Gauge, Layers } from "lucide-react";
import { cn } from "../utils/cn";

const tabs = [
  { id: "pareto", label: "Pareto (80/20)", icon: BarChart3 },
  { id: "abc", label: "ABC Analysis", icon: Layers },
  { id: "forecast", label: "Forecasting", icon: TrendingUp },
  { id: "variance", label: "Cost Variance", icon: Activity },
  { id: "risk", label: "Risk Heatmap", icon: Target },
  { id: "sla", label: "SLA Analysis", icon: Gauge },
];

export default function AnalyticsLab() {
  const [active, setActive] = useState("pareto");

  return (
    <div>
      <PageHeader
        eyebrow="Business Analytics Lab"
        title="Advanced Analytics Workspace"
        description="An enterprise-grade analytics environment combining Pareto analysis, ABC classification, forecasting, variance analysis and risk heatmaps. Think Power BI embedded into your logistics stack."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const is = active === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition",
                is
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {active === "pareto" && (
        <Card>
          <CardHeader
            title="Pareto Analysis · Transportation Cost by Courier"
            subtitle="80% of spend comes from 20% of partners — focus optimization here"
            badge={<Badge tone="brand">80/20 rule</Badge>}
          />
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={paretoAnalysis} margin={{ top: 10, right: 20, left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="courier" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="l" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="r" orientation="right" stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                  <Bar yAxisId="l" dataKey="cost" name="Cost (₹ Cr)" fill="#f97316" radius={[6, 6, 0, 0]} barSize={28} />
                  <Line yAxisId="r" type="monotone" dataKey="cum" name="Cumulative %" stroke="#0f172a" strokeWidth={2.5} dot={{ r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Key insight</div>
              <div className="rounded-xl bg-brand-50 p-4 text-sm text-slate-800 ring-1 ring-brand-100">
                The top <b>2 couriers</b> account for <b className="text-brand-700">53%</b> of all transportation spend. Renegotiating rates or consolidating volume on these partners alone could unlock{" "}
                <b className="text-brand-700">₹14.2L / month</b> in savings.
              </div>
              <div className="mt-4 space-y-2">
                  {paretoAnalysis.map((p) => (
                    <div key={p.courier} className="flex items-center justify-between rounded-lg border border-slate-100 p-2 text-xs">
                      <span className="font-medium text-slate-900">{p.courier}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-600">₹{p.cost} Cr</span>
                      <span className={cn("font-mono font-semibold", p.cum <= 80 ? "text-brand-600" : "text-slate-400")}>
                        {p.cum.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      )}

      {active === "abc" && (
        <Card>
          <CardHeader
            title="ABC Analysis · SKU classification by logistics value"
            subtitle="A = high value/high velocity · B = moderate · C = tail"
          />
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              { tier: "A", share: 18, revenue: 68, count: 1240, color: "#f97316", description: "High-value · High-velocity. Prioritize premium courier allocation and tighter SLAs." },
              { tier: "B", share: 32, revenue: 24, count: 4820, color: "#0f172a", description: "Balanced tier. Optimize courier mix based on destination and weight." },
              { tier: "C", share: 50, revenue: 8, count: 12640, color: "#94a3b8", description: "Long-tail SKUs. Standardize on lowest-cost partner; review quarterly." },
            ].map((t) => (
              <div
                key={t.tier}
                className="rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl font-mono text-lg font-bold text-white" style={{ background: t.color }}>
                      {t.tier}
                    </div>
                    <div>
                      <div className="text-[15px] font-semibold text-slate-900">Tier {t.tier}</div>
                      <div className="text-[11px] text-slate-500">{t.count} SKUs</div>
                    </div>
                  </div>
                  <Badge tone={t.tier === "A" ? "brand" : t.tier === "B" ? "slate" : "slate"}>
                    {t.share}% of SKUs
                  </Badge>
                </div>
                <div className="mb-3">
                  <div className="mb-1 flex justify-between text-[11px]">
                    <span className="text-slate-500">Revenue contribution</span>
                    <span className="font-mono font-semibold text-slate-900">{t.revenue}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full" style={{ width: `${t.revenue}%`, background: t.color }} />
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-600">{t.description}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {active === "forecast" && (
        <Card>
          <CardHeader
            title="Transportation Cost Forecast"
            subtitle="Holt-Winters exponential smoothing · 3-month forward"
            badge={<Badge tone="brand">Moving average</Badge>}
          />
          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={forecast} margin={{ top: 10, right: 20, left: -10 }}>
                <defs>
                  <linearGradient id="gBand" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} domain={[28, 42]} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Area type="monotone" dataKey="upper" name="Upper bound" stroke="none" fill="url(#gBand)" />
                <Area type="monotone" dataKey="lower" name="Lower bound" stroke="none" fill="#ffffff" />
                <Line type="monotone" dataKey="actual" name="Actual" stroke="#0f172a" strokeWidth={2.5} dot={{ r: 3 }} connectNulls={false} />
                <Line type="monotone" dataKey="forecast" name="Forecast" stroke="#f97316" strokeWidth={2.5} strokeDasharray="4 3" dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">Next month forecast</div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-900">₹33.60</div>
              <Badge tone="success" className="mt-1">↓ 0.9% vs Dec</Badge>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">90-day projection</div>
              <div className="mt-1 font-mono text-2xl font-bold text-slate-900">₹32.80</div>
              <Badge tone="success" className="mt-1">↓ 3.3% vs Dec</Badge>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">MAPE (accuracy)</div>
              <div className="mt-1 font-mono text-2xl font-bold text-brand-600">4.2%</div>
              <Badge tone="brand" className="mt-1">Excellent</Badge>
            </div>
          </div>
        </Card>
      )}

      {active === "variance" && (
        <Card>
          <CardHeader
            title="Cost Variance Analysis"
            subtitle="Actual vs Budget by warehouse · deviations highlighted"
          />
          <div className="-mx-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3">Warehouse</th>
                  <th className="px-5 py-3">Budget</th>
                  <th className="px-5 py-3">Actual</th>
                  <th className="px-5 py-3">Variance</th>
                  <th className="px-5 py-3">Utilization</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { w: "Delhi NCR", b: 9.1, a: 8.42 },
                  { w: "Mumbai", b: 7.5, a: 7.18 },
                  { w: "Bangalore", b: 7.2, a: 7.42 },
                  { w: "Hyderabad", b: 5.0, a: 4.92 },
                  { w: "Chennai", b: 4.5, a: 4.78 },
                  { w: "Kolkata", b: 3.6, a: 3.92 },
                ].map((r) => {
                  const v = r.a - r.b;
                  const pct = (v / r.b) * 100;
                  return (
                    <tr key={r.w} className="border-b border-slate-50 hover:bg-slate-50">
                      <td className="px-5 py-3 font-medium text-slate-900">{r.w}</td>
                      <td className="px-5 py-3 font-mono text-slate-600">₹{r.b.toFixed(2)} Cr</td>
                      <td className="px-5 py-3 font-mono text-slate-900">₹{r.a.toFixed(2)} Cr</td>
                      <td className="px-5 py-3">
                        <span className={cn("font-mono text-xs", v <= 0 ? "text-emerald-600" : "text-rose-600")}>
                          {v > 0 ? "+" : ""}₹{v.toFixed(2)} Cr ({pct.toFixed(1)}%)
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                          <div className="h-full bg-brand-500" style={{ width: `${(r.a / r.b) * 100}%` }} />
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <Badge tone={v <= 0 ? "success" : "danger"}>{v <= 0 ? "Under" : "Over"}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {active === "risk" && (
        <Card>
          <CardHeader
            title="Risk Heatmap · Zone × Courier"
            subtitle="Delay + damage + SLA breach composite score · red = high risk"
          />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="p-2 text-left text-[11px] font-semibold uppercase tracking-wider text-slate-500">Zone \ Courier</th>
                  {["Delhivery", "Ecom Express", "Blue Dart", "Xpressbees", "Ekart", "SafeExpress"].map((c) => (
                    <th key={c} className="p-2 text-center text-[11px] font-semibold uppercase tracking-wider text-slate-500">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {["North", "South", "West", "East"].map((z) => (
                  <tr key={z}>
                    <td className="p-2 text-xs font-semibold text-slate-700">{z}</td>
                    {["Delhivery", "Ecom Express", "Blue Dart", "Xpressbees", "Ekart", "SafeExpress"].map((c) => {
                      const cell = riskHeatmap.find((r) => r.zone === z && r.courier === c);
                      const v = cell?.risk ?? 0;
                      const tone =
                        v >= 60 ? "bg-rose-500 text-white" :
                        v >= 40 ? "bg-amber-400 text-white" :
                        v >= 20 ? "bg-brand-200 text-brand-900" :
                        "bg-emerald-100 text-emerald-800";
                      return (
                        <td key={c} className="p-1">
                          <div className={cn("flex h-12 items-center justify-center rounded-lg font-mono text-xs font-bold transition hover:scale-105", tone)}>
                            {v || "—"}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-4 flex items-center gap-3 text-xs">
              <span className="text-slate-500">Risk scale:</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-emerald-100" /> Low &lt;20</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-brand-200" /> Medium 20–40</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-amber-400" /> High 40–60</span>
              <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded bg-rose-500" /> Critical &gt;60</span>
            </div>
          </div>
        </Card>
      )}

      {active === "sla" && (
        <Card>
          <CardHeader
            title="SLA Performance Analysis"
            subtitle="% shipments meeting promised delivery window by courier and priority"
          />
          <div className="grid gap-4 lg:grid-cols-2">
            {["Standard", "Priority", "Express"].map((pri) => (
              <div key={pri} className="rounded-2xl border border-slate-200 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="text-[15px] font-semibold text-slate-900">{pri} Priority</div>
                  <Badge tone={pri === "Express" ? "brand" : "slate"}>{pri}</Badge>
                </div>
                <div className="space-y-2">
                  {couriers.map((c) => {
                    const base = c.sla;
                    const adj = pri === "Express" ? -4 : pri === "Priority" ? -1 : 0;
                    const val = Math.max(70, base + adj);
                    return (
                      <div key={c.id}>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                            <span className="font-medium text-slate-900">{c.name}</span>
                          </span>
                          <span className={cn(
                            "font-mono font-semibold",
                            val >= 94 ? "text-emerald-600" : val >= 90 ? "text-brand-600" : "text-rose-600"
                          )}>
                            {val.toFixed(1)}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all",
                              val >= 94 ? "bg-emerald-500" : val >= 90 ? "bg-brand-500" : "bg-rose-500"
                            )}
                            style={{ width: `${val}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
