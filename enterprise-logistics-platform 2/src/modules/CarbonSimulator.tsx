import { useState } from "react";
import { Card, CardHeader, Badge, PageHeader, Progress } from "../components/ui";
import { simulatorInputs } from "../data/mockData";
import { Leaf, IndianRupee, Zap, Package, Truck, Sparkles } from "lucide-react";
import { cn } from "../utils/cn";

type Scenario = {
  id: string;
  label: string;
  icon: typeof Truck;
  description: string;
  key: keyof typeof simulatorInputs.scenarios;
};

const scenarios: Scenario[] = [
  { id: "courier", label: "Shift Courier Mix", icon: Truck, description: "Reallocate volume to lower-emission partners", key: "courierShift" },
  { id: "consolidation", label: "Shipment Consolidation", icon: Package, description: "Batch nearby deliveries into single runs", key: "consolidation" },
  { id: "mode", label: "Mode Shift", icon: Zap, description: "Replace air freight with surface where SLA permits", key: "modeShift" },
  { id: "sustainable", label: "Sustainable Packaging", icon: Leaf, description: "Adopt recycled & compostable packaging", key: "sustainable" },
];

export default function CarbonSimulator() {
  const [active, setActive] = useState<string[]>(["courier", "consolidation"]);

  const baseline = simulatorInputs.baseline;

  // Aggregate impact
  let totalCostPct = 0;
  let totalCo2Pct = 0;
  let totalDelPct = 0;
  let totalOntimeDelta = 0;
  active.forEach((id) => {
    const s = scenarios.find((x) => x.id === id)!;
    const impact = simulatorInputs.scenarios[s.key];
    totalCostPct += impact.cost;
    totalCo2Pct += impact.co2;
    totalDelPct += impact.deliveries;
    totalOntimeDelta += impact.ontime;
  });

  const newCost = baseline.cost * (1 + totalCostPct / 100);
  const newCo2 = baseline.co2 * (1 + totalCo2Pct / 100);
  const newDel = baseline.deliveries * (1 + totalDelPct / 100);
  const newOntime = baseline.ontime + totalOntimeDelta;

  const costSaved = baseline.cost - newCost;
  const co2Saved = baseline.co2 - newCo2;
  const annualCost = costSaved * 12;
  const annualCo2 = co2Saved * 12;

  const bars = [
    { label: "Baseline", cost: baseline.cost, co2: baseline.co2, color: "#94a3b8" },
    { label: "Simulated", cost: newCost, co2: newCo2, color: "#f97316" },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Carbon Reduction Simulator"
        title="Simulate Sustainability + Cost Trade-offs"
        description="Toggle logistics levers and instantly see projected impact on annual cost, CO₂ emissions and delivery performance. Every action shows twin business + ESG outcomes."
      />

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Scenario toggles */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Optimization Levers"
            subtitle="Enable one or more scenarios"
            badge={<Badge tone="brand">{active.length} active</Badge>}
          />
          <div className="space-y-2">
            {scenarios.map((s) => {
              const Icon = s.icon;
              const on = active.includes(s.id);
              return (
                <button
                  key={s.id}
                  onClick={() =>
                    setActive((a) => (a.includes(s.id) ? a.filter((x) => x !== s.id) : [...a, s.id]))
                  }
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border p-3 text-left transition",
                    on
                      ? "border-brand-400 bg-brand-50/50"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  )}
                >
                  <div
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                      on ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-600"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] font-semibold text-slate-900">{s.label}</span>
                      <div
                        className={cn(
                          "relative h-5 w-9 rounded-full transition",
                          on ? "bg-brand-500" : "bg-slate-200"
                        )}
                      >
                        <div
                          className={cn(
                            "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition",
                            on ? "left-[18px]" : "left-0.5"
                          )}
                        />
                      </div>
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">{s.description}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-xl bg-slate-900 p-4 text-white">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-brand-300">
              <Sparkles className="h-3.5 w-3.5" /> AI Insight
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Combining <b className="text-white">courier reallocation</b> with{" "}
              <b className="text-white">shipment consolidation</b> delivers a compounding{" "}
              <b className="text-brand-300">₹{(annualCost / 1_00_00_000).toFixed(2)} Cr</b> in annual savings and{" "}
              <b className="text-emerald-300">{annualCo2.toFixed(0)} tCO₂e</b> reduction with negligible impact on SLA.
            </p>
          </div>
        </Card>

        {/* Results */}
        <div className="space-y-4 lg:col-span-3">
          <Card className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-brand-500/20 blur-3xl" />
            <div className="relative">
              <CardHeader
                title="Twin Optimization Outcome"
                subtitle="Business + ESG impact projected annually"
                badge={<Badge tone="brand">Live simulation</Badge>}
              />
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-950/40 p-4 ring-1 ring-white/10">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-brand-300">
                    <IndianRupee className="h-3 w-3" /> Business Impact
                  </div>
                  <div className="mt-2 font-mono text-3xl font-bold">
                    ₹{(annualCost / 1_00_00_000).toFixed(2)}<span className="text-base text-slate-400">Cr</span>
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">Annual transportation savings</div>
                  <div className="mt-3 space-y-1.5 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Cost / shipment</span>
                      <span className="font-mono text-white">
                        ₹{(newCost / newDel).toFixed(2)} <span className="text-emerald-400">↓</span>
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">On-time delivery</span>
                      <span className="font-mono text-white">{newOntime.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-500/10 p-4 ring-1 ring-emerald-400/20">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    <Leaf className="h-3 w-3" /> ESG Impact
                  </div>
                  <div className="mt-2 font-mono text-3xl font-bold text-emerald-200">
                    {annualCo2.toFixed(0)}<span className="text-base text-emerald-400/60"> tCO₂e</span>
                  </div>
                  <div className="mt-0.5 text-xs text-emerald-200/70">Annual carbon reduction</div>
                  <div className="mt-3 space-y-1.5 text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-emerald-200/70">Equivalent trees</span>
                      <span className="font-mono text-emerald-100">{Math.round(annualCo2 * 45).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-emerald-200/70">EV-miles replaced</span>
                      <span className="font-mono text-emerald-100">{(annualCo2 * 1200).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader title="Cost Comparison" subtitle="Monthly, ₹ Cr" />
              <div className="space-y-3">
                {bars.map((b) => {
                  const pct = (b.cost / Math.max(bars[0].cost, bars[1].cost)) * 100;
                  return (
                    <div key={b.label}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-900">{b.label}</span>
                        <span className="font-mono text-slate-900">₹{(b.cost / 1_00_00_000).toFixed(2)} Cr</span>
                      </div>
                      <Progress value={pct} tone={b.label === "Simulated" ? "brand" : "slate"} />
                    </div>
                  );
                })}
              </div>
            </Card>
            <Card>
              <CardHeader title="Emissions Comparison" subtitle="Monthly, tCO₂e" />
              <div className="space-y-3">
                {bars.map((b) => {
                  const pct = (b.co2 / Math.max(bars[0].co2, bars[1].co2)) * 100;
                  return (
                    <div key={b.label}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-900">{b.label}</span>
                        <span className="font-mono text-slate-900">{b.co2.toFixed(0)} t</span>
                      </div>
                      <Progress value={pct} tone={b.label === "Simulated" ? "success" : "slate"} />
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          <Card>
            <CardHeader title="Implementation Roadmap" subtitle="3-phase rollout · 90 days" />
            <div className="space-y-3">
              {[
                { phase: "Phase 1", title: "Courier reallocation", duration: "30 days", pct: 100 },
                { phase: "Phase 2", title: "Consolidation rules", duration: "30 days", pct: 60 },
                { phase: "Phase 3", title: "Sustainable packaging rollout", duration: "30 days", pct: 20 },
              ].map((p) => (
                <div key={p.phase}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Badge tone="brand">{p.phase}</Badge>
                      <span className="font-medium text-slate-900">{p.title}</span>
                    </div>
                    <span className="font-mono text-slate-500">{p.duration}</span>
                  </div>
                  <Progress value={p.pct} tone="brand" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
