import { useMemo, useState } from "react";
import {
  ResponsiveContainer, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis, Radar, ScatterChart, Scatter, XAxis, YAxis, ZAxis,
  CartesianGrid, Tooltip, Cell,
} from "recharts";
import { Trophy, Filter, Crown, Gauge as GaugeIcon } from "lucide-react";
import { Card, Badge, SectionHeading, Segmented, Field, Select, ProgressBar } from "@/components/ui";
import { ChartTooltip, AXIS, GRID } from "@/components/charts";
import { couriers, cities, warehouses, productCategories, deliveryZones } from "@/lib/data";

function scoreRow(c: typeof couriers[number]) {
  // normalize to 0-100 across dimensions (higher = better)
  const cost = 100 - ((c.costPerKg - 24) / (52 - 24)) * 100;
  const speed = 100 - ((c.avgDeliveryHrs - 19) / (52 - 19)) * 100;
  const sla = c.slaCompliance;
  const quality = 100 - ((c.damageRate - 0.28) / (1.35 - 0.28)) * 100;
  const eco = 100 - ((c.co2PerPkg - 0.62) / (0.99 - 0.62)) * 100;
  const csat = (c.csat / 5) * 100;
  const overall = +(cost * 0.22 + speed * 0.16 + sla * 0.22 + quality * 0.16 + eco * 0.12 + csat * 0.12).toFixed(1);
  return { cost: +cost.toFixed(0), speed: +speed.toFixed(0), sla: +sla.toFixed(0), quality: +quality.toFixed(0), eco: +eco.toFixed(0), csat: +csat.toFixed(0), overall };
}

