import { useMemo, useState, useEffect } from "react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ScatterChart, Scatter, ZAxis, ComposedChart
} from "recharts";
import { cn } from "./utils/cn";

// Portronics Enterprise Design System
const P = {
  orange: "#ff5e14",
  orangeDark: "#d64800",
  orangeSoft: "#fff3eb",
  ink: "#14171c",
  ink2: "#2b3038",
  mut: "#5d6472",
  mut2: "#818899",
  line: "#e5e6eb",
  line2: "#f0f1f4",
  bg: "#f8f8f9",
  card: "#ffffff",
  green: "#0b8a55",
  greenSoft: "#eefaf4",
  red: "#d82d20",
  redSoft: "#fff1ef",
  amber: "#b45309",
  blue: "#1a56db",
  slate: "#f5f6f8",
};

const execKPIs = [
  { label: "Total Shipments", value: "247,832", delta: "+11.4%", tone: "up", sub: "YTD FY26 • India Network" },
  { label: "Monthly Logistics Cost", value: "₹4.27 Cr", delta: "-6.2%", tone: "good", sub: "vs ₹4.55 Cr prior" },
  { label: "Trans. Cost / Shipment", value: "₹172", delta: "-₹14", tone: "good", sub: "AI optimized routing" },
  { label: "On-Time Delivery %", value: "94.7%", delta: "+2.1pp", tone: "up", sub: "SLA 48–96h" },
  { label: "Total Savings (Q2)", value: "₹38.4 L", delta: "+29%", tone: "up", sub: "Courier reallocation" },
  { label: "Carbon Emissions", value: "412.7 tCO₂", delta: "-18.3t", tone: "good", sub: "Month • Scope 3" },
  { label: "ESG Score", value: "81 / 100", delta: "+4", tone: "up", sub: "Leader band • India peer" },
  { label: "Active Warehouses", value: "14", delta: "3 new N", tone: "neutral", sub: "83.2% utilization" },
  { label: "Active Courier Partners", value: "8", delta: "2 tier-1", tone: "neutral", sub: "Coverage 19,440 PINs" },
  { label: "AI Risk Alerts", value: "3 Critical", delta: "−5 resolved", tone: "warn", sub: "Delhi • Blr • Mumbai" },
  { label: "Supply Chain Health", value: "92.4", delta: "+3.6", tone: "up", sub: "PLEIP Composite Index" },
  { label: "NPS – Delivery", value: "68", delta: "+6", tone: "up", sub: "Post-delivery CSAT" },
];

const costTrend = [
  { m: "Apr", cost: 48.6, otd: 91.2, co2: 469 },
  { m: "May", cost: 46.8, otd: 92.1, co2: 451 },
  { m: "Jun", cost: 47.1, otd: 92.6, co2: 443 },
  { m: "Jul", cost: 44.9, otd: 93.4, co2: 432 },
  { m: "Aug", cost: 43.8, otd: 94.0, co2: 421 },
  { m: "Sep", cost: 42.7, otd: 94.7, co2: 413 },
];
const courierShare = [
  { name: "Delhivery", value: 31.6, cost: 168 },
  { name: "BlueDart", value: 22.4, cost: 197 },
  { name: "Xpressbees", value: 18.1, cost: 158 },
  { name: "Ecom Exp", value: 13.7, cost: 154 },
  { name: "Shadowfax", value: 8.2, cost: 143 },
  { name: "Others", value: 6.0, cost: 182 },
];
const courierPerf = [
  { name: "Delhivery", cost: 168, time: 2.64, sla: 95.2, damage: 0.31, rto: 3.8, csat: 4.42, vol: 78312, delay: 4.8, ai: 91 },
  { name: "BlueDart", cost: 197, time: 2.11, sla: 97.4, damage: 0.14, rto: 2.1, csat: 4.61, vol: 55490, delay: 2.6, ai: 94 },
  { name: "Xpressbees", cost: 158, time: 2.89, sla: 93.7, damage: 0.38, rto: 4.7, csat: 4.29, vol: 44871, delay: 6.3, ai: 86 },
  { name: "Ecom Express", cost: 154, time: 3.14, sla: 92.1, damage: 0.44, rto: 5.2, csat: 4.18, vol: 33953, delay: 7.9, ai: 81 },
  { name: "DTDC", cost: 173, time: 3.02, sla: 91.8, damage: 0.51, rto: 5.6, csat: 4.07, vol: 18820, delay: 8.2, ai: 78 },
  { name: "Shadowfax", cost: 143, time: 2.48, sla: 94.6, damage: 0.28, rto: 3.2, csat: 4.38, vol: 20341, delay: 5.4, ai: 88 },
  { name: "Ekart", cost: 161, time: 2.73, sla: 94.1, damage: 0.33, rto: 3.9, csat: 4.31, vol: 15220, delay: 5.9, ai: 84 },
  { name: "Amazon TS", cost: 189, time: 1.98, sla: 98.3, damage: 0.11, rto: 1.6, csat: 4.71, vol: 10825, delay: 1.7, ai: 96 },
];
const costByWarehouse = [
  { wh: "BLR-N1", cost: 8.41, vol: 48230, eff: 96 },
  { wh: "DEL-NCR", cost: 7.95, vol: 52110, eff: 93 },
  { wh: "BOM-W1", cost: 6.82, vol: 39120, eff: 91 },
  { wh: "HYD-S2", cost: 4.92, vol: 27880, eff: 94 },
  { wh: "MAA-S1", cost: 4.21, vol: 23510, eff: 89 },
  { wh: "CCU-E1", cost: 3.87, vol: 21944, eff: 87 },
  { wh: "PNQ-W2", cost: 2.97, vol: 18104, eff: 92 },
  { wh: "AMD-W3", cost: 2.15, vol: 16934, eff: 88 },
];
const esgTrend = [
  { m: "Apr", co2: 469, pkg: 41, paperless: 72 },
  { m: "May", co2: 451, pkg: 46, paperless: 76 },
  { m: "Jun", co2: 443, pkg: 51, paperless: 79 },
  { m: "Jul", co2: 432, pkg: 58, paperless: 83 },
  { m: "Aug", co2: 421, pkg: 62, paperless: 87 },
  { m: "Sep", co2: 413, pkg: 67, paperless: 91 },
];
const esgByCourier = [
  { courier: "Amazon TS", co2p: 1.22, sustain: 89 },
  { courier: "BlueDart", co2p: 1.31, sustain: 84 },
  { courier: "Shadowfax", co2p: 1.36, sustain: 78 },
  { courier: "Delhivery", co2p: 1.48, sustain: 74 },
  { courier: "Ekart", co2p: 1.51, sustain: 71 },
  { courier: "Xpressbees", co2p: 1.63, sustain: 66 },
  { courier: "Ecom Exp", co2p: 1.74, sustain: 61 },
  { courier: "DTDC", co2p: 1.81, sustain: 58 },
];
const shipmentsLive = [
  { id: "PTX-8834217", order: "#483291", wh: "BLR-N1", courier: "Delhivery", dest: "Pune 411014", status: "In Transit", eta: "14h", risk: "low", value: "₹2,249" },
  { id: "PTX-8834216", order: "#483289", wh: "DEL-NCR", courier: "BlueDart", dest: "Gurgaon 122018", status: "Out for Delivery", eta: "2.1h", risk: "low", value: "₹7,299" },
  { id: "PTX-8834211", order: "#483276", wh: "BOM-W1", courier: "Xpressbees", dest: "Nagpur 440001", status: "Delayed", eta: "+18h", risk: "high", value: "₹1,899" },
  { id: "PTX-8834204", order: "#483252", wh: "HYD-S2", courier: "Shadowfax", dest: "Vijayawada 520010", status: "In Transit", eta: "9h", risk: "med", value: "₹3,999" },
  { id: "PTX-8834199", order: "#483241", wh: "MAA-S1", courier: "Ecom Express", dest: "Coimbatore 641001", status: "Dispatched", eta: "26h", risk: "low", value: "₹849" },
  { id: "PTX-8834188", order: "#483221", wh: "CCU-E1", courier: "DTDC", dest: "Bhubaneswar 751001", status: "Delayed", eta: "+31h", risk: "high", value: "₹1,549" },
  { id: "PTX-8834182", order: "#483207", wh: "BLR-N1", courier: "Amazon TS", dest: "Bengaluru 560102", status: "Delivered", eta: "—", risk: "low", value: "₹1,999" },
  { id: "PTX-8834166", order: "#483188", wh: "PNQ-W2", courier: "Ekart", dest: "Mumbai 400052", status: "Out for Delivery", eta: "3.4h", risk: "low", value: "₹2,349" },
];
const warehouseKpis = [
  { wh: "BLR-N1", util: 87, dispatch: 98.4, opt: 4.8, idle: "2.1d", prod: 94 },
  { wh: "DEL-NCR", util: 92, dispatch: 96.1, opt: 5.4, idle: "2.7d", prod: 91 },
  { wh: "BOM-W1", util: 81, dispatch: 95.8, opt: 5.9, idle: "3.4d", prod: 89 },
  { wh: "HYD-S2", util: 76, dispatch: 97.2, opt: 4.6, idle: "1.9d", prod: 92 },
  { wh: "MAA-S1", util: 73, dispatch: 94.7, opt: 6.2, idle: "3.9d", prod: 86 },
  { wh: "CCU-E1", util: 69, dispatch: 93.1, opt: 6.9, idle: "4.6d", prod: 83 },
];
const aiEsgRecs = [
  { title: "Consolidate NCR → East zone 3PL lanes", save: "₹9.4L/mo", co2: "–14.2 t/mo", impact: 92, complexity: "Medium", priority: "P0", tag: "Route Consolidation" },
  { title: "Shift 18% surface volume Shadowfax → BlueDart premium", save: "–₹1.7L/mo", co2: "–6.8 t/mo", impact: 81, complexity: "Low", priority: "P1", tag: "Courier Mix" },
  { title: "Enable BLR-N1 micro-fulfilment for South metro last-mile", save: "₹13.2L/mo", co2: "–21.4 t/mo", impact: 95, complexity: "High", priority: "P0", tag: "Warehouse Allocation" },
  { title: "Move to Portronics Eco-Pack 34% SKU base", save: "₹2.1L/mo", co2: "–9.7 t/mo", impact: 88, complexity: "Low", priority: "P1", tag: "Sustainable Packaging" },
  { title: "Eliminate 4,120 empty backhaul km/week (Delhi loop)", save: "₹5.8L/mo", co2: "–11.1 t/mo", impact: 90, complexity: "Medium", priority: "P0", tag: "Backhaul" },
  { title: "Paperless POD + E-Invoicing 100% rollout", save: "₹1.06L/mo", co2: "–1.9 t/mo", impact: 76, complexity: "Low", priority: "P2", tag: "Digital" },
];
const paretoData = [
  { cause: "Courier SLA miss", cost: 14.7 },
  { cause: "RTO / Return", cost: 9.3 },
  { cause: "Zone mis-allocation", cost: 6.4 },
  { cause: "Weight slab breach", cost: 4.1 },
  { cause: "Packaging damage", cost: 2.8 },
  { cause: "Address errors", cost: 1.9 },
  { cause: "Others", cost: 2.6 },
];
const abcData = [
  { sku: "A – High velocity", pct: "18%", vol: "71%", margin: "64%", color: P.orange },
  { sku: "B – Mid velocity", pct: "27%", vol: "22%", margin: "27%", color: "#f38a54" },
  { sku: "C – Long tail", pct: "55%", vol: "7%", margin: "9%", color: "#f4c2a7" },
];
const forecastData = [
  { m: "Oct", actual: null, fc: 41.2 },
  { m: "Nov", actual: null, fc: 44.8 },
  { m: "Dec", actual: null, fc: 52.4 },
  { m: "Jan", actual: null, fc: 46.1 },
];

