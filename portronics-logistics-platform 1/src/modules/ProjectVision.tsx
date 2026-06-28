import {
  AlertTriangle, FlaskConical, Layers3, Cpu, Leaf, Rocket, ShieldCheck,
  TrendingDown, Gauge, ArrowRight, Database, Network, Brain, BarChart3, Boxes, Sparkles,
} from "lucide-react";
import { Card, Badge, SectionHeading, TwinScore } from "@/components/ui";

const stats = [
  { v: "₹9.4 Cr", l: "Annualized savings", c: "#f97316" },
  { v: "+2.3%", l: "SLA improvement", c: "#3b82f6" },
  { v: "−18%", l: "Carbon intensity", c: "#10b981" },
  { v: "11.2L", l: "Shipments / month", c: "#8b5cf6" },
];

const problem = [
  { t: "Fragmented carrier data", d: "Performance, cost and SLA data siloed across 7+ courier partners with no unified benchmark." },
  { t: "Reactive cost leakage", d: "Hidden surcharges, RTO penalties and sub-optimal mode mix quietly erode 12–18% of freight spend." },
  { t: "Opaque ESG impact", d: "Sustainability is reported annually, not embedded into daily routing and allocation decisions." },
  { t: "Manual, gut-feel allocation", d: "Courier selection relies on legacy contracts instead of data-driven, real-time performance." },
];

const method = [
  { t: "Data Fusion", d: "Unify TMS, WMS, OMS & ESG telemetry into a single shipment-grade of truth.", icon: Database },
  { t: "Statistical Modeling", d: "Pareto, ABC, variance & moving-average forecasting to surface structure in spend.", icon: BarChart3 },
  { t: "Prescriptive ML", d: "Courier ranking, route optimization & twin-impact scoring across business + ESG.", icon: Brain },
  { t: "Simulation", d: "What-if carbon & cost simulator to validate decisions before execution.", icon: FlaskConical },
];

const arch = [
  { layer: "Sources", color: "#94a3b8", icon: Database, items: ["TMS", "WMS", "OMS", "ERP", "IoT / EV Telemetry", "ESG Sensors"] },
  { layer: "Data Platform", color: "#3b82f6", icon: Network, items: ["Stream Ingestion", "Data Lake", "ETL Pipelines", "Feature Store"] },
  { layer: "Intelligence", color: "#f97316", icon: Brain, items: ["Courier Ranker", "Demand Forecast", "Route Optimizer", "ESG Scorer", "Anomaly Engine"] },
  { layer: "Application", color: "#8b5cf6", icon: Layers3, items: ["Command Center", "Recommendation Engine", "ESG Suite", "Analytics Lab"] },
  { layer: "Experience", color: "#10b981", icon: BarChart3, items: ["Dashboards", "Twin Score", "AI Alerts", "Simulators"] },
];

