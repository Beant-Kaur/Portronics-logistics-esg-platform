import { useState } from "react";
import {
  Trophy,
  TrendingDown,
  ShieldCheck,
  Clock,
  PackageX,
  RotateCcw,
  Star,
  Filter,
} from "lucide-react";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from "recharts";
import { Card, CardHeader, Badge, PageHeader } from "../components/ui";
import { couriers } from "../data/mockData";
import { cn } from "../utils/cn";

const filters = [
  { label: "All Cities", active: true },
  { label: "North", active: false },
  { label: "South", active: false },
  { label: "East", active: false },
  { label: "West", active: false },
];

const categories = ["All Categories", "Electronics", "Accessories", "Home", "Wearables"];

export default function CourierPerformance() {
  const [selected, setSelected] = useState(couriers[0].id);
  const sel = couriers.find((c) => c.id === selected)!;

  const radarData = [
    { metric: "Cost", ...Object.fromEntries(couriers.map((c) => [c.id, 100 - ((c.transportCost - 30) * 5)])) },
    { metric: "Speed", ...Object.fromEntries(couriers.map((c) => [c.id, 100 - c.avgDelivery * 15])) },
    { metric: "SLA", ...Object.fromEntries(couriers.map((c) => [c.id, c.sla])) },
    { metric: "CSAT", ...Object.fromEntries(couriers.map((c) => [c.id, c.csat * 20])) },
    { metric: "Quality", ...Object.fromEntries(couriers.map((c) => [c.id, 100 - c.damageRate * 30])) },
    { metric: "RTO", ...Object.fromEntries(couriers.map((c) => [c.id, 100 - c.rto * 8])) },
  ];

  const scatter = couriers.map((c) => ({
    name: c.name,
    cost: c.transportCost,
    sla: c.sla,
    volume: c.volume,
    color: c.color,
  }));

  return (
    <div>
      <PageHeader
        eyebrow="Courier Intelligence"
        title="Courier Performance Intelligence"
        description="Compare logistics partners across cost, speed, quality and ESG metrics. AI ranks partners by composite business + sustainability impact."
        right={
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
              <Filter className="h-3.5 w-3.5" /> Filters
            </button>
          </div>
        }
      />

      {/* Filter chips */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Region:
        </span>
        {filters.map((f) => (
          <button
            key={f.label}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition",
              f.active
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            )}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-4 text-xs font-medium uppercase tracking-wider text-slate-400">
          Category:
        </span>
        {categories.map((c, i) => (
          <button
            key={c}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition",
              i === 0
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Courier ranking cards */}
      <div className="mb-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {couriers.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelected(c.id)}
            className={cn(
              "group relative rounded-2xl border bg-white p-4 text-left transition",
              selected === c.id
                ? "border-brand-500 shadow-[0_8px_30px_-10px_rgba(249,115,22,0.35)]"
                : "border-slate-200 hover:border-slate-300"
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl font-mono text-sm font-bold text-white"
                  style={{ background: c.color }}
                >
                  {c.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-[14px] font-semibold text-slate-900">{c.name}</div>
                  <div className="text-xs text-slate-500">
                    {(c.volume / 1000).toFixed(0)}K shipments/mo
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-brand-50 px-2 py-1">
                <Trophy className="h-3 w-3 text-brand-600" />
                <span className="font-mono text-xs font-bold text-brand-700">
                  #{c.rank}
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">SLA</div>
                <div className="font-mono text-sm font-semibold text-slate-900">
                  {c.sla}%
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Cost</div>
                <div className="font-mono text-sm font-semibold text-slate-900">
                  ₹{c.transportCost}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Delay</div>
                <div className="font-mono text-sm font-semibold text-slate-900">
                  {c.delay}%
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title={`${sel.name} · Performance Profile`}
            subtitle="AI-weighted composite score across six KPIs"
            badge={<Badge tone="brand">Rank #{sel.rank}</Badge>}
          />
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 11, fill: "#64748b" }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9, fill: "#94a3b8" }} />
                <Radar
                  name={sel.name}
                  dataKey={sel.id}
                  stroke={sel.color}
                  fill={sel.color}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Industry Avg"
                  dataKey="ec"
                  stroke="#94a3b8"
                  fill="#94a3b8"
                  fillOpacity={0.1}
                  strokeDasharray="3 3"
                />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Cost vs. SLA Matrix" subtitle="Bubble size = shipment volume" />
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis type="number" dataKey="cost" name="Cost" domain={[30, 45]} tick={{ fontSize: 10 }} label={{ value: "₹ / shipment", position: "insideBottom", offset: -5, fontSize: 10 }} />
                <YAxis type="number" dataKey="sla" name="SLA" domain={[88, 98]} tick={{ fontSize: 10 }} label={{ value: "SLA %", angle: -90, position: "insideLeft", fontSize: 10 }} />
                <ZAxis type="number" dataKey="volume" range={[60, 600]} />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }}
                  formatter={(v, name) => [
                    String(name) === "volume"
                      ? `${(((Number(v) || 0)) / 1000).toFixed(0)}K`
                      : String(v),
                    String(name),
                  ]}
                />
                <Scatter data={scatter}>
                  {scatter.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Detailed table */}
      <Card className="mt-4 overflow-hidden">
        <CardHeader
          title="Courier Comparison Matrix"
          subtitle="Hover rows to inspect. Sorted by AI performance ranking."
        />
        <div className="-mx-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Partner</th>
                <th className="px-5 py-3">Cost/Ship</th>
                <th className="px-5 py-3">Avg Delivery</th>
                <th className="px-5 py-3">SLA</th>
                <th className="px-5 py-3">Damage</th>
                <th className="px-5 py-3">RTO</th>
                <th className="px-5 py-3">CSAT</th>
                <th className="px-5 py-3">Delay %</th>
                <th className="px-5 py-3">CO₂/Ship</th>
                <th className="px-5 py-3">AI Rank</th>
              </tr>
            </thead>
            <tbody>
              {couriers.map((c) => (
                <tr
                  key={c.id}
                  className={cn(
                    "border-b border-slate-50 transition hover:bg-brand-50/30",
                    selected === c.id && "bg-brand-50/40"
                  )}
                  onClick={() => setSelected(c.id)}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: c.color }}
                      />
                      <span className="font-medium text-slate-900">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-mono text-slate-900">₹{c.transportCost}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-slate-900">
                      <Clock className="h-3 w-3 text-slate-400" />
                      {c.avgDelivery}d
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full bg-brand-500" style={{ width: `${c.sla}%` }} />
                      </div>
                      <span className="font-mono text-xs text-slate-900">{c.sla}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-rose-600">
                      <PackageX className="h-3 w-3" />
                      {c.damageRate}%
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1 text-amber-600">
                      <RotateCcw className="h-3 w-3" />
                      {c.rto}%
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      {c.csat}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "font-mono text-xs",
                        c.delay > 8 ? "text-rose-600" : c.delay > 6 ? "text-amber-600" : "text-emerald-600"
                      )}
                    >
                      {c.delay}%
                    </span>
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-700">{c.emissions} kg</td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-xs font-bold",
                        c.rank === 1
                          ? "bg-brand-100 text-brand-800"
                          : c.rank <= 3
                          ? "bg-slate-100 text-slate-700"
                          : "bg-slate-50 text-slate-500"
                      )}
                    >
                      {c.rank === 1 ? (
                        <Trophy className="h-3 w-3" />
                      ) : c.rank <= 3 ? (
                        <ShieldCheck className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      #{c.rank}
                    </span>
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
