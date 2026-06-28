import { Card, CardHeader, Badge, PageHeader, Progress } from "../components/ui";
import { warehouses } from "../data/mockData";
import { Warehouse as WarehouseIcon, Clock, AlertTriangle, TrendingUp } from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { cn } from "../utils/cn";

const dispatchTrend = [
  { day: "Mon", del: 16200, mumb: 14800, blr: 13200, hyd: 9200 },
  { day: "Tue", del: 17100, mumb: 15400, blr: 14100, hyd: 9800 },
  { day: "Wed", del: 18420, mumb: 16280, blr: 14820, hyd: 10240 },
  { day: "Thu", del: 17800, mumb: 15900, blr: 14200, hyd: 10040 },
  { day: "Fri", del: 19100, mumb: 17200, blr: 15400, hyd: 10820 },
  { day: "Sat", del: 20240, mumb: 18420, blr: 16280, hyd: 11420 },
  { day: "Sun", del: 18820, mumb: 16820, blr: 15100, hyd: 10240 },
];

const bottlenecks = [
  { zone: "Receiving Dock", severity: "High", delay: "42 min", wh: "WH-CCU" },
  { zone: "Pick-Pack Lanes", severity: "Medium", delay: "18 min", wh: "WH-BLR" },
  { zone: "Loading Bay 2", severity: "Low", delay: "8 min", wh: "WH-DEL" },
  { zone: "Outbound Sort", severity: "Medium", delay: "22 min", wh: "WH-HYD" },
];

