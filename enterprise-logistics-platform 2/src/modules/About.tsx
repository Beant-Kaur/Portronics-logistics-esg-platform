import { Card, CardHeader, Badge } from "../components/ui";
import {
  Brain,
  Leaf,
  Target,
  Cpu,
  Database,
  BarChart3,
  Truck,
  Sparkles,
  Layers,
  Globe,
  TrendingUp,
  ShieldCheck,
  Zap,
  Boxes,
} from "lucide-react";

const stack = [
  { cat: "Frontend", items: ["React 18", "TypeScript", "Tailwind CSS", "Recharts", "Vite"] },
  { cat: "Data & ML", items: ["Python", "Pandas", "scikit-learn", "XGBoost", "Prophet"] },
  { cat: "Backend", items: ["FastAPI", "PostgreSQL", "Redis", "Kafka"] },
  { cat: "Cloud", items: ["AWS", "SageMaker", "Lambda", "S3", "CloudWatch"] },
];

const kpis = [
  { label: "Transportation cost saved", value: "₹6.4 Cr" },
  { label: "On-time delivery improvement", value: "+2.4pp" },
  { label: "CO₂ emissions reduction", value: "14.2% YoY" },
  { label: "Courier recommendation accuracy", value: "84%" },
  { label: "Forecast MAPE", value: "4.2%" },
  { label: "ESG score uplift", value: "+8 pts YoY" },
];

