import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";
import type { Twin } from "@/lib/data";
import { twinLabel } from "@/lib/data";

// ---------------------------------------------------------------- Card
export function Card({
  className,
  children,
  hover = false,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04),0_1px_3px_rgba(16,24,40,0.06)]",
        hover && "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_rgba(16,24,40,0.18)]",
        className
      )}
    >
      {children}
    </div>
  );
}

// ---------------------------------------------------------------- SectionHeading
export function SectionHeading({
  title,
  subtitle,
  icon: Icon,
  action,
}: {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        {Icon && (
          <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <Icon className="h-[18px] w-[18px]" />
          </span>
        )}
        <div>
          <h3 className="text-[15px] font-semibold leading-tight text-slate-900">{title}</h3>
          {subtitle && <p className="mt-0.5 text-[13px] text-slate-500">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}

// ---------------------------------------------------------------- Badge
const badgeStyles: Record<string, string> = {
  orange: "bg-brand-50 text-brand-700 ring-brand-200",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  blue: "bg-blue-50 text-blue-700 ring-blue-200",
  red: "bg-red-50 text-red-700 ring-red-200",
  amber: "bg-amber-50 text-amber-700 ring-amber-200",
  slate: "bg-slate-100 text-slate-600 ring-slate-200",
  violet: "bg-violet-50 text-violet-700 ring-violet-200",
};

export function Badge({
  children,
  tone = "slate",
  className,
  dot = false,
}: {
  children: React.ReactNode;
  tone?: keyof typeof badgeStyles;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-medium ring-1 ring-inset",
        badgeStyles[tone],
        className
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

// ---------------------------------------------------------------- Delta
export function Delta({ value, suffix = "%", invert = false }: { value: number; suffix?: string; invert?: boolean }) {
  const good = invert ? value < 0 : value > 0;
  const Icon = value >= 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 text-[12.5px] font-semibold tabular-nums",
        good ? "text-emerald-600" : "text-red-500"
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {Math.abs(value)}
      {suffix}
    </span>
  );
}

// ---------------------------------------------------------------- Sparkline
export function Sparkline({ data, color = "#f97316", width = 96, height = 30 }: { data: number[]; color?: string; width?: number; height?: number }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const pts = data.map((d, i) => [i * step, height - ((d - min) / range) * (height - 4) - 2]);
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area = `${path} L${width},${height} L0,${height} Z`;
  const id = `sg-${color.replace("#", "")}-${Math.round(data[0] * 100)}`;
  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={path} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={2.5} fill={color} />
    </svg>
  );
}

// ---------------------------------------------------------------- KpiCard
export function KpiCard({
  label,
  value,
  icon: Icon,
  delta,
  spark,
  invertDelta = false,
  accent = "#f97316",
  prefix = "",
  suffix = "",
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  delta?: number;
  spark?: number[];
  invertDelta?: boolean;
  accent?: string;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card hover className="h-full p-4">
        <div className="flex items-start justify-between">
          <div className="min-w-0">
            <p className="truncate text-[12.5px] font-medium text-slate-500">{label}</p>
            <p className="mt-1.5 text-[22px] font-semibold leading-none tracking-tight text-slate-900">
              {prefix}
              {value}
              {suffix && <span className="ml-0.5 text-[13px] font-medium text-slate-400">{suffix}</span>}
            </p>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl" style={{ background: `${accent}14`, color: accent }}>
            <Icon className="h-[18px] w-[18px]" />
          </span>
        </div>
        <div className="mt-3 flex items-end justify-between gap-2">
          {delta !== undefined && <Delta value={delta} invert={invertDelta} />}
          {spark && <Sparkline data={spark} color={accent} />}
        </div>
      </Card>
    </motion.div>
  );
}

// ---------------------------------------------------------------- Gauge (circular)
export function Gauge({
  value,
  size = 132,
  stroke = 11,
  color = "#f97316",
  track = "#eef1f5",
  label,
  sub,
  light = false,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  label?: string;
  sub?: string;
  light?: boolean;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const dash = (pct / 100) * c;
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c - dash}`}
          initial={{ strokeDasharray: `0 ${c}` }}
          animate={{ strokeDasharray: `${dash} ${c - dash}` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className={cn("text-[22px] font-semibold tabular-nums", light ? "text-white" : "text-slate-900")}>{value.toFixed(value % 1 === 0 ? 0 : 1)}</div>
        {label && <div className={cn("text-[11px] font-medium uppercase tracking-wide", light ? "text-slate-300" : "text-slate-400")}>{label}</div>}
        {sub && <div className={cn("mt-0.5 text-[10.5px]", light ? "text-slate-300" : "text-slate-400")}>{sub}</div>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- ProgressBar
export function ProgressBar({ value, color = "#f97316", track = "#eef1f5", height = 8 }: { value: number; color?: string; track?: string; height?: number }) {
  return (
    <div className="w-full overflow-hidden rounded-full" style={{ height, background: track }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
    </div>
  );
}

// ---------------------------------------------------------------- TwinScore (signature)
export function TwinScore({ twin, size = "md" }: { twin: Twin; size?: "sm" | "md" | "lg" }) {
  const label = twinLabel(twin);
  const dims =
    size === "sm"
      ? { bar: "h-1.5", num: "text-[15px]", pad: "p-3", gap: "gap-2.5" }
      : size === "lg"
      ? { bar: "h-2.5", num: "text-xl", pad: "p-5", gap: "gap-5" }
      : { bar: "h-2", num: "text-base", pad: "p-4", gap: "gap-4" };
  return (
    <div className={cn("rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50/60", dims.pad)}>
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-emerald-500 text-[10px] font-bold text-white">T</span>
          <span className="text-[12px] font-semibold uppercase tracking-wide text-slate-500">Twin Optimization</span>
        </div>
        <Badge tone={label === "Exceptional" ? "green" : label === "Strong" ? "orange" : label === "Moderate" ? "amber" : "slate"}>{label}</Badge>
      </div>
      <div className={cn("grid grid-cols-2", dims.gap)}>
        <TwinBar label="Business Impact" value={twin.business} color="#f97316" numClass={dims.num} barClass={dims.bar} />
        <TwinBar label="ESG Impact" value={twin.esg} color="#10b981" numClass={dims.num} barClass={dims.bar} />
      </div>
    </div>
  );
}

function TwinBar({ label, value, color, numClass, barClass }: { label: string; value: number; color: string; numClass: string; barClass: string }) {
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between">
        <span className="text-[11px] font-medium text-slate-500">{label}</span>
        <span className={cn("font-semibold tabular-nums text-slate-900", numClass)}>{value}</span>
      </div>
      <div className={cn("w-full overflow-hidden rounded-full bg-slate-100", barClass)}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}cc, ${color})` }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Segmented control
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { label: string; value: T }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "relative rounded-lg px-3 py-1.5 text-[12.5px] font-medium transition-colors",
            value === o.value ? "text-white" : "text-slate-500 hover:text-slate-800"
          )}
        >
          {value === o.value && (
            <motion.span layoutId="seg" className="absolute inset-0 rounded-lg bg-brand-500 shadow-sm" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
          )}
          <span className="relative z-10">{o.label}</span>
        </button>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------- Select (styled native)
export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11.5px] font-medium uppercase tracking-wide text-slate-400">{label}</span>
      {children}
    </label>
  );
}

export function Select({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 py-2 text-[13px] font-medium text-slate-700 outline-none transition-colors hover:border-slate-300 focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
    >
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
  );
}
