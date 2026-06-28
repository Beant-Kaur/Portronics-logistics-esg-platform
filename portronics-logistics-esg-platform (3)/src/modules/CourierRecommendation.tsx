import { useMemo, useState } from "react";
import {
  ResponsiveContainer, BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import {
  Sparkles, MapPin, Package, Weight, Zap, Cpu, ShieldCheck, Leaf,
  IndianRupee, Clock, CheckCircle2, TrendingDown, Route,
} from "lucide-react";
import { Card, Badge, SectionHeading, Field, Select, TwinScore, Gauge, ProgressBar } from "@/components/ui";
import { ChartTooltip, AXIS, GRID } from "@/components/charts";
import { couriers, warehouses, productCategories } from "@/lib/data";

type Priority = "Express" | "Standard" | "Economy" | "Eco-Green";
const priorities: Priority[] = ["Express", "Standard", "Economy", "Eco-Green"];

const priorityWeights: Record<Priority, { speed: number; rel: number; cost: number; eco: number }> = {
  Express: { speed: 0.4, rel: 0.3, cost: 0.2, eco: 0.1 },
  Standard: { speed: 0.25, rel: 0.3, cost: 0.3, eco: 0.15 },
  Economy: { speed: 0.1, rel: 0.3, cost: 0.45, eco: 0.15 },
  "Eco-Green": { speed: 0.1, rel: 0.2, cost: 0.3, eco: 0.4 },
};

const pinRegion = (pin: string) => {
  const d = Number(pin[0]);
  const map = ["North", "North", "West", "West", "South", "South", "East", "East"];
  return map[d] || "Central";
};

export default function CourierRecommendation() {
  const [origin, setOrigin] = useState(warehouses[0].code);
  const [pin, setPin] = useState("302001");
  const [l, setL] = useState(30);
  const [w, setW] = useState(20);
  const [h, setH] = useState(15);
  const [weight, setWeight] = useState(2.5);
  const [category, setCategory] = useState("Electronics");
  const [priority, setPriority] = useState<Priority>("Standard");

  const result = useMemo(() => {
    const volWeight = (l * w * h) / 5000;
    const chargeable = Math.max(weight, volWeight);
    const fragile = ["Electronics", "Fragile"].includes(category);
    const region = pinRegion(pin);
    const regionFactor = region === "East" ? 1.18 : region === "South" ? 1.06 : 1.0;

    const ranked = couriers
      .map((c) => {
        const surcharge = priority === "Express" ? 1.25 : priority === "Economy" || priority === "Eco-Green" ? 0.9 : 1;
        const estCost = Math.round((c.costPerKg * chargeable + 18) * surcharge * 100) / 100;
        const transit = Math.round((c.avgDeliveryHrs * regionFactor) * (priority === "Express" ? 0.7 : priority === "Eco-Green" ? 1.1 : 1));
        const co2 = +(c.co2PerPkg * chargeable).toFixed(2);

        // sub-scores 0-100
        const costScore = 100 - ((estCost - 60) / (220 - 60)) * 100;
        const speedScore = 100 - ((transit - 14) / (60 - 14)) * 100;
        const relScore = c.slaCompliance * 0.5 + (100 - c.damageRate * 30) * 0.25 + (100 - c.rto * 6) * 0.25;
        const ecoScore = 100 - ((co2 - 1.2) / (3.2 - 1.2)) * 100;
        const pw = priorityWeights[priority];
        const score = costScore * pw.cost + speedScore * pw.speed + relScore * pw.rel + ecoScore * pw.eco;

        return { ...c, estCost, transit, co2, score: +score.toFixed(1), costScore: +costScore.toFixed(0), speedScore: +speedScore.toFixed(0), relScore: +relScore.toFixed(0), ecoScore: +ecoScore.toFixed(0) };
      })
      .sort((a, b) => b.score - a.score);

    const top = ranked[0];
    const avgCost = ranked.reduce((s, r) => s + r.estCost, 0) / ranked.length;
    const avgCo2 = ranked.reduce((s, r) => s + r.co2, 0) / ranked.length;
    const saving = +(avgCost - top.estCost).toFixed(0);
    const co2Saved = +(avgCo2 - top.co2).toFixed(2);
    const confidence = Math.min(97, Math.round(70 + top.score * 0.28));

    const reasons: { label: string; tone: "green" | "orange" | "blue" | "slate"; icon: typeof ShieldCheck }[] = [];
    if (top.estCost <= avgCost) reasons.push({ label: `${saving > 0 ? Math.round((saving / avgCost) * 100) : 0}% below network avg cost`, tone: "green", icon: IndianRupee });
    if (top.slaCompliance >= 94) reasons.push({ label: `${top.slaCompliance}% SLA compliance — highly reliable`, tone: "blue", icon: ShieldCheck });
    if (top.co2PerPkg <= 0.8) reasons.push({ label: `Low carbon footprint (${top.co2} kg CO₂)`, tone: "green", icon: Leaf });
    if (top.transit <= 36) reasons.push({ label: `Fastest-in-class transit (${top.transit} hrs)`, tone: "orange", icon: Clock });
    reasons.push({ label: `Strong fit for ${fragile ? "fragile " : ""}${category}`, tone: "slate", icon: CheckCircle2 });

    return { ranked, top, chargeable: +chargeable.toFixed(2), region, saving, co2Saved, confidence, reasons, avgCost: +avgCost.toFixed(0) };
  }, [origin, pin, l, w, h, weight, category, priority]);

  const { top, ranked, confidence, reasons } = result;

  return (
    <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
      {/* INPUT */}
      <Card className="h-fit p-5">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 text-white">
            <Cpu className="h-[18px] w-[18px]" />
          </span>
          <div>
            <h3 className="text-[15px] font-semibold text-slate-900">Shipment Brief</h3>
            <p className="text-[12px] text-slate-500">AI recalculates as you type</p>
          </div>
        </div>

        <div className="space-y-3.5">
          <Field label="Origin Warehouse">
            <Select value={origin} onChange={setOrigin} options={warehouses.map((x) => `${x.code} · ${x.city}`)} />
          </Field>

          <Field label="Destination PIN Code">
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={pin}
                onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                inputMode="numeric"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-16 text-[13px] font-medium text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-slate-100 px-2 py-0.5 text-[10.5px] font-medium text-slate-500">{result.region}</span>
            </div>
          </Field>

          <Field label="Dimensions (cm)">
            <div className="grid grid-cols-3 gap-2">
              {[["L", l, setL], ["W", w, setW], ["H", h, setH]].map(([lbl, val, set]) => (
                <div key={lbl as string} className="relative">
                  <input
                    type="number"
                    value={val as number}
                    onChange={(e) => (set as (n: number) => void)(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-center text-[13px] font-medium text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                  />
                  <span className="absolute -top-2 left-2 bg-white px-1 text-[10px] font-medium text-slate-400">{lbl as string}</span>
                </div>
              ))}
            </div>
          </Field>

          <Field label={`Actual Weight · ${result.chargeable} kg chargeable`}>
            <div className="relative">
              <Weight className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input type="range" min={0.5} max={25} step={0.5} value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="pleip-range" style={{ "--rng": "#f97316", "--val": `${((weight - 0.5) / 24.5) * 100}%` } as React.CSSProperties} />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-semibold text-slate-700">{weight} kg</span>
            </div>
          </Field>

          <Field label="Product Category">
            <Select value={category} onChange={setCategory} options={productCategories} />
          </Field>

          <Field label="Delivery Priority">
            <div className="grid grid-cols-2 gap-2">
              {priorities.map((p) => {
                const Icon = p === "Express" ? Zap : p === "Eco-Green" ? Leaf : Route;
                const active = priority === p;
                return (
                  <button
                    key={p}
                    onClick={() => setPriority(p)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-[12.5px] font-medium transition-all ${active ? "border-brand-400 bg-brand-50 text-brand-700 ring-1 ring-brand-200" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}
                  >
                    <Icon className="h-3.5 w-3.5" /> {p}
                  </button>
                );
              })}
            </div>
          </Field>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 p-3 text-[11.5px] leading-relaxed text-slate-500">
          <Package className="mb-1 h-4 w-4 text-brand-500" />
          Volumetric weight <b className="text-slate-700">{((l * w * h) / 5000).toFixed(2)} kg</b> vs actual <b className="text-slate-700">{weight} kg</b>. Chargeable weight governs pricing.
        </div>
      </Card>

      {/* OUTPUT */}
      <div className="space-y-5">
        {/* Top pick */}
        <Card className="overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[1.4fr_1fr]">
            <div className="p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Badge tone="orange"><Sparkles className="mr-1 h-3 w-3" /> AI Recommendation</Badge>
                <Badge tone="green" dot>{confidence}% confidence</Badge>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl text-lg font-bold text-white" style={{ background: top.color }}>{top.short}</span>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900">{top.name}</h2>
                  <p className="text-[13px] text-slate-500">Best match for {priority.toLowerCase()} · {category} · {result.region} zone</p>
                </div>
              </div>

              {/* explainability */}
              <div className="mt-5">
                <p className="mb-2.5 text-[12px] font-semibold uppercase tracking-wide text-slate-400">Why this courier — explainable factors</p>
                <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
                  {[["Cost efficiency", top.costScore, "#f97316"], ["Delivery speed", top.speedScore, "#3b82f6"], ["Reliability", top.relScore, "#8b5cf6"], ["Eco score", top.ecoScore, "#10b981"]].map(([l2, v, c]) => (
                    <div key={l2 as string}>
                      <div className="mb-1 flex justify-between text-[11.5px]"><span className="text-slate-500">{l2}</span><span className="font-semibold text-slate-700">{v}</span></div>
                      <ProgressBar value={v as number} color={c as string} height={6} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {reasons.map((r, i) => (
                  <span key={i} className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11.5px] font-medium ring-1 ring-inset ring-slate-200 ${r.tone === "green" ? "bg-emerald-50 text-emerald-700" : r.tone === "blue" ? "bg-blue-50 text-blue-700" : r.tone === "orange" ? "bg-brand-50 text-brand-700" : "bg-slate-50 text-slate-600"}`}>
                    <r.icon className="h-3.5 w-3.5" /> {r.label}
                  </span>
                ))}
              </div>
            </div>

            {/* right metrics */}
            <div className="flex flex-col justify-center gap-4 border-t border-slate-100 bg-slate-50/50 p-5 sm:p-6 lg:border-l lg:border-t-0">
              <div className="grid place-items-center">
                <Gauge value={confidence} size={120} color="#f97316" label="Confidence" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { l: "Est. Cost", v: `₹${top.estCost}`, Icon: IndianRupee, c: "#f97316" },
                  { l: "Transit", v: `${top.transit}h`, Icon: Clock, c: "#3b82f6" },
                  { l: "CO₂", v: `${top.co2} kg`, Icon: Leaf, c: "#10b981" },
                  { l: "vs Avg", v: `₹${result.saving}`, Icon: TrendingDown, c: "#10b981" },
                ].map((m) => (
                  <div key={m.l} className="rounded-xl border border-slate-100 bg-white p-3">
                    <m.Icon className="h-4 w-4" style={{ color: m.c }} />
                    <p className="mt-1.5 text-[11px] text-slate-400">{m.l}</p>
                    <p className="text-[15px] font-bold text-slate-900">{m.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 bg-white p-5">
            <TwinScore size="lg" twin={{ business: Math.min(96, Math.round(top.score)), esg: top.ecoScore }} />
          </div>
        </Card>

        {/* carbon + alternatives */}
        <div className="grid gap-5 lg:grid-cols-2">
          <Card className="p-5">
            <SectionHeading title="Carbon Footprint Comparison" subtitle="kg CO₂ for this shipment" icon={Leaf} />
            <div className="h-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ranked.slice(0, 5)} layout="vertical" margin={{ left: 4, right: 16 }}>
                  <CartesianGrid {...GRID} horizontal={false} />
                  <XAxis type="number" {...AXIS} unit=" kg" />
                  <YAxis type="category" dataKey="short" {...AXIS} width={34} />
                  <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip unit=" kg" />} />
                  <Bar dataKey="co2" name="CO₂" radius={[0, 6, 6, 0]} maxBarSize={22}>
                    {ranked.slice(0, 5).map((_, i) => <Cell key={i} fill={i === 0 ? "#10b981" : "#cbd5e1"} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5">
            <SectionHeading title="Alternative Couriers" subtitle="Ranked next-best options" icon={Route} />
            <div className="space-y-2">
              {ranked.slice(1, 5).map((c, i) => (
                <div key={c.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition-colors hover:bg-slate-50">
                  <span className="grid h-7 w-7 place-items-center rounded-lg text-[11px] font-bold text-white" style={{ background: c.color }}>{c.short}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-slate-800">{c.name}</p>
                    <p className="text-[11.5px] text-slate-500">₹{c.estCost} · {c.transit}h · {c.co2} kg CO₂</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[15px] font-bold tabular-nums text-slate-900">{c.score}</p>
                    <p className="text-[10px] text-slate-400">#{i + 2}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