const roadmap = [
  { quarter: "Q1 2026", title: "LLM-powered shipment narrative", status: "In progress" },
  { quarter: "Q2 2026", title: "Computer vision for warehouse occupancy", status: "Planned" },
  { quarter: "Q3 2026", title: "Scope-3 supply chain emissions", status: "Research" },
  { quarter: "Q4 2026", title: "Autonomous courier negotiation agent", status: "Discovery" },
];

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-8 text-white shadow-xl shadow-slate-300">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <Badge tone="brand" className="bg-white/10 text-white ring-white/20 backdrop-blur">
            <Sparkles className="h-3 w-3" /> Project Vision
          </Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Portronics Logistics &<br />
            <span className="shimmer-text">ESG Intelligence Platform</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            An AI-powered decision-support platform engineered for modern supply chains. PLEIP unifies{" "}
            <b className="text-white">logistics operations</b>, <b className="text-white">cost optimization</b>, and{" "}
            <b className="text-white">ESG reporting</b> into a single intelligence surface — transforming raw shipment
            data into measurable business and sustainability outcomes.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Business Analytics", "Supply Chain Optimization", "ESG Reporting", "Data Visualization", "AI/ML"].map((t) => (
              <span key={t} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium backdrop-blur">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Business problem */}
      <section className="mb-8 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="The Business Problem"
            subtitle="What inspired this platform"
            badge={<Badge tone="brand">Problem statement</Badge>}
          />
          <div className="space-y-3 text-sm leading-relaxed text-slate-700">
            <p>
              Modern logistics networks generate petabytes of operational data — yet most decisions are still made from
              fragmented dashboards, spreadsheet exports and tribal knowledge. Courier selection, route planning,
              warehouse balancing and sustainability reporting operate in silos.
            </p>
            <p>
              The result is <b className="text-slate-900">unnecessary logistics spend</b>, <b className="text-slate-900">inconsistent delivery performance</b>,
              and <b className="text-slate-900">opaque ESG metrics</b> that can't withstand investor scrutiny. Portronics — like any D2C operator at
              scale — needs a unified intelligence layer that can answer three questions in real time:
            </p>
            <ul className="ml-4 space-y-1.5">
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" /> Which courier should carry this shipment — and why?</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" /> How much cost and carbon can we eliminate this month?</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" /> Are we on track for our net-zero 2035 commitment?</li>
            </ul>
          </div>
        </Card>

        <Card>
          <CardHeader title="Analytical Methodology" subtitle="How we generate insight" />
          <div className="space-y-3">
            {[
              { icon: Database, label: "Data integration", desc: "14 warehouses · 9 couriers · 1.28M shipments" },
              { icon: Cpu, label: "ML models", desc: "XGBoost, Prophet, K-Means, SHAP explainability" },
              { icon: Brain, label: "AI recommendations", desc: "Multi-objective · Business + ESG scoring" },
              { icon: BarChart3, label: "Advanced analytics", desc: "Pareto, ABC, variance, forecasting" },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-slate-900">{m.label}</div>
                    <div className="text-xs text-slate-500">{m.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* KPIs */}
      <section className="mb-8">
        <div className="mb-4">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">Measurable Outcomes</h2>
          <p className="text-sm text-slate-500">Operational KPIs driven by the platform across 12 months of deployment</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
          {kpis.map((k) => (
            <Card key={k.label} padding="p-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{k.label}</div>
              <div className="mt-1 font-mono text-xl font-bold text-slate-900">{k.value}</div>
            </Card>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="mb-8">
        <div className="mb-4">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">System Architecture</h2>
          <p className="text-sm text-slate-500">End-to-end stack · enterprise-grade components</p>
        </div>
        <Card>
          <div className="grid gap-3 md:grid-cols-4">
            {[
              { icon: Layers, label: "Presentation", color: "bg-brand-500", items: ["React SPA", "Recharts · D3", "Tailwind CSS", "Real-time WebSocket"] },
              { icon: Cpu, label: "Intelligence", color: "bg-slate-900", items: ["FastAPI gateway", "XGBoost · Prophet", "SHAP explanations", "Recommendation engine"] },
              { icon: Database, label: "Data layer", color: "bg-emerald-600", items: ["PostgreSQL", "Redis cache", "Kafka stream", "S3 data lake"] },
              { icon: Globe, label: "Operations", color: "bg-sky-600", items: ["AWS SageMaker", "Airflow DAGs", "CloudWatch", "PagerDuty alerts"] },
            ].map((col) => {
              const Icon = col.icon;
              return (
                <div key={col.label} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center gap-2">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${col.color} text-white`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="text-[13px] font-semibold text-slate-900">{col.label}</div>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {col.items.map((i) => (
                      <li key={i} className="flex items-center gap-1.5 text-xs text-slate-600">
                        <span className="h-1 w-1 rounded-full bg-slate-400" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Tech stack + Business + ESG value */}
      <section className="mb-8 grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader title="Technology Stack" subtitle="Enterprise-grade components" />
          <div className="space-y-3">
            {stack.map((s) => (
              <div key={s.cat}>
                <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">{s.cat}</div>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((i) => (
                    <span key={i} className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <CardHeader title="Business Value" subtitle="Why enterprises adopt PLEIP" />
          <div className="space-y-2.5">
            {[
              { icon: TrendingUp, t: "Lower transportation cost", d: "Avg ₹4 / shipment saved through smarter allocation" },
              { icon: ShieldCheck, t: "Higher SLA compliance", d: "+2.4pp on-time delivery across network" },
              { icon: Zap, t: "Faster decision cycles", d: "AI recommendations delivered in < 400 ms" },
              { icon: Boxes, t: "Operational resilience", d: "Real-time risk detection across 14 hubs" },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.t} className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-slate-900">{v.t}</div>
                    <div className="text-xs text-slate-500">{v.d}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <CardHeader title="ESG Value" subtitle="Sustainability as a competitive advantage" />
          <div className="space-y-2.5">
            {[
              { icon: Leaf, t: "Transparent carbon accounting", d: "Scope-1 & 2 emissions tracked per shipment" },
              { icon: Target, t: "Science-based targets", d: "Aligned to 1.5°C pathway · net-zero 2035" },
              { icon: Truck, t: "Supplier ESG scoring", d: "Every courier rated on emissions & practices" },
              { icon: Sparkles, t: "Regulator-ready reports", d: "Auto-generated BRSR & GRI disclosures" },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.t} className="flex items-start gap-3 rounded-xl border border-slate-100 p-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-slate-900">{v.t}</div>
                    <div className="text-xs text-slate-500">{v.d}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </section>

      {/* Roadmap */}
      <section className="mb-8">
        <div className="mb-4">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">Future AI Roadmap</h2>
          <p className="text-sm text-slate-500">Continuous expansion of intelligence capabilities</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {roadmap.map((r) => (
            <Card key={r.quarter}>
              <div className="flex items-center justify-between">
                <Badge tone="brand">{r.quarter}</Badge>
                <Badge tone={r.status === "In progress" ? "success" : "slate"}>{r.status}</Badge>
              </div>
              <div className="mt-3 text-[14px] font-semibold leading-snug text-slate-900">{r.title}</div>
            </Card>
          ))}
        </div>
      </section>

      <Card className="mb-8 bg-slate-900 text-white">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-brand-300">Portronics · PLEIP</div>
            <div className="mt-1 text-xl font-semibold tracking-tight">
              Logistics decisions, engineered with AI. Built for scale.
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-600">
              Request demo
            </button>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10">
              Read methodology
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
