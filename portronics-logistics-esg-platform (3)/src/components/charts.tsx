type TipPayload = { name?: string; value?: number | string; color?: string };

export const AXIS = {
  tick: { fontSize: 11, fill: "#94a3b8" },
  axisLine: { stroke: "#e2e8f0" },
  tickLine: false as const,
};

export const GRID = {
  stroke: "#eef1f5",
  strokeDasharray: "4 4",
  vertical: false,
};

export function ChartTooltip({
  active,
  payload,
  label,
  unit = "",
}: {
  active?: boolean;
  payload?: TipPayload[];
  label?: string | number;
  unit?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-[0_10px_30px_-12px_rgba(16,24,40,0.3)]">
      {label && <p className="mb-1 text-[12px] font-semibold text-slate-900">{label}</p>}
      <div className="flex flex-col gap-0.5">
        {payload.map((p, i) => (
          <div key={i} className="flex items-center gap-2 text-[11.5px]">
            <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
            <span className="text-slate-500">{p.name}</span>
            <span className="ml-auto font-semibold tabular-nums text-slate-800">
              {typeof p.value === "number" ? p.value.toLocaleString("en-IN", { maximumFractionDigits: 1 }) : p.value}
              {unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export const PALETTE = ["#f97316", "#3b82f6", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899", "#06b6d4", "#64748b"];