const stack = [
  { g: "Frontend", items: ["React 19", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Recharts"] },
  { g: "Build & Infra", items: ["Vite", "Single-file bundle", "Responsive PWA-ready", "Component design system"] },
  { g: "Analytics & AI", items: ["Prescriptive models", "Scenario simulation", "Explainable scoring", "Twin-impact framework"] },
];

const roadmap = [
  { q: "Phase 1 — Now", t: "Decision-support platform", d: "Unified dashboards, courier ranking, carbon simulator & twin score.", tone: "green" as const },
  { q: "Phase 2 — Next", t: "Automated allocation", d: "Auto-route couriers by twin score; closed-loop SLA & cost enforcement.", tone: "orange" as const },
  { q: "Phase 3 — Near", t: "Predictive control", d: "Delay prediction, demand forecasting & dynamic capacity rebalancing.", tone: "blue" as const },
  { q: "Phase 4 — Future", t: "Autonomous green ops", d: "Self-optimizing EV routing, blockchain ESG audit trail & Scope-3 net-zero.", tone: "violet" as const },
];

const kpis = ["Cost / Shipment", "On-Time %", "SLA Compliance", "Damage & RTO %", "Carbon Intensity", "ESG Score", "Warehouse Utilization", "Courier Composite Rank"];

export default function ProjectVision() {
  return (
    <div className="space-y-5">
      {/* Hero */}
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
        <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative p-6 text-white sm:p-9">
          <Badge tone="orange" className="bg-white/10 text-brand-200 ring-white/15"><Sparkles className="mr-1 h-3 w-3" /> Decision-Support Platform</Badge>
          <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Logistics &amp; ESG <span className="bg-gradient-to-r from-brand-300 to-emerald-300 bg-clip-text text-transparent">Intelligence Platform</span>
          </h1>
          <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-slate-300">
            A unified analytics system that optimizes transportation cost, courier performance and delivery reliability — while embedding sustainability into every operational decision. Built for modern enterprise supply chains, measured by twin business &amp; ESG impact.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-2xl font-bold tracking-tight" style={{ color: s.c }}>{s.v}</p>
                <p className="mt-0.5 text-[12px] text-slate-300">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Problem */}
      <Card className="p-6">
        <SectionHeading icon={AlertTriangle} title="The Business Problem" subtitle="Why a single source of logistics truth is mission-critical" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problem.map((p, i) => (
            <div key={p.t} className="rounded-2xl border border-slate-100 p-4">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-[13px] font-bold text-red-500">{i + 1}</span>
              <h4 className="mt-3 text-[14px] font-semibold text-slate-900">{p.t}</h4>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">{p.d}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Methodology */}
      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <Card className="p-6">
          <SectionHeading icon={FlaskConical} title="Analytical Methodology" subtitle="From raw telemetry to prescriptive action" />
          <div className="space-y-3">
            {method.map((m, i) => (
              <div key={m.t} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600"><m.icon className="h-[18px] w-[18px]" /></span>
                  {i < method.length - 1 && <span className="my-1 w-0.5 flex-1 bg-slate-100" />}
                </div>
                <div className="pb-2">
                  <h4 className="text-[14px] font-semibold text-slate-900">{m.t}</h4>
                  <p className="text-[12.5px] leading-relaxed text-slate-500">{m.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <SectionHeading icon={Gauge} title="KPIs Tracked" subtitle="Every metric ties to cost, service or sustainability" />
          <div className="flex flex-wrap gap-2">
            {kpis.map((k) => (
              <span key={k} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-[12.5px] font-medium text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> {k}
              </span>
            ))}
          </div>
          <div className="mt-5">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-wide text-slate-400">Signature metric</p>
            <TwinScore size="md" twin={{ business: 88, esg: 84 }} />
          </div>
        </Card>
      </div>

      {/* Architecture */}
      <Card className="p-6">
        <SectionHeading icon={Cpu} title="System Architecture" subtitle="Layered, modular & extensible" />
        <div className="space-y-2.5">
          {arch.map((a, i) => (
            <div key={a.layer} className="grid items-stretch gap-3 sm:grid-cols-[180px_1fr]">
              <div className="flex items-center gap-3 rounded-2xl px-4 py-3 text-white" style={{ background: `linear-gradient(135deg, ${a.color}, ${a.color}cc)` }}>
                <a.icon className="h-5 w-5" />
                <div>
                  <p className="text-[10px] uppercase tracking-wide opacity-80">Layer {arch.length - i}</p>
                  <p className="text-[14px] font-semibold">{a.layer}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/60 p-3">
                {a.items.map((it) => (
                  <span key={it} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-slate-600">{it}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tech stack */}
      <Card className="p-6">
        <SectionHeading icon={Layers3} title="Technology Stack" subtitle="Modern, production-grade tooling" />
        <div className="grid gap-4 sm:grid-cols-3">
          {stack.map((s) => (
            <div key={s.g} className="rounded-2xl border border-slate-100 p-4">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-wide text-brand-600">{s.g}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.items.map((it) => <span key={it} className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11.5px] font-medium text-white">{it}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Value */}
      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600"><TrendingDown className="h-[18px] w-[18px]" /></span><h3 className="text-[15px] font-semibold text-slate-900">Business Value</h3></div>
          <div className="space-y-3">
            {[["Cost / shipment", "₹80.4 → ₹75.5", "−6.1%"], ["On-time delivery", "89% → 93.6%", "+4.6 pts"], ["Annual freight savings", "₹9.4 Cr", "run-rate"], ["Idle inventory freed", "₹2.4 Cr", "re-allocated"]].map(([l, v, d]) => (
              <div key={l} className="flex items-center justify-between border-b border-slate-50 pb-3">
                <span className="text-[13px] text-slate-600">{l}</span>
                <div className="text-right">
                  <p className="text-[14px] font-bold text-slate-900">{v}</p>
                  <p className="text-[11px] font-semibold text-emerald-600">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Leaf className="h-[18px] w-[18px]" /></span><h3 className="text-[15px] font-semibold text-slate-900">ESG Value</h3></div>
          <div className="space-y-3">
            {[["Carbon intensity", "0.62 → 0.49 kg/ship", "−21%"], ["Recyclable packaging", "49% → 68%", "+19 pts"], ["Route-optimized lanes", "74% of network", "live"], ["Annual CO₂ avoided", "2,400+ tonnes", "≈ 1.1L trees"]].map(([l, v, d]) => (
              <div key={l} className="flex items-center justify-between border-b border-slate-50 pb-3">
                <span className="text-[13px] text-slate-600">{l}</span>
                <div className="text-right">
                  <p className="text-[14px] font-bold text-slate-900">{v}</p>
                  <p className="text-[11px] font-semibold text-emerald-600">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Roadmap */}
      <Card className="p-6">
        <SectionHeading icon={Rocket} title="Future AI Roadmap" subtitle="From decision-support to autonomous green operations" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((r, i) => (
            <div key={r.q} className="relative rounded-2xl border border-slate-100 p-4">
              <span className="absolute right-3 top-3 text-2xl font-bold text-slate-100">{i + 1}</span>
              <Badge tone={r.tone}>{r.q}</Badge>
              <h4 className="mt-3 text-[14px] font-semibold text-slate-900">{r.t}</h4>
              <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">{r.d}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* CTA */}
      <Card className="flex flex-col items-center gap-3 p-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-emerald-500 text-white"><ShieldCheck className="h-6 w-6" /></span>
        <h3 className="text-xl font-bold tracking-tight text-slate-900">Every decision, scored twice.</h3>
        <p className="max-w-xl text-[13.5px] text-slate-500">The Twin Optimization Score ensures PLEIP never optimizes for profit at the planet's expense — or sustainability at the cost of service.</p>
        <div className="mt-2 flex items-center gap-3 rounded-full bg-slate-900 px-5 py-2.5 text-white">
          <Boxes className="h-4 w-4 text-brand-400" />
          <span className="text-[13px] font-semibold">Business Impact</span>
          <ArrowRight className="h-4 w-4 text-slate-400" />
          <Leaf className="h-4 w-4 text-emerald-400" />
          <span className="text-[13px] font-semibold">ESG Impact</span>
        </div>
      </Card>
    </div>
  );
}
