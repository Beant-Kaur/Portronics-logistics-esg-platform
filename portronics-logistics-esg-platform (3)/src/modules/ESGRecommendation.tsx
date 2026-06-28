import { useMemo, useState } from "react";
import {
  ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, ZAxis,
  CartesianGrid, Tooltip, Cell, ReferenceLine,
} from "recharts";
import { Lightbulb, IndianRupee, CloudCog, Layers, Wrench, ArrowRight, TrendingUp } from "lucide-react";
import { Card, Badge, SectionHeading, TwinScore } from "@/components/ui";
import { ChartTooltip, AXIS, GRID } from "@/components/charts";
import { esgRecommendations, type EsgRec } from "@/lib/data";

const catTone: Record<EsgRec["category"], "orange" | "blue" | "green" | "violet" | "amber"> = {
  Routing: "blue", Consolidation: "orange", "Mode Shift": "green", Packaging: "violet", Allocation: "amber",
};
const prTone: Record<EsgRec["priority"], "red" | "orange" | "amber"> = { Critical: "red", High: "orange", Medium: "amber" };
const complexityAxis: Record<EsgRec["complexity"], number> = { Low: 25, Medium: 55, High: 85 };
const cats = ["All", "Routing", "Consolidation", "Mode Shift", "Packaging", "Allocation"] as const;

export default function ESGRecommendation() {
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const list = useMemo(() => (cat === "All" ? esgRecommendations : esgRecommendations.filter((r) => r.category === cat)), [cat]);

  const totSavings = esgRecommendations.reduce((s, r) => s + r.savings, 0);
  const totCo2 = esgRecommendations.reduce((s, r) => s + r.co2, 0);
  const critical = esgRecommendations.filter((r) => r.priority === "Critical").length;

  const quad = esgRecommendations.map((r) => ({
    name: r.title.slice(0, 16) + "…",
    savings: r.savings, co2: r.co2, complexity: complexityAxis[r.complexity],
    impact: (r.business + r.esg) / 2, color: prToneToColor(r.priority),
  }));

  return (
    <div className="space-y-5">
      {/* summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white">
          <div className="flex items-center gap-2"><IndianRupee className="h-5 w-5 text-brand-400" /><span className="text-[12.5px] font-medium text-slate-300">Total Annual Savings</span></div>
          <p className="mt-2 text-3xl font-bold tracking-tight">₹{totSavings} L</p>
          <p className="text-[12px] text-slate-400">across {esgRecommendations.length} recommendations</p>
        </Card>
        <Card hover className="p-5">
          <div className="flex items-center gap-2"><CloudCog className="h-5 w-5 text-emerald-500" /><span className="text-[12.5px] font-medium text-slate-500">CO₂ Reduction / yr</span></div>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{totCo2.toLocaleString("en-IN")} t</p>
          <p className="text-[12px] text-emerald-600">≈ {Math.round(totCo2 / 21).toLocaleString("en-IN")} trees</p>
        </Card>
        <Card hover className="p-5">
          <div className="flex items-center gap-2"><Layers className="h-5 w-5 text-red-500" /><span className="text-[12.5px] font-medium text-slate-500">Critical Priority</span></div>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{critical}</p>
          <p className="text-[12px] text-slate-400">high twin-impact, execute first</p>
        </Card>
      </div>

      {/* quadrant */}
      <Card className="p-5">
        <SectionHeading title="Impact vs Effort Matrix" subtitle="Top-left = quick wins · top-right = strategic bets" icon={TrendingUp} />
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ left: -8, right: 12, top: 12, bottom: 4 }}>
              <CartesianGrid {...GRID} />
              <XAxis type="number" dataKey="complexity" name="Complexity" {...AXIS} domain={[0, 100]} unit="" label={{ value: "Implementation Complexity →", position: "insideBottom", offset: -2, fontSize: 11, fill: "#94a3b8" }} />
              <YAxis type="number" dataKey="impact" name="Twin Impact" {...AXIS} domain={[40, 100]} width={42} />
              <ZAxis type="number" dataKey="savings" range={[180, 900]} name="Savings" />
              <Tooltip cursor={{ strokeDasharray: "3 3", stroke: "#cbd5e1" }} content={<ChartTooltip />} />
              <ReferenceLine y={70} stroke="#e2e8f0" strokeDasharray="4 4" />
              <ReferenceLine x={50} stroke="#e2e8f0" strokeDasharray="4 4" />
              <Scatter data={quad}>
                {quad.map((q, i) => <Cell key={i} fill={q.color} fillOpacity={0.85} />)}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="flex items-center gap-1.5 text-[13px] font-semibold text-slate-700"><Lightbulb className="h-4 w-4 text-brand-500" /> Filter</span>
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors ${cat === c ? "bg-brand-500 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"}`}>{c}</button>
        ))}
      </div>

      {/* recommendation cards */}
      <div className="grid gap-5 lg:grid-cols-2">
        {list.map((r) => (
          <Card key={r.id} hover className="flex flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <Badge tone={catTone[r.category]}>{r.category}</Badge>
                <Badge tone={prTone[r.priority]} dot>{r.priority}</Badge>
              </div>
              <Badge tone="slate"><Wrench className="mr-1 h-3 w-3" />{r.complexity}</Badge>
            </div>
            <h3 className="mt-3 text-[15px] font-semibold leading-snug text-slate-900">{r.title}</h3>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-500">{r.desc}</p>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-brand-50 p-3">
                <p className="flex items-center gap-1 text-[11px] font-medium text-brand-700"><IndianRupee className="h-3 w-3" /> Annual Savings</p>
                <p className="mt-1 text-lg font-bold text-slate-900">₹{r.savings} L</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <p className="flex items-center gap-1 text-[11px] font-medium text-emerald-700"><CloudCog className="h-3 w-3" /> CO₂ Avoided</p>
                <p className="mt-1 text-lg font-bold text-slate-900">{r.co2} t</p>
              </div>
            </div>

            <div className="mt-4">
              <TwinScore size="sm" twin={{ business: r.business, esg: r.esg }} />
            </div>

            <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
              <button className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-slate-800">Simulate <ArrowRight className="h-3.5 w-3.5" /></button>
              <button className="rounded-lg px-3 py-1.5 text-[12.5px] font-medium text-slate-500 hover:bg-slate-50">Add to roadmap</button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function prToneToColor(p: EsgRec["priority"]) {
  return p === "Critical" ? "#ef4444" : p === "High" ? "#f97316" : "#f59e0b";
}
