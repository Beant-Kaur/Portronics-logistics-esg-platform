import { useMemo, useState } from "react";
import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, Cell, CartesianGrid, XAxis, YAxis, Tooltip,
} from "recharts";
import { Warehouse, Boxes, Clock, AlertOctagon, Activity, Layers, Zap } from "lucide-react";
import { Card, Badge, SectionHeading, Gauge, ProgressBar } from "@/components/ui";
import { ChartTooltip, AXIS, GRID } from "@/components/charts";
import IndiaMap, { type MapNode } from "@/components/IndiaMap";
import { warehouses, months, type Warehouse as WH } from "@/lib/data";

const utilColor = (u: number) => (u >= 90 ? "#ef4444" : u >= 80 ? "#f59e0b" : u >= 70 ? "#3b82f6" : "#10b981");
const utilTone = (u: number) => (u >= 90 ? "Critical" : u >= 80 ? "High" : u >= 70 ? "Healthy" : "Low");

function zonesFor(wh: WH) {
  return Array.from({ length: wh.zones }, (_, i) => {
    const seed = (wh.id.charCodeAt(0) + i * 7) % 100;
    const util = Math.max(35, Math.min(99, wh.utilization + ((seed % 40) - 18)));
    return { id: `Z${i + 1}`, util, picks: 200 + (seed % 600) };
  });
}

const outboundTrend = months.map((m, i) => ({
  month: m,
  inbound: Math.round(120 + Math.sin(i) * 20 + i * 4),
  outbound: Math.round(110 + Math.cos(i / 1.4) * 18 + i * 5),
}));

const bottlenecks = [
  { wh: "Mumbai", stage: "Loading Dock 3", severity: 88, note: "Truck wait time +42 min avg" },
  { wh: "Kolkata", stage: "Sortation Belt", severity: 71, note: "Manual sort backlog at peak" },
  { wh: "Delhi NCR", stage: "Packing Bay", severity: 64, note: "Carton shortage 3–5 PM" },
];

