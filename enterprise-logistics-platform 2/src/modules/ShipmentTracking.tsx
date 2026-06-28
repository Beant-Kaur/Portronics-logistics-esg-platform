import { useState } from "react";
import { Card, CardHeader, Badge, PageHeader } from "../components/ui";
import { shipments } from "../data/mockData";
import { Search, Package, CheckCircle2, AlertCircle, Truck, ArrowUpRight } from "lucide-react";
import { cn } from "../utils/cn";

const statusConfig: Record<string, { tone: "success" | "brand" | "warn" | "danger"; icon: typeof CheckCircle2 }> = {
  Delivered: { tone: "success", icon: CheckCircle2 },
  "Out for Delivery": { tone: "brand", icon: Truck },
  "In Transit": { tone: "brand", icon: Truck },
  "Picked Up": { tone: "info" as any, icon: Package },
  Delayed: { tone: "danger", icon: AlertCircle },
};

export default function ShipmentTracking() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selected, setSelected] = useState(shipments[0].id);

  const statuses = ["All", "In Transit", "Out for Delivery", "Delivered", "Delayed", "Picked Up"];

  const filtered = shipments.filter((s) => {
    const matchesQuery =
      !query ||
      s.id.toLowerCase().includes(query.toLowerCase()) ||
      s.order.toLowerCase().includes(query.toLowerCase()) ||
      s.courier.toLowerCase().includes(query.toLowerCase()) ||
      s.dest.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "All" || s.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  const sel = shipments.find((s) => s.id === selected)!;
  const selCfg = statusConfig[sel.status] || statusConfig["In Transit"];
  const Icon = selCfg.icon;

  const routeSteps = [
    { label: "Order Placed", time: "Today, 09:14", done: true },
    { label: "Picked Up · Delhi NCR", time: "Today, 11:32", done: true },
    { label: "In Transit · Agra corridor", time: "Today, 16:48", done: sel.status !== "Picked Up", active: sel.status === "In Transit" },
    { label: "Arrived · Bengaluru Hub", time: "Est. Tomorrow, 08:00", done: false, active: false },
    { label: "Out for Delivery", time: "Est. Tomorrow, 14:30", done: false, active: false },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Shipment Tracking Center"
        title="Live Shipment Monitoring"
        description="Real-time visibility across 1.28M shipments. Search by order ID, tracking number, warehouse, customer location or courier partner. Delay alerts powered by ML anomaly detection."
      />

      {/* Search + Filters */}
      <Card className="mb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by order ID, tracking number, courier, destination..."
              className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-brand-500 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition",
                  statusFilter === s
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Shipments list */}
        <Card className="lg:col-span-3 overflow-hidden">
          <CardHeader
            title={`${filtered.length} shipments`}
            subtitle={statusFilter === "All" ? "Showing all statuses" : `Filtered by: ${statusFilter}`}
          />
          <div className="-mx-5 max-h-[560px] overflow-y-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-white">
                <tr className="border-y border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-2.5">Tracking</th>
                  <th className="px-5 py-2.5">Courier</th>
                  <th className="px-5 py-2.5">Route</th>
                  <th className="px-5 py-2.5">Status</th>
                  <th className="px-5 py-2.5">ETA</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => {
                  const cfg = statusConfig[s.status] || statusConfig["In Transit"];
                  return (
                    <tr
                      key={s.id}
                      onClick={() => setSelected(s.id)}
                      className={cn(
                        "cursor-pointer border-b border-slate-50 transition",
                        selected === s.id ? "bg-brand-50/40" : "hover:bg-slate-50"
                      )}
                    >
                      <td className="px-5 py-3">
                        <div className="font-mono text-xs font-semibold text-slate-900">{s.id}</div>
                        <div className="text-[11px] text-slate-500">{s.order}</div>
                      </td>
                      <td className="px-5 py-3 text-xs text-slate-700">{s.courier}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-1 text-xs text-slate-700">
                          <span>{s.origin}</span>
                          <ArrowUpRight className="h-3 w-3 text-slate-400" />
                          <span className="font-mono text-[11px]">{s.dest.split(" ")[0]}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <Badge tone={cfg.tone as any}>
                          <cfg.icon className="h-3 w-3" />
                          {s.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-600">{s.eta}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Selected detail */}
        <Card className="lg:col-span-2">
          <CardHeader title="Shipment Detail" subtitle={`${sel.id} · ${sel.order}`} />
          <div className="rounded-2xl bg-slate-900 p-5 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  selCfg.tone === "danger" ? "bg-rose-500" : selCfg.tone === "success" ? "bg-emerald-500" : "bg-brand-500"
                )}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <div className="text-[15px] font-semibold">{sel.status}</div>
                  <div className="text-xs text-slate-400">via {sel.courier}</div>
                </div>
              </div>
              <Badge tone={selCfg.tone as any}>{sel.sla}</Badge>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Origin</div>
                <div className="mt-0.5 text-xs font-semibold">{sel.origin}</div>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Destination</div>
                <div className="mt-0.5 text-xs font-semibold">{sel.dest}</div>
              </div>
              <div className="rounded-lg bg-white/5 p-2.5 ring-1 ring-white/10">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">Weight</div>
                <div className="mt-0.5 text-xs font-semibold">{sel.weight} kg</div>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Journey Progress
            </div>
            <div className="space-y-3">
              {routeSteps.map((step, i) => (
                <div key={i} className="relative flex gap-3">
                  <div className="relative flex flex-col items-center">
                    <div className={cn(
                      "h-3 w-3 rounded-full ring-4 ring-white",
                      step.done ? "bg-brand-500" : step.active ? "bg-brand-500 pulse-ring" : "bg-slate-200"
                    )} />
                    {i < routeSteps.length - 1 && (
                      <div className={cn(
                        "absolute left-1/2 top-3 h-full w-0.5 -translate-x-1/2",
                        step.done ? "bg-brand-500" : "bg-slate-200"
                      )} />
                    )}
                  </div>
                  <div className="flex-1 pb-3">
                    <div className="text-[13px] font-medium text-slate-900">{step.label}</div>
                    <div className="text-[11px] text-slate-500">{step.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Heatmap */}
      <Card className="mt-4">
        <CardHeader title="Delivery Heatmap · India" subtitle="Shipment density by destination zone · last 24h" />
        <div className="relative h-[260px] overflow-hidden rounded-xl bg-slate-50">
          <svg viewBox="0 0 400 300" className="h-full w-full">
            <path
              d="M 80 60 L 160 40 L 240 70 L 280 120 L 290 180 L 260 240 L 240 280 L 180 290 L 140 270 L 110 230 L 60 200 L 50 150 L 60 100 Z"
              fill="#fff7ed"
              stroke="#f97316"
              strokeWidth="1"
              opacity="0.6"
            />
          </svg>
          {/* Hotspots */}
          {[
            { x: 45, y: 28, r: 38, label: "Delhi NCR · 24.8K" },
            { x: 28, y: 55, r: 32, label: "Mumbai · 22.4K" },
            { x: 52, y: 78, r: 36, label: "Bangalore · 20.1K" },
            { x: 55, y: 62, r: 26, label: "Hyderabad · 14.8K" },
            { x: 52, y: 82, r: 22, label: "Chennai · 11.2K" },
            { x: 72, y: 52, r: 20, label: "Kolkata · 8.4K" },
            { x: 34, y: 62, r: 18, label: "Pune · 6.2K" },
          ].map((h, i) => (
            <div
              key={i}
              className="group absolute"
              style={{ left: `${h.x}%`, top: `${h.y}%`, transform: "translate(-50%, -50%)" }}
            >
              <div
                className="rounded-full bg-brand-500/40 blur-md"
                style={{ width: h.r * 2, height: h.r * 2 }}
              />
              <div
                className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500 ring-2 ring-white"
                style={{}}
              />
              <div className="pointer-events-none absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 transition group-hover:opacity-100">
                {h.label}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
