import { Card, CardHeader, Badge, PageHeader, Progress } from "../components/ui";
import { aiRecommendations } from "../data/mockData";
import { Lightbulb, TrendingDown, Leaf, Zap, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "../utils/cn";

export default function AIESGRecommendations() {
  const byCategory = {
    High: aiRecommendations.filter((r) => r.priority === "High"),
    Medium: aiRecommendations.filter((r) => r.priority === "Medium"),
    Low: aiRecommendations.filter((r) => r.priority === "Low"),
  };

  const totalSavings = aiRecommendations.reduce((a, b) => a + b.savingsINR, 0);
  const totalCo2 = aiRecommendations.reduce((a, b) => a + b.co2Saved, 0);

  return (
    <div>
      <PageHeader
        eyebrow="AI ESG Advisor"
        title="Intelligent Sustainability Recommendations"
        description="Our models scan 1.2M shipments, 14 warehouses and 9 courier partners daily to surface recommendations that improve both business performance and ESG metrics simultaneously."
      />

      <div className="mb-6 grid gap-4 md:grid-cols-4">
        <Card className="relative overflow-hidden md:col-span-2">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-100/50 blur-3xl" />
          <CardHeader
            title="Total Opportunity"
            subtitle="If all recommendations are implemented"
            badge={<Badge tone="brand">{aiRecommendations.length} actions</Badge>}
          />
          <div className="relative flex items-end gap-4">
            <div>
              <div className="font-mono text-4xl font-bold text-slate-900">
                ₹{(totalSavings / 1_00_000).toFixed(1)}<span className="text-lg text-slate-400">L</span>
              </div>
              <div className="text-xs text-slate-500">monthly business savings</div>
            </div>
            <div className="h-12 w-px bg-slate-200" />
            <div>
              <div className="font-mono text-4xl font-bold text-emerald-600">
                {totalCo2}<span className="text-lg text-emerald-400"> t</span>
              </div>
              <div className="text-xs text-slate-500">CO₂e reduced monthly</div>
            </div>
          </div>
          <div className="relative mt-4 flex items-center gap-3 text-xs">
            <Badge tone="success"><CheckCircle2 className="h-3 w-3" /> Annualized ₹{(totalSavings * 12 / 1_00_00_000).toFixed(2)} Cr</Badge>
            <Badge tone="success"><Leaf className="h-3 w-3" /> {(totalCo2 * 12).toFixed(0)} tCO₂e / year</Badge>
          </div>
        </Card>

        <Card>
          <CardHeader title="By Priority" subtitle="Recommendation distribution" />
          <div className="space-y-2">
            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-slate-900">High</span>
                <span className="font-mono text-slate-900">{byCategory.High.length}</span>
              </div>
              <Progress value={(byCategory.High.length / aiRecommendations.length) * 100} tone="brand" />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-slate-900">Medium</span>
                <span className="font-mono text-slate-900">{byCategory.Medium.length}</span>
              </div>
              <Progress value={(byCategory.Medium.length / aiRecommendations.length) * 100} tone="warn" />
            </div>
            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-slate-900">Low</span>
                <span className="font-mono text-slate-900">{byCategory.Low.length}</span>
              </div>
              <Progress value={(byCategory.Low.length / aiRecommendations.length) * 100} tone="slate" />
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Confidence" subtitle="Avg. across all recommendations" />
          <div className="relative flex h-[110px] items-center justify-center">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="42" fill="none" stroke="#f1f5f9" strokeWidth="10" />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#f97316"
                strokeWidth="10"
                strokeDasharray={`${(84 / 100) * 263} 263`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-mono text-2xl font-bold text-slate-900">84%</div>
              <div className="text-[10px] uppercase tracking-wider text-slate-400">Avg confidence</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recommendation cards */}
      <div className="space-y-3">
        {aiRecommendations.map((r, idx) => {
          const cat = r.category;
          const isESG = cat === "ESG" || cat === "Cost + ESG";
          return (
            <Card key={r.id} className="overflow-hidden">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-200">
                  {isESG ? <Leaf className="h-6 w-6" /> : <Lightbulb className="h-6 w-6" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-slate-400">#{String(idx + 1).padStart(2, "0")}</span>
                    <Badge tone={r.priority === "High" ? "brand" : r.priority === "Medium" ? "warn" : "slate"}>
                      {r.priority} priority
                    </Badge>
                    <Badge tone="slate">{r.category}</Badge>
                    <Badge tone="slate">
                      <AlertTriangle className="h-3 w-3" /> {r.complexity} complexity
                    </Badge>
                    <div className="flex items-center gap-1 text-[11px] text-slate-500">
                      <Zap className="h-3 w-3" /> {r.confidence}% confidence
                    </div>
                  </div>
                  <div className="text-[15px] font-semibold text-slate-900">{r.title}</div>
                  <div className="mt-1 text-xs text-slate-500">{r.impact}</div>
                </div>

                <div className="grid shrink-0 grid-cols-2 gap-2 md:w-72">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <TrendingDown className="h-3 w-3" /> Business
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-slate-900">
                      ₹{(r.savingsINR / 1_00_000).toFixed(1)}L
                    </div>
                    <div className="text-[10px] text-slate-500">per month</div>
                  </div>
                  <div className="rounded-xl bg-emerald-50/80 p-3">
                    <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                      <Leaf className="h-3 w-3" /> ESG
                    </div>
                    <div className="mt-1 font-mono text-base font-bold text-emerald-800">
                      {r.co2Saved} t
                    </div>
                    <div className="text-[10px] text-emerald-600">CO₂e / month</div>
                  </div>
                </div>

                <button className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800">
                  Review →
                </button>
              </div>
              <div className={cn(
                "mt-4 h-1 overflow-hidden rounded-full",
                r.priority === "High" ? "bg-brand-100" : r.priority === "Medium" ? "bg-amber-100" : "bg-slate-100"
              )}>
                <div
                  className={cn(
                    "h-full rounded-full",
                    r.priority === "High" ? "bg-brand-500" : r.priority === "Medium" ? "bg-amber-500" : "bg-slate-400"
                  )}
                  style={{ width: `${r.confidence}%` }}
                />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