function mergeForecast() {
  const base = costTrend.map(c => ({ m: c.m, actual: c.cost, fc: null as number | null }));
  return [...base, ...forecastData];
}

const iconMap: Record<string, string> = {
  executive: "◼",
  courier: "⟡",
  cost: "₹",
  ai: "✦",
  warehouse: "▦",
  tracking: "⟐",
  esg: "♻",
  carbon: "◍",
  esgai: "⚡",
  analytics: "⟟",
  about: "✣",
};

const NAV = [
  { id: "executive", label: "Executive Command", sub: "CEO / COO view", group: "Command Center" },
  { id: "courier", label: "Courier Intelligence", sub: "Partner Analytics", group: "Command Center" },
  { id: "cost", label: "Cost Optimization", sub: "Transportation spend", group: "Command Center" },
  { id: "ai", label: "AI Courier Engine", sub: "Recommendation", group: "Command Center" },
  { id: "warehouse", label: "Warehouse Intel", sub: "14 FCs live", group: "Command Center" },
  { id: "tracking", label: "Shipment Tracking", sub: "Live network", group: "Command Center" },
  { id: "esg", label: "ESG Logistics", sub: "Sustainability", group: "ESG Intelligence" },
  { id: "carbon", label: "Carbon Simulator", sub: "What-if planner", group: "ESG Intelligence" },
  { id: "esgai", label: "AI ESG Center", sub: "Twin Optimization", group: "ESG Intelligence" },
  { id: "analytics", label: "Analytics Lab", sub: "PowerBI-grade", group: "Analytics & System" },
  { id: "about", label: "Project Vision", sub: "PLEIP v2.5", group: "Analytics & System" },
];