export default function WarehouseIntelligence() {
  const [sel, setSel] = useState(warehouses[1].city); // Mumbai default (interesting)
  const wh = warehouses.find((w) => w.city === sel)!;
  const zones = useMemo(() => zonesFor(wh), [wh]);

  const avgUtil = Math.round(warehouses.reduce((s, w) => s + w.utilization, 0) / warehouses.length);
  const totalThroughput = warehouses.reduce((s, w) => s + w.ordersPerHr, 0);
  const totalIdle = warehouses.reduce((s, w) => s + w.idleInventory, 0);
  const avgProcess = (warehouses.reduce((s, w) => s + w.processingHrs, 0) / warehouses.length).toFixed(1);

  const mapNodes: MapNode[] = warehouses.map((w) => ({ city: w.city, x: w.x, y: w.y, hub: true, value: w.utilization, color: utilColor(w.utilization) }));

  const kpis = [
    { l: "Avg Utilization", v: `${avgUtil}%`, icon: Activity, c: utilColor(avgUtil), sub: `${warehouses.length} facilities` },
    { l: "Network Throughput", v: `${(totalThroughput / 1000).toFixed(1)}k`, icon: Boxes, c: "#3b82f6", sub: "orders / hour" },
    { l: "Idle Inventory", v: `₹${(totalIdle / 100).toFixed(1)} Cr`, icon: AlertOctagon, c: "#ef4444", sub: "stuck capital" },
    { l: "Avg Processing", v: `${avgProcess} h`, icon: Clock, c: "#8b5cf6", sub: "order → dispatch" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.l} hover className="p-4">
            <div className="flex items-center justify-between">
              <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${k.c}14`, color: k.c }}><k.icon className="h-[18px] w-[18px]" /></span>
            </div>
            <p className="mt-3 text-[12.5px] font-medium text-slate-500">{k.l}</p>
            <p className="text-[22px] font-semibold tracking-tight text-slate-900">{k.v}</p>
            <p className="text-[11.5px] text-slate-400">{k.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        {/* Map */}
        <Card className="p-5">
          <SectionHeading title="Network Utilization Map" subtitle="Tap a hub to inspect zones · size & color = load" icon={Warehouse} />
          <IndiaMap nodes={mapNodes} selected={sel} onSelect={setSel} />
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[11.5px]">
            <span className="flex items-center gap-1.5 text-slate-500"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Healthy &lt;70%</span>
            <span className="flex items-center gap-1.5 text-slate-500"><span className="h-2.5 w-2.5 rounded-full bg-blue-500" /> 70–80%</span>
            <span className="flex items-center gap-1.5 text-slate-500"><span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> 80–90%</span>
            <span className="flex items-center gap-1.5 text-slate-500"><span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Critical &gt;90%</span>
          </div>
        </Card>

        {/* Selected warehouse detail */}
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Gauge value={wh.utilization} size={92} color={utilColor(wh.utilization)} label="Util" />
              <div>
                <p className="text-[12px] font-medium text-slate-400">{wh.code} · {wh.region}</p>
                <h3 className="text-xl font-bold tracking-tight text-slate-900">{wh.city}</h3>
                <Badge tone={wh.utilization >= 90 ? "red" : wh.utilization >= 80 ? "amber" : "green"} dot>{utilTone(wh.utilization)} load</Badge>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            {[["Dispatch", `${wh.dispatch}%`], ["Load Eff.", `${wh.loadingEff}%`], ["Process", `${wh.processingHrs}h`], ["Throughput", `${(wh.ordersPerHr / 1000).toFixed(1)}k/h`], ["CO₂/mo", `${wh.co2Month}t`], ["Zones", `${wh.zones}`]].map(([l, v]) => (
              <div key={l} className="rounded-xl bg-slate-50 p-2.5 text-center">
                <p className="text-[10.5px] text-slate-400">{l}</p>
                <p className="text-[14px] font-bold text-slate-900">{v}</p>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center gap-2">
              <Layers className="h-4 w-4 text-brand-500" />
              <p className="text-[12.5px] font-semibold text-slate-700">Zone-level utilization</p>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {zones.map((z) => (
                <div key={z.id} className="group relative aspect-square">
                  <div className="grid h-full w-full place-items-center rounded-lg text-[10px] font-bold text-white" style={{ background: utilColor(z.util) }}>
                    {z.util}
                  </div>
                  <div className="pointer-events-none absolute -top-7 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded bg-slate-900 px-1.5 py-0.5 text-[9px] text-white opacity-0 transition-opacity group-hover:opacity-100">{z.id} · {z.picks} picks</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Outbound trend + bottlenecks */}
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Card className="p-5">
          <SectionHeading title="Inbound vs Outbound Flow" subtitle="Network-wide monthly movement (k shipments)" icon={Activity} />
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={outboundTrend} margin={{ left: -20, right: 6, top: 6 }}>
                <CartesianGrid {...GRID} />
                <XAxis dataKey="month" {...AXIS} />
                <YAxis {...AXIS} width={40} />
                <Tooltip content={<ChartTooltip unit="k" />} />
                <Line type="monotone" dataKey="inbound" name="Inbound" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="outbound" name="Outbound" stroke="#f97316" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <SectionHeading title="Bottleneck Radar" subtitle="AI-detected congestion points" icon={Zap} />
          <div className="space-y-3">
            {bottlenecks.map((b) => (
              <div key={b.wh} className="rounded-xl border border-slate-100 p-3.5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold text-slate-800">{b.wh} · {b.stage}</p>
                    <p className="text-[11.5px] text-slate-500">{b.note}</p>
                  </div>
                  <Badge tone={b.severity >= 80 ? "red" : b.severity >= 65 ? "amber" : "slate"}>{b.severity}</Badge>
                </div>
                <div className="mt-2"><ProgressBar value={b.severity} color={utilColor(b.severity)} height={6} /></div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Warehouse league */}
      <Card className="p-5">
        <SectionHeading title="Facility Productivity Index" subtitle="Composite of throughput, dispatch & efficiency" icon={Boxes} />
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={warehouses.map((w) => ({ name: w.city.split(" ")[0], prod: Math.round(w.dispatch * 0.4 + w.loadingEff * 0.3 + (100 - Math.abs(85 - w.utilization)) * 0.3) }))} margin={{ left: -18, right: 6 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="name" {...AXIS} />
              <YAxis {...AXIS} width={44} domain={[60, 100]} />
              <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip />} />
              <Bar dataKey="prod" name="Productivity" radius={[6, 6, 0, 0]} maxBarSize={42}>
                {warehouses.map((w, i) => <Cell key={i} fill={utilColor(w.utilization)} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
