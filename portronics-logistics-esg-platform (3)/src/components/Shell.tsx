import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Bell, Calendar, ChevronDown, Command, ScanLine } from "lucide-react";
import { cn } from "@/utils/cn";
import { nav, moduleMeta, type ModuleKey } from "@/lib/nav";
import { BRAND } from "@/lib/data";

function BrandMark({ size = 38 }: { size?: number }) {
  return (
    <div
      className="grid place-items-center rounded-xl text-white shadow-[0_8px_20px_-8px_rgba(249,115,22,0.7)]"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(140deg,#ff8a3d,#f97316 45%,#ea5a0c)",
      }}
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" fill="none">
        <path d="M3 7l9-4 9 4-9 4-9-4z" fill="white" fillOpacity="0.95" />
        <path d="M7 11v5l5 2.5L17 16v-5" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M12 13.5V20" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="19" cy="14.5" r="3.2" fill="#10b981" stroke="white" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

function NavItems({ active, onNavigate, onPick, scope = "d" }: { active: ModuleKey; onNavigate: (k: ModuleKey) => void; onPick?: () => void; scope?: string }) {
  return (
    <nav className="flex flex-col gap-5 px-3 py-4">
      {nav.map((group) => (
        <div key={group.group}>
          <p className="px-3 pb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-400">{group.group}</p>
          <div className="flex flex-col gap-0.5">
            {group.items.map((item) => {
              const isActive = active === item.key;
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    onNavigate(item.key);
                    onPick?.();
                  }}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-medium transition-all",
                    isActive ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`nav-active-${scope}`}
                      className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-brand-500"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Icon className={cn("h-[18px] w-[18px] shrink-0 transition-colors", isActive ? "text-brand-600" : "text-slate-400 group-hover:text-slate-600")} />
                  <span className="truncate">{item.label}</span>
                  {item.hint && (
                    <span className="ml-auto rounded-md bg-gradient-to-r from-brand-500 to-brand-600 px-1.5 py-0.5 text-[9.5px] font-bold tracking-wide text-white">
                      {item.hint}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

function SidebarInner({ active, onNavigate, onPick, scope = "d" }: { active: ModuleKey; onNavigate: (k: ModuleKey) => void; onPick?: () => void; scope?: string }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
        <BrandMark />
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-[15px] font-bold tracking-tight text-slate-900">{BRAND.name}</span>
            <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-white">PLEIP</span>
          </div>
          <p className="text-[11px] font-medium text-slate-400">Logistics & ESG Intelligence</p>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <NavItems active={active} onNavigate={onNavigate} onPick={onPick} scope={scope} />
      </div>
      <div className="border-t border-slate-100 p-3">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-3.5 text-white">
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-brand-500 to-emerald-500 text-[10px] font-bold">T</span>
            <span className="text-[12px] font-semibold">Twin Optimization</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-snug text-slate-300">
            Every decision scored on <span className="text-brand-300">Business</span> + <span className="text-emerald-300">ESG</span> impact.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Shell({
  active,
  onNavigate,
  children,
}: {
  active: ModuleKey;
  onNavigate: (k: ModuleKey) => void;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const meta = moduleMeta[active];

  return (
    <div className="min-h-screen bg-canvas">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[258px] border-r border-slate-200 bg-white lg:block">
        <SidebarInner active={active} onNavigate={onNavigate} />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-[270px] border-r border-slate-200 bg-white lg:hidden"
              initial={{ x: -290 }}
              animate={{ x: 0 }}
              exit={{ x: -290 }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
            >
              <button onClick={() => setMobileOpen(false)} className="absolute right-3 top-4 z-10 grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="h-4 w-4" />
              </button>
              <SidebarInner active={active} onNavigate={onNavigate} onPick={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-[258px]">
        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 glass">
          <div className="flex items-center gap-3 px-4 py-3 lg:px-7">
            <button onClick={() => setMobileOpen(true)} className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-600 lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-[17px] font-semibold tracking-tight text-slate-900">{meta.title}</h1>
              <p className="hidden truncate text-[12.5px] text-slate-500 sm:block">{meta.subtitle}</p>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <div className="relative hidden md:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  placeholder="Search orders, PIN, courier…"
                  className="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-12 text-[13px] text-slate-700 outline-none transition-colors focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
                />
                <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 items-center gap-0.5 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-400 lg:flex">
                  <Command className="h-2.5 w-2.5" />K
                </kbd>
              </div>
              <button className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-[12.5px] font-medium text-slate-600 transition-colors hover:bg-slate-50 sm:flex">
                <Calendar className="h-4 w-4 text-slate-400" />
                Last 30 days
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>
              <button className="relative grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50">
                <ScanLine className="h-[18px] w-[18px]" />
              </button>
              <button className="relative grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50">
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-white" />
              </button>
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 py-1 pl-1 pr-2.5">
                <div className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 text-[11px] font-bold text-white">AK</div>
                <div className="hidden leading-tight sm:block">
                  <div className="text-[12px] font-semibold text-slate-800">Aarav Kapoor</div>
                  <div className="text-[10.5px] text-slate-400">Head of Logistics</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="px-4 py-5 lg:px-7 lg:py-6">
          <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