function AppShell({ children, active, setActive }:{
  children: React.ReactNode,
  active: string,
  setActive: (s:string)=>void
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  // close drawer on nav
  const navClick = (id:string) => { setActive(id); setDrawerOpen(false); window.scrollTo({ top:0, behavior:"smooth" }); };

  return (
    <div className="min-h-screen bg-[#f7f7f8] text-[#181b20]" style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
      <style>{`
        .pleip-card { background:#fff; border:1px solid #e6e7eb; border-radius:16px; }
        .pleip-shadow-sm { box-shadow: 0 1px 2px rgba(18,22,30,.06), 0 2px 10px rgba(18,22,30,.035); }
        .orange-grad { background: linear-gradient(135deg,#ff6a1f 0%, #ff4710 100%); }
        .pill { border-radius:999px; padding:4px 10px; font-size:11.5px; font-weight:600; letter-spacing:.011em; }
        .thin-num { font-variant-numeric: tabular-nums; }
        :focus-visible { outline: 2px solid #ff6a1f; outline-offset: 2px; }
        ::-webkit-scrollbar { width:8px; height:8px; }
        ::-webkit-scrollbar-thumb { background:#d3d5da; border-radius: 6px; }
        a, button { -webkit-tap-highlight-color: transparent; }
      `}</style>

      {/* Skip */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[80] focus:bg-black focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">
        Skip to main content
      </a>

      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Primary navigation"
          className="hidden lg:flex w-[300px] shrink-0 flex-col border-r border-[#e3e5ea] bg-white sticky top-0 h-screen"
        >
          <div className="px-7 pt-[24px] pb-5 border-b border-[#eef0f3]">
            <div className="flex items-center gap-3">
              <div className="w-[44px] h-[44px] rounded-[14px] orange-grad text-white flex items-center justify-center font-[800] text-[17px] tracking-[-0.015em]" aria-hidden="true">P</div>
              <div>
                <div className="text-[17px] font-[750] tracking-[-0.015em] text-[#14171d]">Portronics</div>
                <div className="text-[11.8px] text-[#667085] font-[550]">PLEIP • v2.5 Enterprise</div>
              </div>
            </div>
            <p className="mt-3 text-[11.8px] text-[#68727f] leading-[1.55]">
              Logistics & ESG Intelligence Platform<br/>
              AI-powered decision support • India
            </p>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label="Module navigation">
            {["Command Center","ESG Intelligence","Analytics & System"].map(group=>(
              <div key={group} className="mb-6">
                <div className="text-[10.5px] uppercase tracking-[.14em] text-[#8c929f] font-[700] px-3 mb-[10px]">{group}</div>
                <ul className="space-y-[5px]" role="list">
                  {NAV.filter(n=>n.group===group).map(n=>(
                    <li key={n.id}>
                      <button
                        onClick={()=>navClick(n.id)}
                        aria-current={active===n.id ? "page" : undefined}
                        className={cn(
                          "w-full text-left flex items-center gap-3 px-3 py-[11px] rounded-[12px] transition-colors",
                          active===n.id ? "bg-[#fff2e8] text-[#c24100] ring-1 ring-[#ffd1b8]" : "text-[#323741] hover:bg-[#f5f6f7]"
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "w-[34px] h-[34px] rounded-[10px] border flex items-center justify-center text-[14.5px]",
                            active===n.id ? "bg-white border-[#ffcfb5] text-[#ff5e14]" : "bg-[#f7f7f9] border-[#e6e7eb] text-[#6c7280]"
                          )}
                        >{iconMap[n.id] || "•"}</span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[13.4px] font-[630] tracking-[-0.008em] truncate">{n.label}</span>
                          <span className="block text-[11.4px] text-[#6d747f] truncate">{n.sub}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="px-4 pb-5">
            <div className="pleip-card p-4 bg-gradient-to-br from-[#fff8f2] to-white" role="note" aria-label="Twin Optimization summary">
              <div className="text-[11px] font-[700] text-[#d64a00] uppercase tracking-[.1em]">Twin Optimization</div>
              <div className="text-[13.6px] font-[700] mt-1 text-[#1b1f26]">Business + ESG</div>
              <p className="text-[11.7px] text-[#59606c] mt-1 leading-[1.5]">Every logistics decision shows dual-outcome impact. ISO 14064 / BRSR Core.</p>
              <div className="flex gap-5 mt-3 text-[11.5px]">
                <div><div className="text-[18px] font-[750] text-[#0b8a55] thin-num">₹38.4L</div><div className="text-[#66707d]">saved Q2</div></div>
                <div><div className="text-[18px] font-[750] text-[#0b8a55] thin-num">−48.9t</div><div className="text-[#66707d]">CO₂ Q2</div></div>
              </div>
            </div>
            <div className="text-[10.7px] text-[#8c929f] mt-3 px-1">© 2026 Portronics • SOC2 • Secured</div>
          </div>
        </aside>

        {/* Mobile drawer */}
        {drawerOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/38" onClick={()=>setDrawerOpen(false)} aria-hidden="true" />
            <aside className="absolute left-0 top-0 bottom-0 w-[320px] max-w-[88vw] bg-white shadow-2xl overflow-y-auto" role="dialog" aria-modal="true" aria-label="Navigation menu">
              <div className="px-5 pt-5 pb-4 border-b border-[#eceef2] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[12px] orange-grad text-white grid place-items-center font-[800]">P</div>
                  <div>
                    <div className="font-[750] text-[15.5px]">Portronics PLEIP</div>
                    <div className="text-[11.5px] text-[#6a707b]">v2.5 Enterprise</div>
                  </div>
                </div>
                <button onClick={()=>setDrawerOpen(false)} className="px-3 py-2 rounded-[10px] border border-[#dfe2e8] text-[13px] font-[600]" aria-label="Close navigation">✕</button>
              </div>
              <nav className="px-4 py-4">
                {NAV.map(n=>(
                  <button
                    key={n.id}
                    onClick={()=>navClick(n.id)}
                    aria-current={active===n.id ? "page" : undefined}
                    className={cn("w-full text-left px-3 py-3 rounded-[12px] mb-[4px]",
                      active===n.id ? "bg-[#fff2e8] text-[#c24100]" : "text-[#2e333b] hover:bg-[#f5f6f7]"
                    )}
                  >
                    <div className="text-[13.8px] font-[630]">{n.label}</div>
                    <div className="text-[11.6px] text-[#6a717d]">{n.sub}</div>
                  </button>
                ))}
              </nav>
            </aside>
          </div>
        )}

        {/* Main column */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top header */}
          <header className="bg-white border-b border-[#e4e6eb] sticky top-0 z-30">
            <div className="px-4 md:px-7 h-[66px] flex items-center gap-3">
              <button
                className="lg:hidden px-[12px] py-[9px] rounded-[11px] border border-[#d9dbe1] text-[13px] font-[600] bg-white"
                onClick={()=>setDrawerOpen(true)}
                aria-expanded={drawerOpen}
                aria-controls="mobile-navigation"
                aria-label="Open navigation menu"
              >
                ☰ Menu
              </button>

              <div className="min-w-0 flex-1">
                <div className="text-[10.8px] uppercase tracking-[.13em] text-[#e05400] font-[700] truncate">
                  {NAV.find(n=>n.id===active)?.sub || "Logistics Intelligence"}
                </div>
                <h1 className="text-[19px] md:text-[22px] font-[750] tracking-[-0.017em] text-[#14171d] truncate">
                  {NAV.find(n=>n.id===active)?.label || "Executive Command"}
                </h1>
              </div>

              <div className="hidden sm:flex items-center gap-2 px-3 py-[7px] rounded-[11px] bg-[#f6f7f9] border border-[#e5e7ec] text-[12.3px] text-[#4b5563]" aria-label="System status">
                <span className="w-[8px] h-[8px] rounded-full bg-[#17a864]" aria-hidden="true" />
                <span>Live • India • 14 FCs</span>
              </div>

              <div className="hidden md:block text-right leading-tight" aria-label="Signed in user">
                <div className="text-[13px] font-[640] text-[#1e232b]">Aarav Mehta</div>
                <div className="text-[11.4px] text-[#6b7280]">Head of Logistics Ops</div>
              </div>
              <div className="w-10 h-10 rounded-[12px] bg-[#141821] text-white grid place-items-center text-[12.8px] font-[700]" aria-label="User avatar Aarav Mehta">AM</div>
            </div>

            {/* Quick tabs – accessible horizontal scroll */}
            <div className="border-t border-[#eef0f3] px-3 md:px-7 py-[10px] overflow-x-auto" role="tablist" aria-label="Module quick switch">
              <div className="flex gap-[8px] min-w-max">
                {NAV.map(n=>(
                  <button
                    key={n.id}
                    role="tab"
                    aria-selected={active===n.id}
                    onClick={()=>setActive(n.id)}
                    className={cn(
                      "px-[13px] py-[7.5px] rounded-full text-[12.4px] font-[600] border transition-colors whitespace-nowrap",
                      active===n.id
                        ? "bg-[#ff5e14] text-white border-[#ff5e14]"
                        : "bg-white text-[#3d434f] border-[#d9dce3] hover:bg-[#f7f7f9]"
                    )}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
          </header>

          <main id="main-content" tabIndex={-1} className="flex-1 px-4 md:px-7 py-6 md:py-8 max-w-[1440px] w-full mx-auto focus:outline-none">
            {children}
          </main>

          <footer className="border-t border-[#e5e7eb] bg-white px-4 md:px-7 py-5 text-[11.6px] text-[#6f7785]">
            <div className="max-w-[1440px] mx-auto flex flex-wrap gap-x-6 gap-y-2 justify-between">
              <span>Portronics Logistics & ESG Intelligence Platform • PLEIP Enterprise v2.5</span>
              <span>ISO 14064 • GRI 306 • SEBI BRSR • SOC2 • Twin Optimization™</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ k }:{ k: typeof execKPIs[number]}) {
  const toneDot = k.tone==="good"||k.tone==="up" ? P.green : k.tone==="warn" ? P.amber : "#8b919d";
  const deltaBg = k.tone==="good"||k.tone==="up" ? P.greenSoft : k.tone==="warn" ? "#fff7e5" : "#f2f3f5";
  const deltaTxt = k.tone==="good"||k.tone==="up" ? P.green : k.tone==="warn" ? P.amber : "#545b67";
  return (
    <div className="pleip-card pleip-shadow-sm p-[17px] min-h-[132px] flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3">
        <div className="text-[12px] text-[#5b616d] font-[580]">{k.label}</div>
        <span aria-hidden="true" className="w-[8px] h-[8px] rounded-full mt-[5px] shrink-0" style={{ background: toneDot }} />
      </div>
      <div>
        <div className="text-[26px] font-[750] tracking-[-0.018em] text-[#12161c] thin-num leading-none">{k.value}</div>
        <div className="flex items-center gap-[9px] mt-[10px] flex-wrap">
          <span className="pill" style={{ background: deltaBg, color: deltaTxt }}>{k.delta}</span>
          <span className="text-[11.7px] text-[#6a717e]">{k.sub}</span>
        </div>
      </div>
    </div>
  );
}

function TwinScore({ business, esg, compact=false }:{ business:number, esg:number, compact?:boolean }) {
  return (
    <section className={cn("pleip-card p-[16px]", compact ? "" : "pleip-shadow-sm")} aria-label="Twin Optimization Score">
      <div className="text-[11px] font-[750] tracking-[.1em] text-[#d64a00] uppercase">Twin Optimization Score</div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px] mt-[12px]">
        <div>
          <div className="text-[11.5px] text-[#66707d] font-[600]">Business Impact</div>
          <div className="text-[28px] font-[750] tracking-[-0.018em] thin-num text-[#14171d]">{business}<span className="text-[15px] text-[#8890a0]"> /100</span></div>
          <div className="mt-[7px] h-[7px] rounded-full bg-[#eceef2] overflow-hidden" role="progressbar" aria-valuenow={business} aria-valuemin={0} aria-valuemax={100} aria-label="Business impact">
            <div className="h-full rounded-full" style={{ width: `${business}%`, background: P.orange }} />
          </div>
          <div className="text-[11px] text-[#6b7280] mt-[6px]">Cost ↓  •  SLA ↑  •  Margin ↑</div>
        </div>
        <div>
          <div className="text-[11.5px] text-[#66707d] font-[600]">ESG Impact</div>
          <div className="text-[28px] font-[750] tracking-[-0.018em] thin-num text-[#14171d]">{esg}<span className="text-[15px] text-[#8890a0]"> /100</span></div>
          <div className="mt-[7px] h-[7px] rounded-full bg-[#eceef2] overflow-hidden" role="progressbar" aria-valuenow={esg} aria-valuemin={0} aria-valuemax={100} aria-label="ESG impact">
            <div className="h-full rounded-full" style={{ width: `${esg}%`, background: P.green }} />
          </div>
          <div className="text-[11px] text-[#6b7280] mt-[6px]">CO₂ ↓  •  Waste ↓  •  ESG ↑</div>
        </div>
      </div>
      {!compact && (
        <div className="mt-[12px] pt-[12px] border-t border-[#eef0f3] text-[11.7px] text-[#5f6673]">
          Dual-outcome decision model • ISO 14064 • GRI 306 • SEBI BRSR aligned
        </div>
      )}
    </section>
  );
}

/* ---------- Modules (condensed but full-featured) ---------- */

function ExecutiveModule() {
  return (
    <div className="space-y-[20px]">
      <section aria-label="Executive KPIs" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[14px]">
        {execKPIs.map((k,i)=> <KpiCard key={i} k={k} />)}
      </section>

      <div className="grid grid-cols-12 gap-[16px]">
        <section className="col-span-12 xl:col-span-8 pleip-card pleip-shadow-sm p-[18px]" aria-label="Logistics cost, OTD and CO2 trend">
          <h2 className="text-[15px] font-[720] text-[#181b21]">Logistics cost • OTD • CO₂ convergence</h2>
          <p className="text-[12.4px] text-[#69707d] mb-2">Executive multi-variate trend • Apr–Sep FY26</p>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={costTrend} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#eef0f3" vertical={false}/>
                <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false}/>
                <YAxis yAxisId="left" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false}/>
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius: 12, borderColor: "#e3e5ea", fontSize: 12 }} />
                <Area yAxisId="left" type="monotone" dataKey="cost" fill="#fff0e6" stroke="#ff6a1f" strokeWidth={2.4}/>
                <Line yAxisId="right" type="monotone" dataKey="otd" stroke="#0b8a55" strokeWidth={2.4} dot={false}/>
                <Line yAxisId="left" type="monotone" dataKey="co2" stroke="#3b5bdb" strokeDasharray="5 5" strokeWidth={1.8} dot={false}/>
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-5 text-[11.8px] text-[#5f6672] pt-2">
            <span><span className="inline-block w-3 h-[3px] rounded bg-[#ff6a1f] mr-2 align-middle" />Logistics cost (₹L/day)</span>
            <span><span className="inline-block w-3 h-[3px] rounded bg-[#0b8a55] mr-2 align-middle" />On-time %</span>
            <span><span className="inline-block w-3 h-[3px] rounded bg-[#3b5bdb] mr-2 align-middle" />CO₂ t</span>
          </div>
        </section>

        <div className="col-span-12 xl:col-span-4 space-y-[16px]">
          <section className="pleip-card pleip-shadow-sm p-[18px]" aria-label="Courier mix">
            <h2 className="text-[14px] font-[700]">Courier mix • cost weighted</h2>
            <div className="h-[190px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={courierShare} dataKey="value" innerRadius={56} outerRadius={82} paddingAngle={2}>
                    {courierShare.map((_,i)=> <Cell key={i} fill={["#ff6a1f","#ff8a4a","#2d3138","#6f7583","#b4b8c1","#e5e6ea"][i%6]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="grid grid-cols-2 gap-y-1 gap-x-3 text-[11.8px] text-[#4b5563]">
              {courierShare.map(c=>(
                <li key={c.name} className="flex justify-between"><span>{c.name}</span><span className="thin-num font-[600]">{c.value}%</span></li>
              ))}
            </ul>
          </section>

          <TwinScore business={91} esg={87} />
        </div>

        <section className="col-span-12 lg:col-span-7 pleip-card pleip-shadow-sm p-[18px]" aria-label="Risk radar">
          <h2 className="text-[14px] font-[700] mb-1">AI risk radar • Supply chain health</h2>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={[
                { axis: "Cost Ctrl", A: 94 },
                { axis: "SLA", A: 96 },
                { axis: "Capacity", A: 88 },
                { axis: "ESG", A: 85 },
                { axis: "Inventory", A: 90 },
                { axis: "RTO", A: 82 },
              ]}>
                <PolarGrid stroke="#dde1e7"/>
                <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11, fill: "#5b616e" }}/>
                <PolarRadiusAxis angle={90} domain={[60,100]} tick={{ fontSize: 10, fill: "#8a919e" }}/>
                <Radar dataKey="A" stroke="#ff5e14" fill="#ff5e14" fillOpacity={0.17} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="col-span-12 lg:col-span-5 pleip-card pleip-shadow-sm p-[18px]" aria-label="Live AI alerts">
          <h2 className="text-[14px] font-[700]">Live AI alerts</h2>
          <ul className="mt-[12px] space-y-[11px] text-[12.8px]">
            {[
              { t:"BLR→CHE lane SLA drift", s:"Predicted +14h, re-route via HYD-S2", c:"high" },
              { t:"Delhi NCR warehouse cap 91.7%", s:"Spillover to PNQ recommended", c:"med" },
              { t:"Ecom Express damage spike", s:"0.67% last 72h, QA hold", c:"high" },
              { t:"Carbon budget 83% consumed", s:"Shift 2 lanes to rail surface", c:"med" },
              { t:"Festive surge pre-positioning", s:"A-SKUs to 6 metros +9% stock", c:"low" },
            ].map((a,i)=>(
              <li key={i} className="flex items-start gap-3 border-b border-[#f0f1f4] pb-[11px] last:border-0">
                <span aria-hidden="true" className={cn("mt-[5px] w-[8px] h-[8px] rounded-full shrink-0",
                  a.c==="high" ? "bg-[#d82d20]" : a.c==="med" ? "bg-[#b45309]" : "bg-[#0b8a55]")} />
                <div>
                  <div className="font-[620] text-[#1c2028]">{a.t}</div>
                  <div className="text-[#5f6672] text-[12.2px]">{a.s}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function CourierModule() {
  const [city, setCity] = useState("All India");
  const [wh, setWh] = useState("All FCs");
  const [cat, setCat] = useState("Electronics");
  return (
    <div className="space-y-[18px]">
      <section className="pleip-card p-4 flex flex-wrap items-center gap-3" aria-label="Courier filters">
        {[
          { label:"City Cluster", v:city, set:setCity, opts:["All India","Delhi NCR","Mumbai","Bengaluru","Chennai","Kolkata","Hyderabad","Pune"] },
          { label:"Warehouse", v:wh, set:setWh, opts:["All FCs","BLR-N1","DEL-NCR","BOM-W1","HYD-S2","MAA-S1","CCU-E1"] },
          { label:"Product", v:cat, set:setCat, opts:["Electronics","Audio","Power","Accessories","Home"] },
        ].map(f=>(
          <label key={f.label} className="flex items-center gap-2">
            <span className="text-[11.6px] text-[#5b616e] font-[600]">{f.label}</span>
            <select value={f.v} onChange={e=>f.set(e.target.value)} className="text-[12.6px] bg-[#f6f7f9] border border-[#d9dce3] rounded-[10px] px-3 py-[8px]">
              {f.opts.map(o=><option key={o}>{o}</option>)}
            </select>
          </label>
        ))}
        <div className="ml-auto text-[11.8px] text-[#5f6672]">Comparing 8 partners • 247,832 shipments • Last 90D</div>
      </section>

      <section className="pleip-card pleip-shadow-sm overflow-x-auto" aria-label="Courier performance table">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-[11px] uppercase tracking-[.08em] text-[#6b7280] border-b border-[#e7e9ee] bg-[#fafafb]">
              <th className="text-left px-[18px] py-[13px] font-[700]">Courier</th>
              <th className="text-right pr-4 py-[13px] font-[700]">Cost / shp</th>
              <th className="text-right pr-4 py-[13px] font-[700]">Avg TT(d)</th>
              <th className="text-right pr-4 py-[13px] font-[700]">SLA %</th>
              <th className="text-right pr-4 py-[13px] font-[700]">Damage</th>
              <th className="text-right pr-4 py-[13px] font-[700]">RTO %</th>
              <th className="text-right pr-4 py-[13px] font-[700]">CSAT</th>
              <th className="text-right pr-4 py-[13px] font-[700]">Vol</th>
              <th className="text-right pr-[18px] py-[13px] font-[700]">AI Rank</th>
            </tr>
          </thead>
          <tbody>
            {courierPerf.sort((a,b)=>b.ai-a.ai).map(r=>(
              <tr key={r.name} className="border-b border-[#f1f2f5] hover:bg-[#fff9f5]">
                <td className="px-[18px] py-[12px] font-[620] text-[#191d24]">{r.name}</td>
                <td className="text-right pr-4 thin-num">₹{r.cost}</td>
                <td className="text-right pr-4 thin-num">{r.time}</td>
                <td className="text-right pr-4 thin-num">{r.sla}%</td>
                <td className="text-right pr-4 thin-num">{r.damage}%</td>
                <td className="text-right pr-4 thin-num">{r.rto}%</td>
                <td className="text-right pr-4 thin-num">{r.csat}</td>
                <td className="text-right pr-4 thin-num text-[#5b616e]">{r.vol.toLocaleString("en-IN")}</td>
                <td className="text-right pr-[18px]"><span className="pill" style={{ background: r.ai >= 90 ? P.greenSoft : r.ai >= 84 ? "#fff6e6" : "#f1f2f5", color: r.ai >= 90 ? P.green : r.ai >= 84 ? P.amber : "#4b5563" }}>{r.ai}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="grid grid-cols-12 gap-[16px]">
        <section className="col-span-12 lg:col-span-7 pleip-card p-[18px]" aria-label="Cost vs SLA frontier">
          <h2 className="text-[13.8px] font-[700] mb-1">Cost vs SLA efficiency frontier</h2>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top:10, right:20, bottom:10, left:0 }}>
                <CartesianGrid stroke="#eef0f3"/>
                <XAxis type="number" dataKey="cost" name="Cost" unit="₹" tick={{ fontSize:12, fill:"#6b7280" }} domain={[135,205]} />
                <YAxis type="number" dataKey="sla" name="SLA" unit="%" tick={{ fontSize:12, fill:"#6b7280" }} domain={[90,99]} />
                <ZAxis type="number" dataKey="vol" range={[70, 260]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ borderRadius: 12, borderColor:"#dfe2e7", fontSize:12 }}/>
                <Scatter data={courierPerf} fill="#ff6a1f" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11.7px] text-[#66707d]">Bubble = monthly volume • Ideal = bottom-right (low cost, high SLA)</p>
        </section>
        <section className="col-span-12 lg:col-span-5 pleip-card p-[18px]" aria-label="AI rank insights">
          <h2 className="text-[13.7px] font-[700]">AI partner rank insights</h2>
          <div className="mt-[10px] space-y-[10px] text-[12.7px]">
            <div className="p-[11px] rounded-[12px] bg-[#f4faf6] border border-[#cfead9]"><b>Amazon TS (96)</b> – fastest TT 1.98d, 98.3% SLA. Premium metro.</div>
            <div className="p-[11px] rounded-[12px] bg-[#fff7ec] border border-[#ffe0b8]"><b>BlueDart (94)</b> – damage 0.14%. Fragile / high ASP.</div>
            <div className="p-[11px] rounded-[12px] bg-[#f7f9fc] border border-[#dce3ef]"><b>Shadowfax (88)</b> – lowest cost ₹143, CSAT 4.38.</div>
            <div className="p-[11px] rounded-[12px] bg-[#fff2f1] border border-[#ffd4cf]"><b>Watch: DTDC / Ecom</b> – delay &gt;7.9%, damage &gt;0.44%. Rebalance 14% vol.</div>
          </div>
        </section>
      </div>
    </div>
  );
}

function CostModule() {
  const opportunities = [
    { area: "Zone mis-allocation (B-zone priced as D)", impact: "₹6.4L/mo", effort: "Low", savePct: 23 },
    { area: "RTO reduction – address validation", impact: "₹5.1L/mo", effort: "Medium", savePct: 18 },
    { area: "Weight slab right-sizing", impact: "₹4.7L/mo", effort: "Low", savePct: 17 },
    { area: "Courier mix rebalance Tier-2", impact: "₹8.9L/mo", effort: "Medium", savePct: 32 },
    { area: "Consolidated bulk dispatch BLR", impact: "₹3.2L/mo", effort: "Low", savePct: 11 },
  ];
  return (
    <div className="space-y-[18px]">
      <div className="grid grid-cols-12 gap-[16px]">
        <section className="col-span-12 lg:col-span-7 pleip-card p-[18px]">
          <h2 className="text-[14px] font-[700]">Transportation spend by warehouse</h2>
          <div className="h-[290px] mt-[8px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={costByWarehouse} >
                <CartesianGrid stroke="#eef0f3" vertical={false}/>
                <XAxis dataKey="wh" tick={{ fontSize:12, fill:"#66707d"}} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fontSize:12, fill:"#66707d"}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius: 12, fontSize:12 }}/>
                <Bar dataKey="cost" fill="#ff6a1f" radius={[8,8,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
        <div className="col-span-12 lg:col-span-5 space-y-[16px]">
          <section className="pleip-card p-[18px]">
            <div className="text-[12.5px] text-[#5d6472] font-[600]">Projected monthly savings</div>
            <div className="text-[30px] font-[750] tracking-[-0.018em] text-[#0b8a55] thin-num">₹28.3 L</div>
            <div className="text-[12.4px] text-[#5e6572]">via AI courier reallocation • confidence 87%</div>
          </section>
          <TwinScore business={89} esg={82} compact />
        </div>
      </div>

      <section className="pleip-card p-[18px]" aria-label="Optimization opportunities">
        <h2 className="text-[14px] font-[700] mb-[10px]">Optimization opportunities • Pareto ranked</h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-[12px]">
          {opportunities.map(o=>(
            <div key={o.area} className="border border-[#e6e7eb] rounded-[14px] p-[14px] bg-[#fcfcfd]">
              <div className="text-[13px] font-[620] text-[#1b1f27]">{o.area}</div>
              <div className="flex items-end justify-between mt-[9px]">
                <div><div className="text-[20px] font-[750] text-[#0b8a55] thin-num">{o.impact}</div><div className="text-[11.4px] text-[#6b7280]">Effort: {o.effort}</div></div>
                <div className="text-right"><div className="text-[11px] text-[#747b87]">Save</div><div className="text-[13px] font-[700]">{o.savePct}%</div></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AiCourierModule() {
  const [origin, setOrigin] = useState("BLR-N1 • Bengaluru");
  const [pin, setPin] = useState("400052");
  const [weight, setWeight] = useState("0.42");
  const [dim, setDim] = useState("18×12×6");
  const [cat, setCat] = useState("Audio – Speaker");
  const [priority, setPriority] = useState("Standard 48-72h");

  const rec = useMemo(()=>{
    const isMetro = pin.startsWith("400")||pin.startsWith("110")||pin.startsWith("560")||pin.startsWith("700");
    const w = parseFloat(weight)||0.4;
    if (isMetro && w < 1.2) {
      return { courier:"BlueDart Air", conf:94, cost:189, tt:"28–36h", co2:"1.31 kg", save:"₹22 vs baseline", why:["SLA 97.4% metro","Damage 0.14% lowest","Premium fragile handling"], b:93, e:88 };
    }
    return { courier:"Delhivery Surface+", conf:91, cost:164, tt:"46–62h", co2:"1.48 kg", save:"₹34 vs baseline", why:["Best cost/SLA balance Tier-1","31.6% network share","Real-time POD API"], b:90, e:84 };
  },[pin,weight]);

  return (
    <div className="grid grid-cols-12 gap-[18px]">
      <section className="col-span-12 lg:col-span-5 pleip-card p-[20px]" aria-label="Courier recommendation input">
        <h2 className="text-[15px] font-[720]">Courier Recommendation Input</h2>
        <p className="text-[12.4px] text-[#66707d] mb-[14px]">Explainable AI • historical 247k shipments</p>
        <div className="space-y-[13px] text-[13px]">
          {[
            { l:"Origin warehouse", v:origin, s:setOrigin, opts:["BLR-N1 • Bengaluru","DEL-NCR • Gurgaon","BOM-W1 • Bhiwandi","HYD-S2 • Hyderabad","MAA-S1 • Chennai","CCU-E1 • Kolkata"] },
            { l:"Destination PIN", v:pin, s:setPin, input:true },
            { l:"Package weight (kg)", v:weight, s:setWeight, input:true },
            { l:"Dimensions (cm)", v:dim, s:setDim, input:true },
            { l:"Product category", v:cat, s:setCat, opts:["Audio – Speaker","Powerbank","Earphones / TWS","Soundbar / HT","Accessory / Cable","Projector"] },
            { l:"Delivery priority", v:priority, s:setPriority, opts:["Standard 48-72h","Express 24-36h","Economy 72-120h","Same-city"] },
          ].map(f=>(
            <label key={f.l} className="block">
              <div className="text-[11.7px] text-[#5f6672] font-[600] mb-[6px]">{f.l}</div>
              {f.input ? (
                <input value={f.v} onChange={e=>f.s?.(e.target.value)} className="w-full border border-[#ccd1d9] rounded-[12px] px-[13px] py-[10px] bg-white outline-none focus:border-[#ff9b6b]" />
              ) : (
                <select value={f.v} onChange={e=>f.s?.(e.target.value)} className="w-full border border-[#ccd1d9] rounded-[12px] px-[13px] py-[10px] bg-white">
                  {f.opts?.map(o=> <option key={o}>{o}</option>)}
                </select>
              )}
            </label>
          ))}
          <button className="w-full py-[12px] rounded-[12px] text-white font-[680] orange-grad" aria-label="Run AI recommendation">Run AI Recommendation →</button>
          <div className="text-[11.5px] text-[#6d7581]">Model: Gradient-boosted ranking • latency 183ms • retrained 11 Sep</div>
        </div>
      </section>

      <div className="col-span-12 lg:col-span-7 space-y-[16px]">
        <section className="pleip-card p-[20px] pleip-shadow-sm border-[#ffd7bf]" aria-label="AI recommended courier">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <div className="text-[11.5px] text-[#d64a00] font-[750] uppercase tracking-[.09em]">AI Recommended</div>
              <div className="text-[23px] font-[760] tracking-[-0.015em] mt-[4px]">{rec.courier}</div>
              <div className="text-[12.6px] text-[#556069]">Confidence {rec.conf}% • n=18,241 similar routes</div>
            </div>
            <div className="text-right">
              <div className="text-[11px] text-[#66707d]">Est. cost</div>
              <div className="text-[26px] font-[760] thin-num">₹{rec.cost}</div>
              <div className="text-[11.7px] text-[#0b8a55] font-[620]">{rec.save}</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-[12px] mt-[16px] text-[12.5px]">
            <div className="bg-[#fafafa] border border-[#e5e7eb] rounded-[12px] p-[12px]">
              <div className="text-[11px] text-[#66707d]">Transit</div>
              <div className="text-[15.8px] font-[700] thin-num">{rec.tt}</div>
            </div>
            <div className="bg-[#fafafa] border border-[#e5e7eb] rounded-[12px] p-[12px]">
              <div className="text-[11px] text-[#66707d]">CO₂e est</div>
              <div className="text-[15.8px] font-[700] thin-num">{rec.co2}</div>
            </div>
            <div className="bg-[#fafafa] border border-[#e5e7eb] rounded-[12px] p-[12px]">
              <div className="text-[11px] text-[#66707d]">PIN reach</div>
              <div className="text-[15.8px] font-[700]">19,440</div>
            </div>
          </div>

          <div className="mt-[16px]">
            <div className="text-[12.6px] font-[650] mb-[8px]">Explainability • Shap factors</div>
            <ul className="space-y-[8px] text-[12.7px] text-[#343a44]">
              {rec.why.map((w,i)=> <li key={i} className="flex gap-2"><span className="text-[#ff6a1f]">●</span>{w}</li>)}
              <li className="flex gap-2"><span className="text-[#0b8a55]">●</span>Route {origin.split(" ")[0]} → {pin.slice(0,3)}xxx optimal surface/air mix</li>
              <li className="flex gap-2"><span className="text-[#0b8a55]">●</span>Historical success 96.2% for {cat}</li>
            </ul>
          </div>
        </section>

        <TwinScore business={rec.b} esg={rec.e} />

        <section className="pleip-card p-[16px]" aria-label="Alternative couriers">
          <h3 className="text-[13px] font-[700] mb-[8px]">Alternatives • top 3</h3>
          <div className="grid sm:grid-cols-3 gap-[10px] text-[12.3px]">
            {[
              { n:"Shadowfax", c:"₹148", t:"52h", s:88 },
              { n:"Xpressbees", c:"₹159", t:"58h", s:86 },
              { n:"Ekart", c:"₹166", t:"51h", s:84 },
            ].map(a=>(
              <div key={a.n} className="border border-[#e5e7eb] rounded-[12px] p-[11px] bg-white">
                <div className="font-[650]">{a.n}</div>
                <div className="thin-num text-[#4e5561]">{a.c} • {a.t}</div>
                <div className="text-[11px] text-[#6e7581]">score {a.s}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function WarehouseModule() {
  return (
    <div className="space-y-[18px]">
      <section className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-[14px]" aria-label="Warehouse Utilization">
        {warehouseKpis.map(w=>(
          <div key={w.wh} className="pleip-card p-[15px]">
            <div className="text-[12.8px] font-[700]">{w.wh}</div>
            <div className="mt-[9px]">
              <div className="text-[11px] text-[#66707d]">Utilization</div>
              <div className="mt-[5px] h-[7px] bg-[#eceef2] rounded-full overflow-hidden" role="progressbar" aria-valuenow={w.util} aria-valuemin={0} aria-valuemax={100} aria-label={`${w.wh} utilization`}>
                <div className="h-full rounded-full" style={{ width: `${w.util}%`, background: w.util>88? P.amber : P.orange }} />
              </div>
              <div className="text-[12.3px] font-[620] mt-[4px] thin-num">{w.util}%</div>
            </div>
            <div className="text-[11.6px] text-[#5b616d] mt-[9px] leading-[1.55]">
              Dispatch {w.dispatch}%<br/>
              OPT {w.opt}h<br/>
              Idle {w.idle}<br/>
              Prod {w.prod}
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-12 gap-[16px]">
        <section className="col-span-12 lg:col-span-7 pleip-card p-[18px]" aria-label="Outbound trend">
          <h2 className="text-[13.8px] font-[700]">Outbound trend • units / day</h2>
          <div className="h-[250px] mt-[6px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { d:"1 Sep", u:6120 },{ d:"4 Sep", u:6840 },{ d:"7 Sep", u:7210 },{ d:"10 Sep", u:6980 },{ d:"13 Sep", u:7620 },{ d:"16 Sep", u:8110 },{ d:"19 Sep", u:8430 },{ d:"22 Sep", u:7990 },{ d:"25 Sep", u:8840 },{ d:"28 Sep", u:9210 }
              ]}>
                <defs>
                  <linearGradient id="whg2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff6a1f" stopOpacity={0.26}/>
                    <stop offset="95%" stopColor="#ff6a1f" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#eef0f3" vertical={false}/>
                <XAxis dataKey="d" tick={{ fontSize:11, fill:"#6b7280"}} axisLine={false} tickLine={false}/>
                <YAxis tick={{ fontSize:11, fill:"#6b7280"}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius:12, fontSize:12 }}/>
                <Area type="monotone" dataKey="u" stroke="#ff6a1f" fill="url(#whg2)" strokeWidth={2.2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="col-span-12 lg:col-span-5 pleip-card p-[18px]" aria-label="Bottlenecks">
          <h2 className="text-[13.8px] font-[700]">Bottlenecks • AI identified</h2>
          <ul className="mt-[10px] space-y-[10px] text-[12.6px]">
            {[
              { l:"DEL-NCR dock congestion 18:00-22:00", a:"Add temp bay 3 • +14% throughput" },
              { l:"MAA-S1 pick accuracy 96.4% ↓", a:"RF scan retraining batch this week" },
              { l:"CCU-E1 idle inventory 4.6d", a:"Transfer slow SKUs → BOM & BLR" },
              { l:"BOM-W1 loading efficiency", a:"Slotting re-opt saved 0.7h avg" },
            ].map((b,i)=>(
              <li key={i} className="border border-[#e5e7eb] rounded-[12px] px-[12px] py-[11px] bg-[#fcfcfe]">
                <div className="font-[600] text-[#1e232b]">{b.l}</div>
                <div className="text-[#5e6571]">{b.a}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function TrackingModule() {
  const [q, setQ] = useState("");
  const filtered = shipmentsLive.filter(s => !q || (s.id+s.order+s.dest+s.courier).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="space-y-[16px]">
      <section className="pleip-card p-[14px] flex flex-wrap gap-[10px] items-center" aria-label="Shipment search">
        <label className="flex-1 min-w-[260px]">
          <span className="sr-only">Search shipments</span>
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search Order ID, PTX tracking, courier, PIN, warehouse…" className="w-full border border-[#ccd1d9] rounded-[12px] px-[14px] py-[10px] text-[13.5px] bg-white outline-none focus:border-[#ff9f74]" />
        </label>
        <div className="text-[12px] text-[#5f6672]">Live: {filtered.length} / {shipmentsLive.length} lanes • auto-refresh 30s</div>
      </section>

      <section className="pleip-card overflow-hidden" aria-label="Live shipments">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px] min-w-[820px]">
            <thead>
              <tr className="text-[11px] uppercase tracking-[.08em] text-[#6b7280] border-b border-[#e5e7eb] bg-[#fafafb]">
                <th className="text-left px-[16px] py-[13px]">Tracking</th>
                <th className="text-left px-[10px] py-[13px]">Route</th>
                <th className="text-left px-[10px] py-[13px]">Courier</th>
                <th className="text-left px-[10px] py-[13px]">Destination</th>
                <th className="text-left px-[10px] py-[13px]">Status</th>
                <th className="text-right pr-[16px] py-[13px]">ETA</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s=>(
                <tr key={s.id} className="border-b border-[#f0f1f4] hover:bg-[#fff9f5]">
                  <td className="px-[16px] py-[12px]">
                    <div className="font-[640] text-[#1a1d24]">{s.id}</div>
                    <div className="text-[11.7px] text-[#66707d]">{s.order} • {s.value}</div>
                  </td>
                  <td className="px-[10px] py-[12px] text-[#4b5563]">{s.wh}</td>
                  <td className="px-[10px] py-[12px]">{s.courier}</td>
                  <td className="px-[10px] py-[12px]">{s.dest}</td>
                  <td className="px-[10px] py-[12px]">
                    <span className={cn("pill",
                      s.status==="Delivered" ? "bg-[#eefaf4] text-[#0b7a4e]" :
                      s.status==="Delayed" ? "bg-[#fff1ef] text-[#c92a1a]" :
                      s.status==="Out for Delivery" ? "bg-[#fff6e5] text-[#9a5b00]" :
                      "bg-[#f0f2f5] text-[#455060]"
                    )}>{s.status}</span>
                  </td>
                  <td className="pr-[16px] py-[12px] text-right thin-num font-[600]">{s.eta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-[16px]">
        <section className="lg:col-span-2 pleip-card p-[16px]" aria-label="Network heatmap">
          <h2 className="text-[13.6px] font-[700]">India network heatmap • Sep volume</h2>
          <div className="mt-[12px] rounded-[14px] bg-gradient-to-br from-[#fff8f2] via-[#fff] to-[#f5f8ff] border border-[#eadfce] h-[248px] relative overflow-hidden">
            <svg viewBox="0 0 600 280" className="w-full h-full" role="img" aria-label="India logistics network map">
              {[
                [170,72],[203,96],[234,116],[188,139],[246,146],[269,170],[232,197],[197,219],
                [313,128],[350,153],[381,187],[294,206],
                [132,146],[117,178],[149,203],
                [420,160],[446,192]
              ].map(([x,y],i)=>(
                <g key={i}>
                  <circle cx={x} cy={y} r={18-i%3*3} fill="#ff6a1f" opacity="0.10"/>
                  <circle cx={x} cy={y} r={5} fill="#ff5e14"/>
                </g>
              ))}
              <g stroke="#ffb289" strokeWidth="1.6" fill="none" opacity=".85">
                <path d="M203 96 C246 116 293 127 350 153" />
                <path d="M188 139 C232 170 294 186 381 187" />
                <path d="M234 116 C269 148 313 180 420 160" />
              </g>
            </svg>
            <div className="absolute bottom-3 left-3 text-[11px] text-[#5f6672] bg-white/88 px-2 py-1 rounded-[8px] border border-[#edddd0]">
              19,440 PINs • 14 FCs • 8 courier nets
            </div>
          </div>
        </section>
        <section className="pleip-card p-[16px]" aria-label="Delay breakdown">
          <h2 className="text-[13.6px] font-[700]">Delay breakdown</h2>
          <div className="mt-[10px] space-y-[9px] text-[12.6px]">
            {[
              { k:"On-time", v:94.7, c:P.green },
              { k:"1-24h late", v:3.4, c:P.amber },
              { k:"24-48h", v:1.3, c:"#c84a2a" },
              { k:"48h+", v:0.6, c:P.red },
            ].map(d=>(
              <div key={d.k}>
                <div className="flex justify-between mb-[5px]"><span>{d.k}</span><span className="thin-num font-[600]">{d.v}%</span></div>
                <div className="h-[7px] bg-[#eceef2] rounded-full overflow-hidden">
                  <div style={{ width: `${d.v* (d.k==="On-time"?1:10)}%`, background:d.c }} className="h-full rounded-full"/>
                </div>
              </div>
            ))}
          </div>
          <div className="text-[11.7px] text-[#5f6672] mt-[12px]">2 active delay lanes • auto reroute enabled</div>
        </section>
      </div>
    </div>
  );
}

function EsgModule() {
  return (
    <div className="space-y-[18px]">
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[14px]" aria-label="ESG headline metrics">
        {[
          { l:"Transport CO₂ (Sep)", v:"412.7 t", d:"−18.3t MoM", good:true },
          { l:"CO₂ / Shipment", v:"1.67 kg", d:"−0.21kg", good:true },
          { l:"Sustainable packaging", v:"67%", d:"+5pp MoM", good:true },
          { l:"Paperless POD", v:"91%", d:"+4pp", good:true },
        ].map(k=>(
          <div key={k.l} className="pleip-card p-[16px]">
            <div className="text-[11.8px] text-[#5f6672] font-[600]">{k.l}</div>
            <div className="text-[26px] font-[750] mt-[5px] thin-num">{k.v}</div>
            <div className={cn("text-[11.8px] mt-[4px]", k.good ? "text-[#0b8a55]" : "text-[#d12a1d]")}>{k.d}</div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-12 gap-[16px]">
        <section className="col-span-12 lg:col-span-7 pleip-card p-[18px]">
          <h2 className="text-[14px] font-[700]">ESG convergence • CO₂ ↓ packaging ↑ paperless ↑</h2>
          <div className="h-[260px] mt-[6px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={esgTrend}>
                <CartesianGrid stroke="#eef0f3" vertical={false}/>
                <XAxis dataKey="m" tick={{fontSize:12, fill:"#6b7280"}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fontSize:12, fill:"#6b7280"}} axisLine={false} tickLine={false}/>
                <Tooltip contentStyle={{ borderRadius:12, fontSize:12 }}/>
                <Line type="monotone" dataKey="co2" stroke="#3b5bdb" strokeWidth={2.2} dot={false}/>
                <Line type="monotone" dataKey="pkg" stroke="#0b8a55" strokeWidth={2.2} dot={false}/>
                <Line type="monotone" dataKey="paperless" stroke="#ff6a1f" strokeWidth={2.2} dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="text-[11.8px] text-[#5f6672] flex gap-5 flex-wrap">
            <span>● CO₂ tonnes</span><span className="text-[#0b8a55]">● Sustainable pkg %</span><span className="text-[#d64a00]">● Paperless %</span>
          </div>
        </section>
        <section className="col-span-12 lg:col-span-5 pleip-card p-[18px]" aria-label="CO2 per shipment">
          <h2 className="text-[14px] font-[700] mb-[10px]">CO₂ per shipment • by courier</h2>
          <div className="space-y-[9px]">
            {esgByCourier.map(e=>(
              <div key={e.courier}>
                <div className="flex justify-between text-[12.4px]"><span>{e.courier}</span><span className="thin-num">{e.co2p} kg • {e.sustain}% green</span></div>
                <div className="h-[7px] bg-[#eceef2] rounded-full overflow-hidden mt-[4px]" role="progressbar" aria-valuenow={Math.round((e.co2p/1.9)*100)} aria-valuemin={0} aria-valuemax={100}>
                  <div className="h-full rounded-full" style={{ width: `${Math.min(100, (e.co2p/1.9)*100)}%`, background: e.co2p<1.4 ? P.green : e.co2p<1.6 ? P.amber : P.red }}/>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="col-span-12 pleip-card p-[18px]">
          <h2 className="text-[14px] font-[700] mb-[10px]">Environmental • Social • Governance</h2>
          <div className="grid md:grid-cols-3 gap-[14px] text-[12.8px]">
            <div className="border border-[#cfead9] bg-[#f7fdf9] rounded-[14px] p-[14px]">
              <div className="font-[700] text-[#0a6b44]">Environmental</div>
              <ul className="mt-[7px] text-[#31443a] space-y-[5px] list-disc pl-4">
                <li>Route optimization −48.9t CO₂ Q2</li>
                <li>Shipment consolidation 31% uplift</li>
                <li>Eco-Pack adoption 67% SKUs</li>
                <li>EV last-mile pilots: 3 cities</li>
              </ul>
            </div>
            <div className="border border-[#d6ddf7] bg-[#f8faff] rounded-[14px] p-[14px]">
              <div className="font-[700] text-[#2440b5]">Social</div>
              <ul className="mt-[7px] text-[#31394f] space-y-[5px] list-disc pl-4">
                <li>Delivery partner safety score 91/100</li>
                <li>NPS delivery ↑ +6 to 68</li>
                <li>Driver fair-pay audit quarterly</li>
                <li>Diversity logistics partners 27% women-led</li>
              </ul>
            </div>
            <div className="border border-[#ecd7b9] bg-[#fffaf3] rounded-[14px] p-[14px]">
              <div className="font-[700] text-[#8a5600]">Governance</div>
              <ul className="mt-[7px] text-[#433422] space-y-[5px] list-disc pl-4">
                <li>ISO 14064 GHG accounting</li>
                <li>SEBI BRSR Core reporting</li>
                <li>Logistics audit trail 100% digital</li>
                <li>AI decision explainability 94.2%</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function CarbonSimModule() {
  const [courierShift, setCourierShift] = useState(18);
  const [consol, setConsol] = useState(31);
  const [mode, setMode] = useState(22);
  const [pack, setPack] = useState(67);

  const baseCo2 = 412.7;
  const baseCost = 42.7;
  const co2Save = (courierShift*0.42 + consol*0.59 + mode*0.73 + (pack-40)*0.18);
  const costSave = (courierShift*0.11 + consol*0.27 + mode*0.19 + (pack-40)*0.033);

  return (
    <div className="grid grid-cols-12 gap-[16px]">
      <section className="col-span-12 lg:col-span-5 pleip-card p-[18px] space-y-[16px]" aria-label="Carbon simulator controls">
        <div>
          <h2 className="text-[15px] font-[720]">Carbon Reduction Simulator</h2>
          <p className="text-[12.4px] text-[#5f6672]">What-if planner • annual projection</p>
        </div>
        {[
          { label:`Green courier shift ${courierShift}%`, v:courierShift, set:setCourierShift, max:40, note:"Move volume to low-emission partners" },
          { label:`Shipment consolidation ${consol}%`, v:consol, set:setConsol, max:55, note:"Batch & multi-order combine" },
          { label:`Surface / rail mode ${mode}%`, v:mode, set:setMode, max:45, note:"Air → surface transition" },
          { label:`Sustainable packaging ${pack}%`, v:pack, set:setPack, max:95, min:40, note:"Eco-Pack certified" },
        ].map(s=>(
          <div key={s.label}>
            <label className="flex justify-between text-[12.7px] font-[600] mb-[6px]">
              <span>{s.label}</span>
              <span className="thin-num text-[#d64a00]">{s.v}%</span>
            </label>
            <input type="range" min={s.min ?? 0} max={s.max} value={s.v} onChange={e=>s.set(parseInt(e.target.value))} className="w-full accent-[#ff5e14]" aria-label={s.label} />
            <div className="text-[11.5px] text-[#66707d]">{s.note}</div>
          </div>
        ))}
        <div className="text-[11.5px] text-[#5f6672] bg-[#f7f8fa] border border-[#e5e7eb] rounded-[12px] p-[11px]">
          Scenario auto-syncs to Twin Optimization score. Export to BRSR ready.
        </div>
      </section>

      <div className="col-span-12 lg:col-span-7 space-y-[16px]">
        <div className="grid sm:grid-cols-2 gap-[14px]">
          <div className="pleip-card p-[16px]">
            <div className="text-[11.7px] text-[#5f6672] font-[600]">CO₂ before</div>
            <div className="text-[26px] font-[750] thin-num">{baseCo2} t</div>
            <div className="text-[11.6px] text-[#6b7280]">Monthly baseline</div>
          </div>
          <div className="pleip-card p-[16px] border-[#bfe8d2] bg-[#f5fff8]">
            <div className="text-[11.7px] text-[#0a7a4e] font-[700]">CO₂ after</div>
            <div className="text-[26px] font-[750] thin-num text-[#0b8a55]">{(baseCo2 - co2Save).toFixed(1)} t</div>
            <div className="text-[11.6px] text-[#0a7a4e]">−{co2Save.toFixed(1)} t / mo</div>
          </div>
          <div className="pleip-card p-[16px]">
            <div className="text-[11.7px] text-[#5f6672] font-[600]">Cost before</div>
            <div className="text-[26px] font-[750] thin-num">₹{baseCost} L</div>
            <div className="text-[11.6px] text-[#6b7280]">per day</div>
          </div>
          <div className="pleip-card p-[16px] border-[#ffdcbf] bg-[#fff7f0]">
            <div className="text-[11.7px] text-[#b64a00] font-[700]">Cost after</div>
            <div className="text-[26px] font-[750] thin-num text-[#c24a00]">₹{(baseCost-costSave).toFixed(1)} L</div>
            <div className="text-[11.6px] text-[#a84700]">save ₹{costSave.toFixed(1)}L / day</div>
          </div>
        </div>

        <TwinScore business={86 + Math.round((courierShift+consol)/15)} esg={84 + Math.round((mode+pack-40)/13)} />

        <section className="pleip-card p-[16px]" aria-label="Annualized impact">
          <h3 className="text-[13px] font-[700] mb-[8px]">Annualized impact</h3>
          <div className="grid sm:grid-cols-3 gap-[10px] text-[12.6px]">
            <div className="bg-[#f4faf6] border border-[#cfead9] rounded-[12px] p-[12px]"><div className="text-[19px] font-[750] text-[#0b8a55] thin-num">−{(co2Save*12).toFixed(0)}t</div><div className="text-[#3d5d4e]">CO₂ / yr</div></div>
            <div className="bg-[#fff6ef] border border-[#ffdbbb] rounded-[12px] p-[12px]"><div className="text-[19px] font-[750] text-[#c24a00] thin-num">₹{(costSave*365/10).toFixed(1)} Cr</div><div className="text-[#7a4c28]">saved / yr</div></div>
            <div className="bg-[#f5f7ff] border border-[#d6def6] rounded-[12px] p-[12px]"><div className="text-[19px] font-[750] text-[#2044c6] thin-num">+17</div><div className="text-[#475173]">ESG score pts</div></div>
          </div>
        </section>
      </div>
    </div>
  );
}

function AiEsgModule() {
  return (
    <div className="space-y-[16px]">
      <section className="pleip-card p-[16px] flex flex-wrap items-center justify-between gap-3" aria-label="AI ESG header">
        <div>
          <h2 className="text-[15px] font-[720]">AI ESG Recommendation Center</h2>
          <p className="text-[12.5px] text-[#5f6672]">Twin Optimization • Business + ESG co-improvement</p>
        </div>
        <div className="text-[11.8px] text-[#5a616d]">6 active initiatives • est. ₹31.46L/mo + −64.1t CO₂</div>
      </section>

      <div className="grid gap-[14px]">
        {aiEsgRecs.map(r=>(
          <article key={r.title} className="pleip-card p-[16px] flex flex-col lg:flex-row lg:items-center gap-[14px]">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-[13.2px] font-[680] text-[#171b22]">{r.title}</h3>
                <span className="pill bg-[#f0f2f5] text-[#485060]">{r.tag}</span>
                <span className={cn("pill",
                  r.priority==="P0" ? "bg-[#fff0ee] text-[#c42717]" :
                  r.priority==="P1" ? "bg-[#fff7df] text-[#8a5a00]" :
                  "bg-[#eef1f5] text-[#4b5563]"
                )}>{r.priority}</span>
              </div>
              <div className="text-[12.3px] text-[#5d6471] mt-[4px]">Impact {r.impact} • Complexity {r.complexity}</div>
            </div>
            <div className="flex gap-[18px] text-[12.4px] flex-wrap items-center">
              <div><div className="text-[11px] text-[#66707d]">Financial</div><div className="font-[700] text-[#0b8a55] thin-num">{r.save}</div></div>
              <div><div className="text-[11px] text-[#66707d]">CO₂</div><div className="font-[700] text-[#244ed8] thin-num">{r.co2}</div></div>
              <div className="w-[120px]">
                <div className="text-[11px] text-[#66707d]">Twin Score</div>
                <div className="h-[7px] bg-[#eceef2] rounded-full mt-[5px] overflow-hidden" role="progressbar" aria-valuenow={r.impact} aria-valuemin={0} aria-valuemax={100}>
                  <div className="h-full" style={{ width:`${r.impact}%`, background:`linear-gradient(90deg, ${P.orange} 0%, ${P.green} 100%)` }}/>
                </div>
              </div>
              <button className="px-[14px] py-[9px] rounded-[11px] bg-[#141821] text-white text-[12.4px] font-[600]">Deploy</button>
            </div>
          </article>
        ))}
      </div>

      <TwinScore business={93} esg={90} />
    </div>
  );
}

function AnalyticsModule() {
  const [tab, setTab] = useState("pareto");
  return (
    <div className="space-y-[16px]">
      <nav className="pleip-card p-[12px] flex flex-wrap gap-[8px]" aria-label="Analytics tabs">
        {[
          ["pareto","Pareto"],
          ["abc","ABC Analysis"],
          ["variance","Cost Variance"],
          ["trend","Trend / MA"],
          ["forecast","Forecast"],
          ["route","Route Eff."],
          ["sla","SLA Perf"],
          ["risk","Risk Map"],
          ["kpi","KPI Decomp"],
        ].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)}
            aria-pressed={tab===id}
            className={cn("px-[14px] py-[9px] rounded-[11px] text-[12.7px] font-[600] border",
              tab===id ? "bg-[#ff5e14] text-white border-[#ff5e14]" : "bg-white text-[#3d444f] border-[#d7dbe3] hover:bg-[#f7f7f9]")}>
            {label}
          </button>
        ))}
      </nav>

      {tab==="pareto" && (
        <section className="pleip-card p-[18px]" aria-label="Pareto analysis">
          <h2 className="text-[14px] font-[700] mb-2">Pareto • 80/20 cost leakage</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={paretoData}>
                <CartesianGrid stroke="#eef0f3" vertical={false}/>
                <XAxis dataKey="cause" tick={{ fontSize:11, fill:"#5b616e"}} angle={-14} textAnchor="end" height={68}/>
                <YAxis tick={{fontSize:12, fill:"#5b616e"}}/>
                <Tooltip contentStyle={{ borderRadius:12, fontSize:12 }}/>
                <Bar dataKey="cost" fill="#ff6a1f" radius={[7,7,0,0]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[12.4px] text-[#55606e]">Top 3 causes = 76% of avoidable spend (₹30.4L/mo)</p>
        </section>
      )}

      {tab==="abc" && (
        <section className="pleip-card p-[18px]">
          <h2 className="text-[14px] font-[700] mb-[14px]">ABC • SKU velocity vs margin</h2>
          <div className="grid md:grid-cols-3 gap-[12px]">
            {abcData.map(a=>(
              <div key={a.sku} className="border border-[#e5e7eb] rounded-[14px] p-[16px]">
                <div className="text-[12.7px] font-[700]">{a.sku}</div>
                <div className="mt-[10px] text-[13px] text-[#4b5563]">SKU % {a.pct} • Vol {a.vol}</div>
                <div className="text-[22px] font-[750] mt-[6px] thin-num" style={{ color: a.color }}>Margin {a.margin}</div>
              </div>
            ))}
          </div>
          <p className="text-[12.3px] text-[#5b6472] mt-[12px]">A-items drive 71% volume – prioritize BLR/DEL micro-FC stock.</p>
        </section>
      )}

      {tab==="variance" && (
        <section className="pleip-card p-[18px]">
          <h2 className="text-[14px] font-[700] mb-2">Cost variance • budget vs actual</h2>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { n:"Courier", bud:18.4, act:17.1 },
                { n:"Fuel surch.", bud:4.2, act:3.9 },
                { n:"RTO", bud:3.8, act:2.7 },
                { n:"Packaging", bud:2.6, act:2.4 },
                { n:"Last-mile", bud:9.1, act:8.6 },
                { n:"Returns", bud:2.4, act:2.1 },
              ]}>
                <CartesianGrid stroke="#eef0f3" vertical={false}/>
                <XAxis dataKey="n" tick={{ fontSize:12, fill:"#5b616e"}}/>
                <YAxis tick={{ fontSize:12, fill:"#5b616e"}}/>
                <Tooltip/>
                <Bar dataKey="bud" fill="#c9ccd4" radius={[6,6,0,0]} name="Budget"/>
                <Bar dataKey="act" fill="#ff6a1f" radius={[6,6,0,0]} name="Actual"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {tab==="trend" && (
        <section className="pleip-card p-[18px]">
          <h2 className="text-[14px] font-[700]">7-day moving average • daily shipments</h2>
          <div className="h-[280px] mt-[8px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={Array.from({length:30},(_,i)=>({ d:`${i+1}`, v: 7200 + Math.sin(i/3)*650 + i*38 }))}>
                <CartesianGrid stroke="#eef0f3" vertical={false}/>
                <XAxis dataKey="d" tick={{fontSize:11, fill:"#6b7280"}}/>
                <YAxis tick={{fontSize:12, fill:"#6b7280"}}/>
                <Tooltip/>
                <Line type="monotone" dataKey="v" stroke="#ff6a1f" strokeWidth={2.2} dot={false}/>
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {tab==="forecast" && (
        <section className="pleip-card p-[18px]">
          <h2 className="text-[14px] font-[700]">Transportation cost forecast • ETS</h2>
          <div className="h-[300px] mt-[6px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mergeForecast()}>
                <CartesianGrid stroke="#eef0f3" vertical={false}/>
                <XAxis dataKey="m" tick={{fontSize:12, fill:"#66707d"}}/>
                <YAxis tick={{fontSize:12, fill:"#66707d"}}/>
                <Tooltip/>
                <Line type="monotone" dataKey="actual" stroke="#1f2937" strokeWidth={2.3} dot/>
                <Line type="monotone" dataKey="fc" stroke="#ff6a1f" strokeDasharray="6 5" strokeWidth={2.3} dot/>
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[12.4px] text-[#55606d]">Dec peak ₹52.4L/day projected • pre-position inventory now.</p>
        </section>
      )}

      {["route","sla","risk","kpi"].includes(tab) && (
        <section className="pleip-card p-[18px]">
          <h2 className="text-[14px] font-[700] mb-[10px]">
            {tab==="route" && "Route efficiency • km / stop"}
            {tab==="sla" && "SLA performance decomposition"}
            {tab==="risk" && "Supply chain risk heatmap"}
            {tab==="kpi" && "KPI decomposition tree"}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[12px] text-[12.6px]">
            {[
              { t:"Avg km/stop", v:"4.7", ch:"-0.9" },
              { t:"Stops / route", v:"28.3", ch:"+3.1" },
              { t:"Fill rate", v:"87.4%", ch:"+5.2pp" },
              { t:"Empty backhaul", v:"11.2%", ch:"-4.4pp" },
            ].map(m=>(
              <div key={m.t} className="border border-[#e5e7eb] rounded-[13px] p-[14px] bg-[#fbfbfc]">
                <div className="text-[#5f6672]">{m.t}</div>
                <div className="text-[22px] font-[750] thin-num">{m.v}</div>
                <div className="text-[#0b8a55] text-[12px]">{m.ch}</div>
              </div>
            ))}
          </div>
          <p className="text-[12.3px] text-[#5e6571] mt-[12px]">PowerBI-grade modeling • DAX-style measures • refreshed hourly.</p>
        </section>
      )}
    </div>
  );
}

function AboutModule() {
  return (
    <div className="space-y-[18px] max-w-[1040px]">
      <section className="pleip-card p-[26px]">
        <div className="text-[11.5px] text-[#d64a00] font-[750] uppercase tracking-[.12em]">Portronics PLEIP • Project Vision</div>
        <h2 className="text-[28px] font-[760] tracking-[-0.019em] mt-[8px]">Logistics & ESG Intelligence Platform</h2>
        <p className="text-[15.5px] text-[#434a56] mt-[8px] max-w-[780px] leading-[1.62]">
          An AI-powered decision support system engineered for modern enterprise supply chains – optimizing transportation cost, courier performance, warehouse productivity, and ESG impact in a single executive-grade interface.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-[16px]">
        <section className="pleip-card p-[20px]">
          <h3 className="text-[13.8px] font-[700] mb-[8px]">Business problem</h3>
          <p className="text-[13.4px] text-[#434a56] leading-[1.66]">
            Indian D2C electronics experiences volatile last-mile costs, multi-courier SLA dispersion, RTO leakage 3–6%, and rising Scope-3 reporting demands (SEBI BRSR). PLEIP unifies cost control + ESG stewardship with Twin Optimization scoring – every recommendation quantifies both P&L and carbon impact.
          </p>
        </section>
        <section className="pleip-card p-[20px]">
          <h3 className="text-[13.8px] font-[700] mb-[8px]">Analytical methodology</h3>
          <ul className="text-[13.3px] text-[#434a56] leading-[1.7] list-disc pl-[18px]">
            <li>Pareto / ABC / Cost Variance / MA forecasting</li>
            <li>Gradient-boosted courier ranking (AUC .91)</li>
            <li>Route efficiency + backhaul elimination modeling</li>
            <li>ISO 14064 / GHG Protocol Scope-3 emissions</li>
            <li>Twin Optimization Score: Business × ESG</li>
          </ul>
        </section>
        <section className="pleip-card p-[20px]">
          <h3 className="text-[13.8px] font-[700] mb-[8px]">KPI framework</h3>
          <dl className="text-[13.2px] text-[#434a56] grid grid-cols-2 gap-y-[6px]">
            <dt>Cost / Shipment</dt><dd className="thin-num text-right font-[600]">₹172</dd>
            <dt>OTD %</dt><dd className="thin-num text-right font-[600]">94.7%</dd>
            <dt>RTO %</dt><dd className="thin-num text-right font-[600]">3.4%</dd>
            <dt>CO₂ / Shipment</dt><dd className="thin-num text-right font-[600]">1.67 kg</dd>
            <dt>ESG Score</dt><dd className="thin-num text-right font-[600]">81 / 100</dd>
            <dt>Supply Chain Health</dt><dd className="thin-num text-right font-[600]">92.4</dd>
          </dl>
        </section>
        <section className="pleip-card p-[20px]">
          <h3 className="text-[13.8px] font-[700] mb-[8px]">Architecture</h3>
          <p className="text-[13.2px] text-[#454c57] leading-[1.65]">
            React 19 + Vite • Tailwind enterprise design system<br/>
            Recharts analytics • Edge compute-ready<br/>
            Event-driven shipment telemetry • SOC2<br/>
            API-first: Courier, WMS, TMS, Carbon Ledger<br/>
            India-scale: 14 FCs • 19,440 PINs • 247k shipments
          </p>
        </section>
      </div>

      <section className="pleip-card p-[20px]">
        <h3 className="text-[13.8px] font-[700] mb-[10px]">Business & ESG value delivered</h3>
        <div className="grid sm:grid-cols-3 gap-[14px] text-[13.2px]">
          <div className="bg-[#f4faf6] border border-[#cfead9] rounded-[13px] p-[14px]">
            <div className="text-[20px] font-[750] text-[#0b8a55] thin-num">₹38.4L</div>
            <div className="text-[#355548]">Q2 logistics savings</div>
          </div>
          <div className="bg-[#fff6ef] border border-[#ffd8b8] rounded-[13px] p-[14px]">
            <div className="text-[20px] font-[750] text-[#c24a00] thin-num">-6.2%</div>
            <div className="text-[#6f4a29]">Monthly cost reduction</div>
          </div>
          <div className="bg-[#f5f7ff] border border-[#d6def6] rounded-[13px] p-[14px]">
            <div className="text-[20px] font-[750] text-[#2045c6] thin-num">−48.9t</div>
            <div className="text-[#3b4668]">CO₂ Q2 avoided</div>
          </div>
        </div>
        <p className="text-[12.8px] text-[#55606e] mt-[12px]">Future AI roadmap: predictive RTO prevention • dynamic lane pricing • autonomous warehouse slotting • generative ESG BRSR reporting • EV route co-pilot.</p>
      </section>
    </div>
  );
}

export default function App() {
  const [active, setActive] = useState("executive");

  // keyboard quick nav
  useEffect(()=>{
    const h=(e:KeyboardEvent)=>{
      if((e.metaKey||e.ctrlKey) && e.key>="1" && e.key<="9"){
        const map = ["executive","courier","cost","ai","warehouse","tracking","esg","carbon","esgai"];
        const idx = parseInt(e.key)-1;
        if(map[idx]) setActive(map[idx]);
      }
    };
    window.addEventListener("keydown",h);
    return ()=>window.removeEventListener("keydown",h);
  },[]);

  return (
    <AppShell active={active} setActive={setActive}>
      {active==="executive" && <ExecutiveModule/>}
      {active==="courier" && <CourierModule/>}
      {active==="cost" && <CostModule/>}
      {active==="ai" && <AiCourierModule/>}
      {active==="warehouse" && <WarehouseModule/>}
      {active==="tracking" && <TrackingModule/>}
      {active==="esg" && <EsgModule/>}
      {active==="carbon" && <CarbonSimModule/>}
      {active==="esgai" && <AiEsgModule/>}
      {active==="analytics" && <AnalyticsModule/>}
      {active==="about" && <AboutModule/>}
    </AppShell>
  );
}