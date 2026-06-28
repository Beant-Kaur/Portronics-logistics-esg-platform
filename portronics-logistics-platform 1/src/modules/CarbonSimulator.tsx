import { useMemo, useState } from "react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { Atom, Boxes, Train, Recycle, Leaf, Truck, Warehouse, IndianRupee, CloudCog, Package } from "lucide-react";
import { Card, Badge, SectionHeading, TwinScore, ProgressBar } from "@/components/ui";
import { ChartTooltip, AXIS, GRID } from "@/components/charts";

type Lever = { key: string; label: string; icon: typeof Leaf; max: number; unit: string; desc: string; co2: number; cost: number; color: string };
const levers: Lever[] = [
  { key: "consolidation", label: "Shipment Consolidation", icon: Boxes, max: 40, unit: "%", desc: "Merge sub-truckload shipments into full loads", co2: 0.18, cost: 0.12, color: "#f97316" },
  { key: "modeShift", label: "Mode Shift to Rail / EV", icon: Train, max: 50, unit: "%", desc: "Move heavy freight to rail; EV for last mile", co2: 0.22, cost: 0.04, color: "#10b981" },
  { key: "packaging", label: "Sustainable Packaging", icon: Recycle, max: 100, unit: "%", desc: "Right-sized recyclable cartons, less void-fill", co2: 0.04, cost: 0.02, color: "#06b6d4" },
  { key: "greenCourier", label: "Low-Emission Courier Share", icon: Truck, max: 100, unit: "%", desc: "Allocate volume to greener partners", co2: 0.10, cost: -0.02, color: "#8b5cf6" },
  { key: "allocation", label: "Warehouse Re-allocation", icon: Warehouse, max: 100, unit: "%", desc: "Balance load away from congested hubs", co2: 0.06, cost: 0.03, color: "#3b82f6" },
];

const BASE = { cost: 1010, co2: 14880, waste: 1840, fuel: 4.2 }; // annual

