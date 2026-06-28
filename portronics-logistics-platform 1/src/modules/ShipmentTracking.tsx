import { useMemo, useState } from "react";
import { Search, Package, MapPin, Clock, AlertTriangle, Navigation, Filter } from "lucide-react";
import { Card, Badge, SectionHeading, ProgressBar } from "@/components/ui";
import IndiaMap from "@/components/IndiaMap";
import { shipments, indiaNodes, activeRoutes, type Shipment } from "@/lib/data";

const statusTone: Record<Shipment["status"], "blue" | "orange" | "green" | "red" | "slate"> = {
  "In Transit": "blue",
  "Out for Delivery": "orange",
  Delivered: "green",
  Delayed: "red",
  Processing: "slate",
};
const statusColor: Record<Shipment["status"], string> = {
  "In Transit": "#3b82f6",
  "Out for Delivery": "#f97316",
  Delivered: "#10b981",
  Delayed: "#ef4444",
  Processing: "#94a3b8",
};

const filters = ["All", "In Transit", "Out for Delivery", "Delayed", "Delivered", "Processing"] as const;

const timelineStages = ["Processing", "In Transit", "Out for Delivery", "Delivered"];

// Delivery heatmap: region x time-window
const regions = ["North", "West", "South", "East"];
const windows = ["6–10", "10–14", "14–18", "18–22"];
const heat = [
  [42, 78, 88, 54],
  [38, 82, 94, 61],
  [29, 66, 71, 47],
  [24, 51, 58, 33],
];

