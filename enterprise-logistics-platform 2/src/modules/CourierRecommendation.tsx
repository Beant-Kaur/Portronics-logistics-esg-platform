import { useState } from "react";
import { Sparkles, Package, Scale, MapPin, Zap, Leaf, IndianRupee, Check } from "lucide-react";
import { Card, CardHeader, Badge, PageHeader, Progress } from "../components/ui";
import { couriers } from "../data/mockData";
import { cn } from "../utils/cn";

type FormState = {
  origin: string;
  pin: string;
  length: string;
  width: string;
  height: string;
  weight: string;
  category: string;
  priority: string;
};

const warehouses = ["Delhi NCR", "Mumbai", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad"];
const categories = ["Electronics", "Accessories", "Home", "Wearables", "Audio", "Smart Gadgets"];
const priorities = ["Standard", "Priority", "Express", "Same-Day"];

function scoreCourier(c: (typeof couriers)[0], form: FormState) {
  const priority = form.priority;
  const weight = parseFloat(form.weight) || 1;
  // Mock scoring
  let costScore = 100 - (c.transportCost - 30) * 5;
  let speedScore = 100 - c.avgDelivery * 15;
  let reliabilityScore = c.sla - c.delay * 1.5;
  let esgScore = 100 - c.emissions * 20;
  if (priority === "Express" || priority === "Same-Day") speedScore *= 1.15;
  if (priority === "Standard") costScore *= 1.1;
  if (weight > 3) costScore -= 10;
  const composite = Math.round(costScore * 0.3 + speedScore * 0.3 + reliabilityScore * 0.25 + esgScore * 0.15);
  const transit = (c.avgDelivery * (priority === "Express" ? 0.7 : priority === "Same-Day" ? 0.5 : 1)).toFixed(1);
  const savingsVsAvg = Math.round((42 - c.transportCost) * 1000) / 1000;
  return { ...c, composite, transit, savingsVsAvg, costScore, speedScore, reliabilityScore, esgScore };
}

export default function CourierRecommendation() {
  const [form, setForm] = useState<FormState>({
    origin: "Delhi NCR",
    pin: "560001",
    length: "20",
    width: "15",
    height: "10",
    weight: "1.2",
    category: "Electronics",
    priority: "Priority",
  });
  const [submitted, setSubmitted] = useState(true);

  const scored = couriers.map((c) => scoreCourier(c, form)).sort((a, b) => b.composite - a.composite);
  const top = scored[0];

  return (
    <div>
      <PageHeader
        eyebrow="AI Courier Recommendation Engine"
        title="Optimal Courier, Every Shipment"
        description="Enter shipment parameters. Our ML model scores 9 courier partners against historical performance, cost, speed, reliability and carbon footprint to recommend the best partner with explainable reasoning."
      />

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Form */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Shipment Parameters"
            subtitle="AI uses 184 features from your data lake"
            badge={<Badge tone="brand">184 features</Badge>}
          />
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Field label="Origin Warehouse" icon={<MapPin className="h-3.5 w-3.5" />}>
                <select
                  value={form.origin}
                  onChange={(e) => setForm({ ...form, origin: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:outline-none"
                >
                  {warehouses.map((w) => <option key={w}>{w}</option>)}
                </select>
              </Field>
              <Field label="Destination PIN" icon={<MapPin className="h-3.5 w-3.5" />}>
                <input
                  value={form.pin}
                  onChange={(e) => setForm({ ...form, pin: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-mono text-slate-900 focus:border-brand-500 focus:outline-none"
                />
              </Field>
            </div>
            <Field label="Package Dimensions (cm)" icon={<Package className="h-3.5 w-3.5" />}>
              <div className="grid grid-cols-3 gap-2">
                {(["length", "width", "height"] as const).map((k) => (
                  <input
                    key={k}
                    value={form[k]}
                    onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                    placeholder={k[0].toUpperCase()}
                    className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-center text-xs font-mono text-slate-900 focus:border-brand-500 focus:outline-none"
                  />
                ))}
              </div>
            </Field>
            <Field label="Weight (kg)" icon={<Scale className="h-3.5 w-3.5" />}>
              <input
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-mono text-slate-900 focus:border-brand-500 focus:outline-none"
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Product Category">
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:outline-none"
                >
                  {categories.map((w) => <option key={w}>{w}</option>)}
                </select>
              </Field>
              <Field label="Delivery Priority">
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-900 focus:border-brand-500 focus:outline-none"
                >
                  {priorities.map((w) => <option key={w}>{w}</option>)}
                </select>
              </Field>
            </div>
            <button
              onClick={() => setSubmitted(true)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              <Sparkles className="h-3.5 w-3.5" /> Generate Recommendation
            </button>
          </div>
        </Card>

        {/* Recommendation */}
        <Card className="lg:col-span-3">
          {submitted ? (
            <>
              <CardHeader
                title="AI Recommendation"
                subtitle={`For ${form.origin} → ${form.pin} · ${form.weight}kg · ${form.priority}`}
                badge={<Badge tone="brand"><Sparkles className="h-3 w-3" /> XGBoost v4.2</Badge>}
              />
              {/* Top pick */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-md bg-brand-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      <Check className="h-3 w-3" /> Optimal Partner
                    </div>
                    <div className="text-[22px] font-semibold tracking-tight">{top.name}</div>
                    <div className="mt-0.5 text-xs text-slate-400">
                      Recommended with <span className="font-bold text-brand-400">{top.composite}%</span> confidence
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-[40px] font-bold leading-none text-brand-400">{top.composite}</div>
                    <div className="text-[10px] uppercase tracking-widest text-slate-400">Composite Score</div>
                  </div>
                </div>
                <div className="relative mt-5 grid grid-cols-4 gap-3">
                  <Metric label="Est. Cost" value={`₹${top.transportCost}`} icon={<IndianRupee className="h-3 w-3" />} />
                  <Metric label="Transit" value={`${top.transit}d`} icon={<Zap className="h-3 w-3" />} />
                  <Metric label="SLA" value={`${top.sla}%`} icon={<Check className="h-3 w-3" />} />
                  <Metric label="CO₂/ship" value={`${top.emissions}kg`} icon={<Leaf className="h-3 w-3" />} />
                </div>
                <div className="relative mt-4 rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-300">
                    💡 Explainable Reasoning
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {top.name} leads on <b className="text-white">SLA ({top.sla}%)</b> and <b className="text-white">damage rate ({top.damageRate}%)</b> while maintaining competitive pricing.
                    For {form.category} shipments to PIN {form.pin}, historical delivery success is <b className="text-white">97.2%</b>.
                    Switching to this partner saves <b className="text-brand-300">₹{(top.savingsVsAvg * 1000).toFixed(0)}/shipment</b> and reduces emissions by <b className="text-emerald-300">12%</b> vs. category average.
                  </p>
                </div>
                <div className="relative mt-4 grid grid-cols-2 gap-2">
                  <div className="rounded-lg bg-slate-950/40 p-3 ring-1 ring-white/5">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">💼 Business Impact</div>
                    <div className="mt-1 font-mono text-sm font-bold text-white">
                      ₹{(top.savingsVsAvg * 1000).toFixed(0)} saved/shipment · SLA +{top.sla - 92}%
                    </div>
                  </div>
                  <div className="rounded-lg bg-emerald-500/10 p-3 ring-1 ring-emerald-400/20">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">🌱 ESG Impact</div>
                    <div className="mt-1 font-mono text-sm font-bold text-emerald-200">
                      {((2.3 - top.emissions) * 1000).toFixed(0)}g CO₂ reduced · Lower emissions tier
                    </div>
                  </div>
                </div>
              </div>

              {/* Rankings */}
              <div className="mt-4">
                <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Full ranking · {scored.length} partners scored
                </div>
                <div className="space-y-1.5">
                  {scored.map((s, i) => (
                    <div
                      key={s.id}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border p-3 transition",
                        i === 0 ? "border-brand-300 bg-brand-50/50" : "border-slate-100 bg-white hover:border-slate-200"
                      )}
                    >
                      <div className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold",
                        i === 0 ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-600"
                      )}>
                        {i + 1}
                      </div>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg text-[11px] font-bold text-white" style={{ background: s.color }}>
                        {s.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[13px] font-semibold text-slate-900">{s.name}</span>
                          {i === 0 && <Badge tone="brand">Recommended</Badge>}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500">
                          ₹{s.transportCost} · {s.transit}d · SLA {s.sla}% · {s.emissions}kg CO₂
                        </div>
                      </div>
                      <div className="w-40">
                        <Progress value={s.composite} tone={i === 0 ? "brand" : i < 3 ? "success" : "slate"} />
                        <div className="mt-0.5 text-right font-mono text-[11px] font-bold text-slate-700">
                          {s.composite}%
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-[400px] items-center justify-center text-sm text-slate-400">
              Fill in shipment parameters and click "Generate Recommendation"
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-1 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        {icon}
        {label}
      </div>
      {children}
    </label>
  );
}

function Metric({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
      <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        {icon}
        {label}
      </div>
      <div className="mt-0.5 font-mono text-sm font-bold text-white">{value}</div>
    </div>
  );
}