export default function CarbonSimulator() {
  const [v, setV] = useState<Record<string, number>>({ consolidation: 20, modeShift: 30, packaging: 60, greenCourier: 40, allocation: 50 });

  const r = useMemo(() => {
    let co2Red = 0, costRed = 0, wasteRed = 0;
    levers.forEach((l) => {
      const f = v[l.key] / l.max; // 0-1
      co2Red += l.co2 * f;
      costRed += l.cost * f;
      if (l.key === "packaging") wasteRed += 0.31 * f;
      if (l.key === "modeShift") wasteRed += 0.05 * f;
    });
    costRed = Math.max(0, costRed);
    return {
      co2Red, costRed, wasteRed: Math.min(0.45, wasteRed),
      newCost: BASE.cost * (1 - costRed),
      newCo2: BASE.co2 * (1 - co2Red),
      newWaste: BASE.waste * (1 - Math.min(0.45, wasteRed)),
      newFuel: BASE.fuel * (1 - co2Red * 0.7),
      saveCost: BASE.cost * costRed,
      saveCo2: BASE.co2 * co2Red,
      saveWaste: BASE.waste * Math.min(0.45, wasteRed),
      saveFuel: BASE.fuel * co2Red * 0.7,
    };
  }, [v]);

  const twin = { business: Math.min(98, Math.round(40 + r.costRed * 280)), esg: Math.min(98, Math.round(35 + r.co2Red * 220 + r.wasteRed * 60)) };

  const compare = [
    { name: "CO₂ (kt)", before: +(BASE.co2 / 1000).toFixed(1), after: +(r.newCo2 / 1000).toFixed(1) },
    { name: "Cost (₹Cr)", before: BASE.cost, after: +r.newCost.toFixed(0) },
    { name: "Waste (t)", before: BASE.waste, after: +r.newWaste.toFixed(0) },
  ];

  return (
    <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
      {/* Levers */}
      <Card className="h-fit p-5">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 text-white"><Atom className="h-[18px] w-[18px]" /></span>
          <div>
            <h3 className="text-[15px] font-semibold text-slate-900">Scenario Levers</h3>
            <p className="text-[12px] text-slate-500">Adjust to model impact</p>
          </div>
        </div>
        <div className="space-y-5">
          {levers.map((l) => (
            <div key={l.key}>
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-2 text-[12.5px] font-medium text-slate-700"><l.icon className="h-4 w-4" style={{ color: l.color }} />{l.label}</span>
                <span className="text-[12.5px] font-bold text-slate-900">{v[l.key]}{l.unit}</span>
              </div>
              <input
                type="range" min={0} max={l.max} value={v[l.key]}
                onChange={(e) => setV({ ...v, [l.key]: Number(e.target.value) })}
                className="pleip-range"
                style={{ "--rng": l.color, "--val": `${(v[l.key] / l.max) * 100}%` } as React.CSSProperties}
              />
              <p className="mt-1 text-[11px] text-slate-400">{l.desc}</p>
            </div>
          ))}
        </div>
        <button onClick={() => setV({ consolidation: 40, modeShift: 50, packaging: 100, greenCourier: 100, allocation: 100 })} className="mt-5 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-transform hover:scale-[1.01]">
          Run Max-Impact Scenario
        </button>
      </Card>

      {/* Results */}
      <div className="space-y-5">
        {/* headline impact */}
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { l: "Annual Cost Saved", v: `₹${r.saveCost.toFixed(0)} Cr`, icon: IndianRupee, c: "#f97316", base: BASE.cost, saved: r.saveCost },
            { l: "CO₂ Reduced / yr", v: `${(r.saveCo2 / 1000).toFixed(1)} kt`, icon: CloudCog, c: "#10b981", base: BASE.co2, saved: r.saveCo2 },
            { l: "Packaging Waste Cut", v: `${r.saveWaste.toFixed(0)} t`, icon: Package, c: "#06b6d4", base: BASE.waste, saved: r.saveWaste },
          ].map((x) => (
            <Card key={x.l} className="p-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${x.c}14`, color: x.c }}><x.icon className="h-[18px] w-[18px]" /></span>
              <p className="mt-3 text-[12.5px] font-medium text-slate-500">{x.l}</p>
              <p className="text-[24px] font-bold tracking-tight text-slate-900">{x.v}</p>
              <p className="text-[11.5px] text-emerald-600">{((x.saved / x.base) * 100).toFixed(1)}% reduction</p>
            </Card>
          ))}
        </div>

        <TwinScore size="lg" twin={twin} />

        {/* before / after */}
        <Card className="p-5">
          <SectionHeading title="Before vs Optimized" subtitle="Annual baseline compared to your scenario" icon={Atom} action={<Badge tone="green" dot>Live</Badge>} />
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={compare} margin={{ left: -14, right: 8 }}>
                <CartesianGrid {...GRID} />
                <XAxis dataKey="name" {...AXIS} />
                <YAxis {...AXIS} width={48} />
                <Tooltip cursor={{ fill: "#f8fafc" }} content={<ChartTooltip />} />
                <Bar dataKey="before" name="Baseline" fill="#cbd5e1" radius={[6, 6, 0, 0]} maxBarSize={34} />
                <Bar dataKey="after" name="Optimized" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={34} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* fuel + twin detail */}
        <div className="grid gap-5 sm:grid-cols-2">
          <Card className="p-5">
            <SectionHeading title="Fuel Consumption" subtitle="Diesel-equivalent litres / year" icon={Truck} />
            <div className="space-y-4 pt-1">
              {[["Baseline", BASE.fuel, "#cbd5e1"], ["Optimized", +r.newFuel.toFixed(2), "#10b981"]].map(([l, val, c]) => (
                <div key={l as string}>
                  <div className="mb-1.5 flex justify-between text-[12.5px]"><span className="text-slate-500">{l}</span><span className="font-semibold text-slate-800">{val as number}M L</span></div>
                  <ProgressBar value={((val as number) / BASE.fuel) * 100} color={c as string} />
                </div>
              ))}
              <p className="text-[12px] text-emerald-600">↓ {(r.saveFuel).toFixed(2)}M litres saved · {Math.round(r.saveFuel * 2.68)} t CO₂ avoided</p>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white">
            <Leaf className="h-6 w-6 text-emerald-400" />
            <h3 className="mt-2 text-[15px] font-semibold">Equivalent Impact</h3>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-2xl">🌳</p>
                <p className="mt-1 text-lg font-bold">{Math.round(r.saveCo2 / 21).toLocaleString("en-IN")}</p>
                <p className="text-[11px] text-slate-300">trees / yr absorbing CO₂</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-2xl">🚗</p>
                <p className="mt-1 text-lg font-bold">{Math.round(r.saveCo2 / 4.6).toLocaleString("en-IN")}</p>
                <p className="text-[11px] text-slate-300">cars off the road / yr</p>
              </div>
            </div>
            <p className="mt-3 text-[11px] text-slate-400">Equivalents based on standard conversion factors.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