export default function CourierPerformance() {
  const [city, setCity] = useState("All Cities");
  const [wh, setWh] = useState(warehouses[0].code);
  const [cat, setCat] = useState("All Categories");
  const [zone, setZone] = useState("All Zones");
  const [metric, setMetric] = useState<"cost" | "sla" | "csat" | "delay">("sla");

  const scored = useMemo(() => couriers.map((c) => ({ ...c, s: scoreRow(c) })).sort((a, b) => b.s.overall - a.s.overall), []);
  const top = scored[0];
  const radarData = ["cost", "speed", "sla", "quality", "eco", "csat"].map((dim) => {
    const row: Record<string, number | string> = { dim: dim.toUpperCase() };
    scored.slice(0, 4).forEach((c) => (row[c.short] = c.s[dim as keyof typeof c.s]));
    return row;
  });

  const metricMap = { cost: { key: "costPerKg", label: "Cost / kg (₹)", color: "#f97316" }, sla: { key: "slaCompliance", label: "SLA Compliance (%)", color: "#3b82f6" }, csat: { key: "csat", label: "CSAT (out of 5)", color: "#10b981" }, delay: { key: "delayPct", label: "Delay (%)", color: "#ef4444" } };

  return (
    <div className="space-y-5">
      {/* Filters */}
      <Card className="p-4">
        <div className="mb-3 flex items-center gap-2 text-[13px] font-semibold text-slate-700">
          <Filter className="h-4 w-4 text-brand-500" /> Segment View
          <Badge tone="orange" className="ml-1">{city !== "All Cities" ? city : "All India"} · {wh} · {cat} · {zone}</Badge>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="City"><Select value={city} onChange={setCity} options={cities} /></Field>
          <Field label="Warehouse"><Select value={wh} onChange={setWh} options={warehouses.map((w) => w.code)} /></Field>
          <Field label="Product Category"><Select value={cat} onChange={setCat} options={productCategories} /></Field>
          <Field label="Delivery Zone"><Select value={zone} onChange={setZone} options={deliveryZones} /></Field>
        </div>
      </Card>

      {/* AI Ranking banner */}
      <Card className="overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1.2fr_1fr_1fr]">
          <div className="flex items-center gap-4 bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber-400 to-brand-500 shadow-lg">
              <Crown className="h-7 w-7 text-white" />
            </div>
            <div>
              <p className="text-[12px] font-medium uppercase tracking-wide text-amber-300">AI Performance Ranking · #1</p>
              <p className="text-2xl font-bold tracking-tight">{top.name}</p>
              <p className="mt-0.5 text-[12px] text-slate-300">Best blended score across cost, service & sustainability</p>
            </div>
          </div>
          <div className="flex flex-col justify-center gap-2 border-t border-slate-100 p-6 lg:border-l lg:border-t-0">
            <p className="text-[12px] font-medium text-slate-500">Blended Intelligence Score</p>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-bold text-slate-900">{top.s.overall}</span>
              <span className="mb-1 text-[12px] text-slate-400">/ 100</span>
            </div>
            <ProgressBar value={top.s.overall} color="#f97316" />
          </div>
          <div className="grid grid-cols-3 gap-3 border-t border-slate-100 p-6 lg:border-l lg:border-t-0">
            {[{ l: "SLA", v: top.slaCompliance }, { l: "CSAT", v: top.csat }, { l: "Eco", v: top.s.eco }].map((x) => (
              <div key={x.l} className="text-center">
                <p className="text-[11px] text-slate-400">{x.l}</p>
                <p className="text-lg font-bold text-slate-900">{x.v}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Radar + scatter */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <SectionHeading title="Multi-Dimensional Benchmark" subtitle="Top 4 couriers across 6 dimensions" icon={GaugeIcon} />
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius={108}>
                <PolarGrid stroke="#e8ebf0" />
                <PolarAngleAxis dataKey="dim" tick={{ fontSize: 11, fill: "#64748b" }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                {scored.slice(0, 4).map((c) => (
                  <Radar key={c.id} dataKey={c.short} stroke={c.color} fill={c.color} fillOpacity={0.12} strokeWidth={2} />
                ))}
                <Tooltip content={<ChartTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3">
            {scored.slice(0, 4).map((c) => (
              <span key={c.id} className="flex items-center gap-1.5 text-[11.5px] text-slate-600">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ background: c.color }} />{c.name}
              </span>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="Cost vs Speed Trade-off" subtitle="Bubble = shipment volume" icon={GaugeIcon} />
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ left: -12, right: 12, top: 10, bottom: 4 }}>
                <CartesianGrid {...GRID} />
                <XAxis type="number" dataKey="avgDeliveryHrs" name="Delivery Hrs" {...AXIS} unit="h" domain={[15, 55]} />
                <YAxis type="number" dataKey="costPerKg" name="Cost/kg" {...AXIS} unit="₹" domain={[20, 55]} width={48} />
                <ZAxis type="number" dataKey="volume" range={[120, 900]} name="Volume" />
                <Tooltip cursor={{ strokeDasharray: "3 3", stroke: "#cbd5e1" }} content={<ChartTooltip />} />
                <Scatter data={couriers}>
                  {couriers.map((c) => <Cell key={c.id} fill={c.color} fillOpacity={0.8} />)}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11.5px] text-slate-400">Ideal zone: lower-left (cheap & fast) — Delhivery & Shadowfax cluster there.</p>
        </Card>
      </div>

      {/* Metric comparison bar */}
      <Card className="p-5">
        <SectionHeading title="Metric Comparison" subtitle="Toggle to compare any KPI across partners" icon={GaugeIcon}
          action={<Segmented value={metric} onChange={setMetric} options={[{ label: "Cost/kg", value: "cost" }, { label: "SLA", value: "sla" }, { label: "CSAT", value: "csat" }, { label: "Delay", value: "delay" }]} />} />
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={couriers} margin={{ left: -16, right: 6, top: 6 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="short" {...AXIS} />
              <YAxis {...AXIS} width={44} />
              <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip />} />
              <Bar dataKey={metricMap[metric].key} name={metricMap[metric].label} radius={[6, 6, 0, 0]} maxBarSize={46}>
                {couriers.map((c) => <Cell key={c.id} fill={c.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Full table */}
      <Card className="overflow-hidden">
        <div className="flex items-center gap-2 border-b border-slate-100 p-5">
          <Trophy className="h-5 w-5 text-amber-500" />
          <h3 className="text-[15px] font-semibold text-slate-900">Courier League Table</h3>
          <Badge tone="orange" className="ml-auto">AI-ranked</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left text-[12.5px]">
            <thead>
              <tr className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-medium">#</th>
                <th className="px-3 py-3 font-medium">Courier</th>
                <th className="px-3 py-3 text-right font-medium">Cost/kg</th>
                <th className="px-3 py-3 text-right font-medium">Avg Hrs</th>
                <th className="px-3 py-3 text-right font-medium">SLA %</th>
                <th className="px-3 py-3 text-right font-medium">Damage %</th>
                <th className="px-3 py-3 text-right font-medium">RTO %</th>
                <th className="px-3 py-3 text-right font-medium">Delay %</th>
                <th className="px-3 py-3 text-right font-medium">CSAT</th>
                <th className="px-3 py-3 text-right font-medium">CO₂/pkg</th>
                <th className="px-5 py-3 text-right font-medium">AI Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {scored.map((c, i) => (
                <tr key={c.id} className="transition-colors hover:bg-slate-50/70">
                  <td className="px-5 py-3">
                    <span className={`grid h-6 w-6 place-items-center rounded-lg text-[11px] font-bold ${i === 0 ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"}`}>{i + 1}</span>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                      <span className="font-semibold text-slate-800">{c.name}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-slate-700">₹{c.costPerKg}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-slate-700">{c.avgDeliveryHrs}</td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    <span className={c.slaCompliance >= 95 ? "font-semibold text-emerald-600" : "text-slate-700"}>{c.slaCompliance}</span>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-slate-700">{c.damageRate}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-slate-700">{c.rto}</td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    <span className={c.delayPct >= 9 ? "font-semibold text-red-500" : c.delayPct <= 4 ? "font-semibold text-emerald-600" : "text-slate-700"}>{c.delayPct}</span>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-slate-700">{c.csat}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-slate-700">{c.co2PerPkg}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <span className="text-[14px] font-bold tabular-nums text-slate-900">{c.s.overall}</span>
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