export default function WarehouseIntelligence() {
  return (
    <div>
      <PageHeader
        eyebrow="Warehouse Intelligence"
        title="Warehouse Performance Dashboard"
        description="Monitor utilization, dispatch performance, processing time and bottlenecks across 14 hubs. Interactive maps and AI flag idle inventory and capacity risks."
      />

      {/* Hero KPIs */}
      <div className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader title="Avg Utilization" subtitle="Across all warehouses" />
          <div className="font-mono text-4xl font-bold text-slate-900">79.2%</div>
          <div className="mt-2"><Progress value={79.2} tone="brand" /></div>
        </Card>
        <Card>
          <CardHeader title="Dispatch Success" subtitle="On-time outbound %" />
          <div className="font-mono text-4xl font-bold text-emerald-600">92.8%</div>
          <div className="mt-2"><Progress value={92.8} tone="success" /></div>
        </Card>
        <Card>
          <CardHeader title="Avg Processing" subtitle="Inbound → ready to ship" />
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-4xl font-bold text-slate-900">45</span>
            <span className="text-sm text-slate-500">min avg</span>
          </div>
          <Badge tone="success" className="mt-2">↓ 4 min vs last week</Badge>
        </Card>
        <Card>
          <CardHeader title="Active Bottlenecks" subtitle="AI-flagged across network" />
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-4xl font-bold text-amber-600">13</span>
            <span className="text-sm text-slate-500">issues</span>
          </div>
          <Badge tone="warn" className="mt-2">4 high severity</Badge>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Warehouse map */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Warehouse Network Map"
            subtitle="Interactive India coverage · Click a hub to drill in"
            badge={<Badge tone="brand">Live</Badge>}
          />
          <div className="relative h-[340px] overflow-hidden rounded-xl bg-gradient-to-br from-slate-50 to-slate-100">
            {/* Stylized India map using SVG + warehouse pins */}
            <svg viewBox="0 0 400 400" className="h-full w-full">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#grid)" />
              {/* Stylized country outline */}
              <path
                d="M 120 80 L 200 60 L 280 90 L 320 140 L 330 200 L 300 260 L 280 320 L 220 360 L 180 340 L 150 300 L 100 260 L 80 200 L 90 140 Z"
                fill="#fff7ed"
                stroke="#f97316"
                strokeWidth="1.5"
                opacity="0.7"
              />
              {/* Connection lines */}
              <g stroke="#f97316" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4">
                <line x1="180" y1="120" x2="140" y2="200" />
                <line x1="180" y1="120" x2="220" y2="260" />
                <line x1="140" y1="200" x2="200" y2="280" />
                <line x1="200" y1="280" x2="220" y2="260" />
                <line x1="140" y1="200" x2="280" y2="240" />
              </g>
            </svg>
            {/* Warehouse pins */}
            {[
              { name: "Delhi NCR", x: 45, y: 30, util: 87 },
              { name: "Mumbai", x: 30, y: 55, util: 91 },
              { name: "Bangalore", x: 50, y: 75, util: 82 },
              { name: "Hyderabad", x: 55, y: 62, util: 76 },
              { name: "Chennai", x: 52, y: 80, util: 71 },
              { name: "Kolkata", x: 72, y: 55, util: 68 },
              { name: "Pune", x: 35, y: 60, util: 73 },
              { name: "Ahmedabad", x: 22, y: 42, util: 64 },
            ].map((w, i) => (
              <div
                key={i}
                className="group absolute"
                style={{ left: `${w.x}%`, top: `${w.y}%`, transform: "translate(-50%, -50%)" }}
              >
                <div
                  className={cn(
                    "relative flex h-8 w-8 items-center justify-center rounded-full shadow-lg ring-4 ring-white transition",
                    w.util > 85 ? "bg-rose-500" : w.util > 75 ? "bg-brand-500" : "bg-emerald-500"
                  )}
                >
                  <WarehouseIcon className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 transition group-hover:opacity-100">
                  {w.name} · {w.util}%
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-rose-500" /> Critical &gt; 85%</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand-500" /> Healthy 75–85%</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Under-utilized &lt; 75%</span>
          </div>
        </Card>

        {/* Utilization gauges */}
        <Card>
          <CardHeader title="Hub Utilization" subtitle="Top performing hubs" />
          <div className="space-y-3">
            {warehouses.map((w) => (
              <div key={w.id}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-slate-400">{w.id}</span>
                    <span className="font-medium text-slate-900">{w.name}</span>
                  </div>
                  <span className="font-mono font-semibold text-slate-900">{w.utilization}%</span>
                </div>
                <Progress
                  value={w.utilization}
                  tone={w.utilization > 85 ? "danger" : w.utilization > 75 ? "brand" : "success"}
                />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Outbound Shipment Trend"
            subtitle="Last 7 days · Top 4 warehouses"
          />
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dispatchTrend} margin={{ top: 10, right: 10, left: -10 }}>
                <defs>
                  <linearGradient id="gDel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "#0f172a", border: "none", borderRadius: 12, color: "#fff", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
                <Area type="monotone" dataKey="del" name="Delhi" stroke="#f97316" fill="url(#gDel)" strokeWidth={2} />
                <Area type="monotone" dataKey="mumb" name="Mumbai" stroke="#0f172a" fill="none" strokeWidth={2} />
                <Area type="monotone" dataKey="blr" name="Bangalore" stroke="#22c55e" fill="none" strokeWidth={2} strokeDasharray="4 3" />
                <Area type="monotone" dataKey="hyd" name="Hyderabad" stroke="#0ea5e9" fill="none" strokeWidth={2} strokeDasharray="4 3" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <CardHeader title="Active Bottlenecks" subtitle="AI-flagged · auto-prioritized" />
          <div className="space-y-2">
            {bottlenecks.map((b, i) => (
              <div key={i} className="rounded-xl border border-slate-100 p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle
                      className={cn(
                        "h-3.5 w-3.5",
                        b.severity === "High" ? "text-rose-500" : b.severity === "Medium" ? "text-amber-500" : "text-slate-400"
                      )}
                    />
                    <span className="text-[13px] font-medium text-slate-900">{b.zone}</span>
                  </div>
                  <Badge tone={b.severity === "High" ? "danger" : b.severity === "Medium" ? "warn" : "slate"}>
                    {b.severity}
                  </Badge>
                </div>
                <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono">{b.wh}</span>
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> +{b.delay}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <CardHeader
          title="Warehouse Performance Matrix"
          subtitle="Operations · Productivity · Productivity score (AI)"
        />
        <div className="-mx-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Hub</th>
                <th className="px-5 py-3">City</th>
                <th className="px-5 py-3">Utilization</th>
                <th className="px-5 py-3">Dispatch %</th>
                <th className="px-5 py-3">Orders / day</th>
                <th className="px-5 py-3">Processing</th>
                <th className="px-5 py-3">Bottlenecks</th>
                <th className="px-5 py-3">Score</th>
              </tr>
            </thead>
            <tbody>
              {warehouses.map((w) => {
                const score = Math.round(w.utilization * 0.3 + w.dispatch * 0.5 + (100 - w.processing) * 0.2);
                return (
                  <tr key={w.id} className="border-b border-slate-50 hover:bg-brand-50/30">
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">{w.id}</td>
                    <td className="px-5 py-3 font-medium text-slate-900">{w.name}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16"><Progress value={w.utilization} tone={w.utilization > 85 ? "danger" : "brand"} /></div>
                        <span className="font-mono text-xs">{w.utilization}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 font-mono text-slate-900">{w.dispatch}%</td>
                    <td className="px-5 py-3 font-mono text-slate-900">{w.ordersPerDay.toLocaleString("en-IN")}</td>
                    <td className="px-5 py-3">
                      <span className="font-mono text-xs text-slate-700">{w.processing} min</span>
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone={w.bottlenecks > 2 ? "danger" : w.bottlenecks > 0 ? "warn" : "success"}>
                        {w.bottlenecks}
                      </Badge>
                    </td>
                    <td className="px-5 py-3">
                      <span className={cn(
                        "inline-flex items-center gap-1 font-mono text-xs font-bold",
                        score > 85 ? "text-emerald-600" : score > 75 ? "text-brand-600" : "text-amber-600"
                      )}>
                        <TrendingUp className="h-3 w-3" />
                        {score}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
