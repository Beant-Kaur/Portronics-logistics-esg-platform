import type { ReactNode } from "react";
import { cn } from "../utils/cn";

export function Card({
  children,
  className,
  padding = "p-5",
}: {
  children: ReactNode;
  className?: string;
  padding?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200/70 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-16px_rgba(15,23,42,0.08)] transition hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_16px_40px_-20px_rgba(15,23,42,0.15)]",
        padding,
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  right,
  badge,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div>
        <div className="flex items-center gap-2">
          <h3 className="text-[15px] font-semibold tracking-tight text-slate-900">
            {title}
          </h3>
          {badge}
        </div>
        {subtitle && (
          <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
        )}
      </div>
      {right}
    </div>
  );
}

export function Stat({
  label,
  value,
  delta,
  tone = "default",
  icon,
  mono = false,
}: {
  label: string;
  value: string;
  delta?: { value: string; positive: boolean };
  tone?: "default" | "brand" | "success" | "warn" | "danger";
  icon?: ReactNode;
  mono?: boolean;
}) {
  const toneRing: Record<string, string> = {
    default: "bg-slate-50 text-slate-600",
    brand: "bg-brand-50 text-brand-600",
    success: "bg-emerald-50 text-emerald-600",
    warn: "bg-amber-50 text-amber-600",
    danger: "bg-rose-50 text-rose-600",
  };
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
          {label}
        </span>
        {icon && (
          <span
            className={cn(
              "inline-flex h-7 w-7 items-center justify-center rounded-lg",
              toneRing[tone]
            )}
          >
            {icon}
          </span>
        )}
      </div>
      <div
        className={cn(
          "mt-3 text-[26px] font-semibold tracking-tight text-slate-900",
          mono && "font-mono"
        )}
      >
        {value}
      </div>
      {delta && (
        <div className="mt-2 flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-medium",
              delta.positive
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            )}
          >
            <span className="text-[10px]">{delta.positive ? "▲" : "▼"}</span>
            {delta.value}
          </span>
          <span className="text-slate-400">vs last period</span>
        </div>
      )}
    </div>
  );
}

export function Badge({
  children,
  tone = "slate",
  className,
}: {
  children: ReactNode;
  tone?: "slate" | "brand" | "success" | "warn" | "danger" | "info";
  className?: string;
}) {
  const tones: Record<string, string> = {
    slate: "bg-slate-100 text-slate-700 ring-slate-200/60",
    brand: "bg-brand-50 text-brand-700 ring-brand-200/60",
    success: "bg-emerald-50 text-emerald-700 ring-emerald-200/60",
    warn: "bg-amber-50 text-amber-700 ring-amber-200/60",
    danger: "bg-rose-50 text-rose-700 ring-rose-200/60",
    info: "bg-sky-50 text-sky-700 ring-sky-200/60",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function Progress({
  value,
  tone = "brand",
}: {
  value: number;
  tone?: "brand" | "success" | "warn" | "danger" | "slate";
}) {
  const tones: Record<string, string> = {
    brand: "bg-brand-500",
    success: "bg-emerald-500",
    warn: "bg-amber-500",
    danger: "bg-rose-500",
    slate: "bg-slate-400",
  };
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
      <div
        className={cn("h-full rounded-full transition-all", tones[tone])}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  right,
}: {
  eyebrow: string;
  title: string;
  description: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 border-b border-slate-200/70 pb-6 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-2 inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500 pulse-ring" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-600">
            {eyebrow}
          </span>
        </div>
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-500">
          {description}
        </p>
      </div>
      {right}
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-4">
      <h2 className="text-lg font-semibold tracking-tight text-slate-900">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
      )}
    </div>
  );
}
