import { Card, CardHeader, Badge, PageHeader, Progress } from "../components/ui";
import { costByWarehouse, costByMode, costByWeight, couriers } from "../data/mockData";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Line,
  Legend,
} from "recharts";
import { TrendingDown, Target, Sparkles, ArrowRight } from "lucide-react";

const COLORS = ["#f97316", "#0f172a", "#22c55e", "#0ea5e9"];

export default function CostOptimization() {
  const totalCost = costByWarehouse.reduce((a, b) => a + b.cost, 0);
  const totalBudget = costByWarehouse.reduce((a, b) => a + b.budget, 0);
  const saved = totalBudget - totalCost;
  const savingsPct = (saved / totalBudget) * 100;

  const allocations = [
    { from: "Xpressbees", to: "Delhivery", parcels: "142K", saving: "₹38.4L", co2: "-24t", tag: "High" },
    { from: "Air · 2–5kg", to: "Surface Consolidated", parcels: "64K", saving: "₹28.2L", co2: "-42t", tag: "High" },
    { from: "Blue Dart · East zone", to: "Ecom Express", parcels: "38K", saving: "₹14.8L", co2: "-8t", tag: "Med" },
    { from: "Evening departures · Pune", to: "Consolidated windows", parcels: "92K", saving: "₹9.4L", co2: "-18t", tag: "Med" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Cost Intelligence"
        title="Transportation Cost Optimization"
        description="Identify unnecessary logistics spend, compare courier pricing, and simulate smarter courier allocation to drive measurable monthly savings."
      />

      {/* Hero KPI row */}
      <div className="mb-6 grid gap-4 lg:grid-cols-4">
        <Card className="relative overflow-hidden lg:col-span-2">
          <div className="absolute right-0 top-0 h-40 w-40 -translate-y-10 translate-x-10 rounded-full bg-brand-100/60 blur-3xl" />
          <div className="relative">
            <CardHeader
              title="Expected Monthly Savings"
              subtitle="Through AI-driven courier reallocation"
              badge={<Badge tone="brand">Projected</Badge>}
            />
            <div className="flex items-end gap-3">
              <div className="font-mono text-5xl font-bold tracking-tight text-slate-900">
                ₹90.8<span className="text-2xl text-slate-400">L</span>
              </div>
              <Badge tone="success" className="mb-2">
                <TrendingDown className="h-3 w-3" /> {savingsPct.toFixed(1)}% of budget
              </Badge>
            </div>
            <div className="mt-3 text-xs text-slate-500">
              Equivalent to{" "}
              <span className="font-semibold text-slate-900">₹10.9 Cr</span> annualized ·{" "}
              <span className="font-semibold text-emerald-600">92 tCO₂e</span> reduction per month
            </div>
            <div className="mt-5 flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800">
                <Sparkles className="h-3.5 w-3.5" /> Apply recommendations
              </button>
              <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
                Export analysis
              </button>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Actual vs Budget" subtitle="YTD logistics spend" />
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-2xl font-bold text-slate-900">₹{totalCost.toFixed(1)} Cr</div>
              <div className="text-xs text-slate-500">of ₹{totalBudget.toFixed(1)} Cr budget</div>
            </div>
            <div className="text-right">
              <Badge tone="success">Under budget</Badge>
              <div className="mt-1 font-mono text-sm font-semibold text-emerald-600">-₹{saved.toFixed(1)} Cr</div>
            </div>
          </div>
          <div className="mt-4">
            <Progress value={(totalCost / totalBudget) * 100} tone="brand" />
          </div>
        </Card>

        <Card>
          <CardHeader title="Per-Shipment Cost" subtitle="Trend vs. target" />
          <div className="flex items-end gap-2">
            <span className="font-mono text-3xl font-bold text-slate-900">₹33.9</span>
            <Badge tone="success">
              <Target className="h-3 w-3" /> below ₹36
            </Badge>
          </div>
          <div className="mt-3 space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Target</span>
              <span className="font-mono text-slate-900">₹36.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Industry avg</span>
              <span className="font-mono text-slate-900">₹41.2</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Last quarter</span>
              <span className="font-mono text-slate-900">₹35.8</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Cost by Warehouse"
            subtitle="Actual spend (₹ Cr) vs allocated budget"
          />
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={costByWarehouse} margin={{ top: 10, right: 20, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="warehouse" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }}
                  cursor={{ fill: "#fef3c7", opacity: 0.3 }}
                />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Bar dataKey="budget" name="Budget" fill="#e2e8f0" radius={[6, 6, 0, 0]} barSize={18} />
                <Bar dataKey="cost" name="Actual" fill="#f97316" radius={[6, 6, 0, 0]} barSize={18} />
                <Line type="monotone" dataKey="utilization" name="Utilization %" stroke="#0f172a" strokeWidth={2} dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Mode Split" subtitle="% of shipments by mode" />
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={costByMode}
                  dataKey="value"
                  nameKey="mode"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={2}
                >
                  {costByMode.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-2">
            {costByMode.map((m, i) => (
              <div key={m.mode} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm" style={{ background: COLORS[i] }} />
                  <span className="text-slate-600">{m.mode}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-400">{m.value}%</span>
                  <span className="font-mono text-slate-900">₹{m.cost}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Cost by Package Weight" subtitle="Where the spend hides" />
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costByWeight} margin={{ top: 10, right: 10, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="bin" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
                <Bar dataKey="cost" fill="#0f172a" radius={[6, 6, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Courier Pricing Comparison" subtitle="Average ₹ / shipment by partner" />
          <div className="space-y-2.5">
            {couriers
              .slice()
              .sort((a, b) => a.transportCost - b.transportCost)
              .map((c) => {
                const min = 30;
                const max = 45;
                const pct = ((c.transportCost - min) / (max - min)) * 100;
                return (
                  <div key={c.id}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                        <span className="font-medium text-slate-900">{c.name}</span>
                      </div>
                      <span className="font-mono text-slate-900">₹{c.transportCost}</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, background: c.color }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader
          title="Optimization Opportunities"
          subtitle="Actionable courier re-allocations ranked by projected savings"
          badge={<Badge tone="brand">4 actions · ₹90.8L monthly</Badge>}
        />
        <div className="space-y-2">
          {allocations.map((a, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 transition hover:border-slate-200"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 font-mono text-sm font-bold text-brand-700">
                {i + 1}
              </div>
              <div className="flex flex-1 items-center gap-2 text-xs">
                <span className="rounded-md bg-rose-50 px-2 py-1 font-medium text-rose-700 ring-1 ring-rose-100">
                  {a.from}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                <span className="rounded-md bg-emerald-50 px-2 py-1 font-medium text-emerald-700 ring-1 ring-emerald-100">
                  {a.to}
                </span>
                <span className="ml-2 text-slate-500">· {a.parcels} parcels/mo</span>
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">Savings</div>
                  <div className="font-mono font-semibold text-slate-900">{a.saving}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-wider text-emerald-600">CO₂</div>
                  <div className="font-mono font-semibold text-emerald-700">{a.co2}</div>
                </div>
                <Badge tone={a.tag === "High" ? "brand" : "warn"}>{a.tag}</Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