export default function ShipmentTracking() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selId, setSelId] = useState(shipments[0].id);

  const list = useMemo(
    () =>
      shipments.filter((s) => {
        const m = (s.order + s.courier + s.origin + s.dest + s.id).toLowerCase().includes(query.toLowerCase());
        const f = filter === "All" || s.status === filter;
        return m && f;
      }),
    [query, filter]
  );
  const sel = shipments.find((s) => s.id === selId)!;
  const delayed = shipments.filter((s) => s.status === "Delayed");

  const mapNodes = indiaNodes.map((n) => ({ ...n }));
  const stageIdx = Math.min(3, Math.floor(sel.progress / 26));

  const maxHeat = Math.max(...heat.flat());

  return (
    <div className="space-y-5">
      {/* Search */}
      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Order ID, tracking no, PIN, courier, warehouse…"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-[13.5px] font-medium text-slate-700 outline-none transition-colors focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors ${filter === f ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Delay banner */}
      {delayed.length > 0 && (
        <div className="flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50/70 px-4 py-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-red-100 text-red-500"><AlertTriangle className="h-[18px] w-[18px]" /></span>
          <div>
            <p className="text-[13.5px] font-semibold text-red-700">{delayed.length} shipments currently delayed</p>
            <p className="text-[12px] text-red-500/80">AI suggests re-routing {delayed.length} lanes via alternate courier hubs.</p>
          </div>
          <button className="ml-auto hidden rounded-lg bg-red-600 px-3 py-1.5 text-[12.5px] font-semibold text-white hover:bg-red-700 sm:block">Re-route now</button>
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        {/* Map */}
        <Card className="p-5">
          <SectionHeading title="Live Network Movement" subtitle="Active routes across India · red = delayed lane" icon={Navigation}
            action={<Badge tone="green" dot>{shipments.length} active</Badge>} />
          <IndiaMap nodes={mapNodes} routes={activeRoutes} showLabels />
          <div className="mt-2 flex flex-wrap gap-3 text-[11.5px] text-slate-500">
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-brand-500" /> On-time lane</span>
            <span className="flex items-center gap-1.5"><span className="h-0.5 w-5 rounded bg-red-500" style={{ backgroundImage: "repeating-linear-gradient(90deg,#ef4444 0 3px,transparent 3px 5px)" }} /> Delayed lane</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-brand-500" /> Origin hub</span>
          </div>
        </Card>

        {/* Selected shipment detail */}
        <Card className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[12px] font-medium text-slate-400">Tracking</p>
              <h3 className="text-lg font-bold tracking-tight text-slate-900">{sel.order}</h3>
            </div>
            <Badge tone={statusTone[sel.status]} dot>{sel.status}</Badge>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-[12.5px]">
            <div className="rounded-xl bg-slate-50 p-2.5">
              <p className="flex items-center gap-1 text-[11px] text-slate-400"><Package className="h-3 w-3" /> Courier</p>
              <p className="font-semibold text-slate-800">{sel.courier}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5">
              <p className="flex items-center gap-1 text-[11px] text-slate-400"><Clock className="h-3 w-3" /> ETA</p>
              <p className="font-semibold text-slate-800">{sel.eta}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5">
              <p className="flex items-center gap-1 text-[11px] text-slate-400"><MapPin className="h-3 w-3" /> From</p>
              <p className="font-semibold text-slate-800">{sel.origin}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2.5">
              <p className="flex items-center gap-1 text-[11px] text-slate-400"><MapPin className="h-3 w-3" /> To</p>
              <p className="font-semibold text-slate-800">{sel.dest}</p>
            </div>
          </div>

          {/* progress */}
          <div className="mt-4">
            <div className="mb-1.5 flex justify-between text-[11.5px]"><span className="text-slate-500">Journey progress</span><span className="font-semibold text-slate-700">{sel.progress}%</span></div>
            <ProgressBar value={sel.progress} color={statusColor[sel.status]} />
          </div>

          {/* timeline */}
          <div className="mt-5">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-wide text-slate-400">Milestone timeline</p>
            <div className="space-y-0">
              {timelineStages.map((st, i) => {
                const done = i <= stageIdx;
                const cur = i === stageIdx;
                return (
                  <div key={st} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <span className={`grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold ${done ? "text-white" : "bg-slate-100 text-slate-400"}`} style={done ? { background: statusColor[sel.status] } : {}}>
                        {done ? "✓" : i + 1}
                      </span>
                      {i < timelineStages.length - 1 && <span className={`my-0.5 w-0.5 flex-1 ${i < stageIdx ? "" : "bg-slate-200"}`} style={i < stageIdx ? { background: statusColor[sel.status] } : { minHeight: 18 }} />}
                    </div>
                    <div className={`pb-3 ${cur ? "" : ""}`}>
                      <p className={`text-[12.5px] font-medium ${done ? "text-slate-800" : "text-slate-400"}`}>{st}</p>
                      <p className="text-[11px] text-slate-400">{cur ? "current" : done ? "completed" : "pending"}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-2 text-[12px]">
            <span className="flex items-center gap-1.5 font-medium text-emerald-700"><span className="text-base">🍃</span> Carbon: {sel.co2} kg CO₂</span>
            <span className="text-emerald-600">{sel.co2 < 0.6 ? "Low impact" : sel.co2 < 0.8 ? "Moderate" : "Above avg"}</span>
          </div>
        </Card>
      </div>

      {/* Shipment list */}
      <Card className="overflow-hidden">
        <div className="flex items-center gap-2 border-b border-slate-100 p-5">
          <Filter className="h-4 w-4 text-brand-500" />
          <h3 className="text-[15px] font-semibold text-slate-900">Live Shipments</h3>
          <Badge tone="slate" className="ml-auto">{list.length} results</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-[12.5px]">
            <thead>
              <tr className="bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
                <th className="px-5 py-3 font-medium">Order</th>
                <th className="px-3 py-3 font-medium">Courier</th>
                <th className="px-3 py-3 font-medium">Route</th>
                <th className="px-3 py-3 font-medium">Status</th>
                <th className="px-3 py-3 font-medium">Progress</th>
                <th className="px-5 py-3 text-right font-medium">CO₂</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {list.map((s) => (
                <tr key={s.id} onClick={() => setSelId(s.id)} className={`cursor-pointer transition-colors hover:bg-slate-50/70 ${selId === s.id ? "bg-brand-50/40" : ""}`}>
                  <td className="px-5 py-3 font-semibold text-slate-800">{s.order}</td>
                  <td className="px-3 py-3 text-slate-600">{s.courier}</td>
                  <td className="px-3 py-3 text-slate-600">{s.origin.split(" ")[0]} → {s.dest.split(" ")[0]}</td>
                  <td className="px-3 py-3"><Badge tone={statusTone[s.status]} dot>{s.status}</Badge></td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full" style={{ width: `${s.progress}%`, background: statusColor[s.status] }} />
                      </div>
                      <span className="text-[11px] tabular-nums text-slate-400">{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums text-slate-600">{s.co2} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Heatmap */}
      <Card className="p-5">
        <SectionHeading title="Delivery Heatmap" subtitle="Delivery density by region & time window" icon={MapPin} />
        <div className="overflow-x-auto">
          <div className="min-w-[520px]">
            <div className="grid grid-cols-[80px_repeat(4,1fr)] gap-1.5">
              <div />
              {windows.map((w2) => <div key={w2} className="pb-1 text-center text-[11.5px] font-medium text-slate-400">{w2}h</div>)}
              {regions.map((r, ri) => (
                <FragmentRow key={r} region={r} row={heat[ri]} max={maxHeat} />
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function FragmentRow({ region, row, max }: { region: string; row: number[]; max: number }) {
  const color = (v: number) => {
    const t = v / max;
    if (t > 0.8) return "#ea580c";
    if (t > 0.6) return "#f97316";
    if (t > 0.4) return "#fdba74";
    return "#fed7aa";
  };
  return (
    <>
      <div className="flex items-center text-[12px] font-medium text-slate-500">{region}</div>
      {row.map((v, i) => (
        <div key={i} className="grid aspect-[2.4/1] place-items-center rounded-lg text-[12px] font-semibold text-white/95" style={{ background: color(v) }}>
          {v}%
        </div>
      ))}
    </>
  );
}
