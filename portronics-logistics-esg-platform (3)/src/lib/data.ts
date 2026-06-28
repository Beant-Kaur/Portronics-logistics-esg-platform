// ============================================================
// PLEIP — Central Data Layer
// All figures are illustrative enterprise-sample data.
// ============================================================

export const BRAND = {
  name: "Portronics",
  platform: "PLEIP",
  full: "Portronics Logistics & ESG Intelligence Platform",
  accent: "#f97316",
};

export const fmtINR = (n: number, digits = 0) =>
  "₹" +
  n.toLocaleString("en-IN", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  });

export const fmtNum = (n: number, digits = 0) =>
  n.toLocaleString("en-IN", { maximumFractionDigits: digits });

export const fmtCompact = (n: number) =>
  new Intl.NumberFormat("en-IN", { notation: "compact", maximumFractionDigits: 1 }).format(n);

// ------------------------------------------------------------
// Couriers — multi-dimensional performance intelligence
// ------------------------------------------------------------
export type Courier = {
  id: string;
  name: string;
  short: string;
  color: string;
  costPerKg: number; // ₹ per kg
  avgDeliveryHrs: number;
  slaCompliance: number; // %
  damageRate: number; // %
  rto: number; // return-to-origin %
  csat: number; // /5
  volume: number; // monthly shipments
  delayPct: number; // %
  co2PerPkg: number; // kg CO2 per package
  aiRank: number;
};

export const couriers: Courier[] = [
  { id: "bluedart", name: "BlueDart", short: "BD", color: "#2563eb", costPerKg: 38, avgDeliveryHrs: 34, slaCompliance: 96.2, damageRate: 0.42, rto: 2.1, csat: 4.6, volume: 184000, delayPct: 3.8, co2PerPkg: 0.81, aiRank: 2 },
  { id: "delhivery", name: "Delhivery", short: "DL", color: "#f59e0b", costPerKg: 31, avgDeliveryHrs: 41, slaCompliance: 93.4, damageRate: 0.61, rto: 3.4, csat: 4.3, volume: 246000, delayPct: 6.5, co2PerPkg: 0.88, aiRank: 1 },
  { id: "dtdc", name: "DTDC", short: "DT", color: "#dc2626", costPerKg: 29, avgDeliveryHrs: 47, slaCompliance: 89.7, damageRate: 0.95, rto: 4.8, csat: 4.0, volume: 132000, delayPct: 9.2, co2PerPkg: 0.93, aiRank: 5 },
  { id: "fedex", name: "FedEx", short: "FX", color: "#7c3aed", costPerKg: 52, avgDeliveryHrs: 28, slaCompliance: 97.9, damageRate: 0.28, rto: 1.4, csat: 4.8, volume: 76000, delayPct: 2.1, co2PerPkg: 0.76, aiRank: 3 },
  { id: "ecom", name: "Ecom Express", short: "EC", color: "#0891b2", costPerKg: 27, avgDeliveryHrs: 52, slaCompliance: 88.1, damageRate: 1.12, rto: 5.6, csat: 3.8, volume: 158000, delayPct: 11.4, co2PerPkg: 0.99, aiRank: 6 },
  { id: "xpressbees", name: "Xpressbees", short: "XB", color: "#16a34a", costPerKg: 30, avgDeliveryHrs: 44, slaCompliance: 91.8, damageRate: 0.74, rto: 3.9, csat: 4.2, volume: 121000, delayPct: 7.3, co2PerPkg: 0.90, aiRank: 4 },
  { id: "shadowfax", name: "Shadowfax", short: "SF", color: "#9333ea", costPerKg: 24, avgDeliveryHrs: 19, slaCompliance: 92.3, damageRate: 1.35, rto: 6.2, csat: 4.1, volume: 98000, delayPct: 5.9, co2PerPkg: 0.62, aiRank: 7 },
];

// ------------------------------------------------------------
// Warehouses
// ------------------------------------------------------------
export type Warehouse = {
  id: string;
  city: string;
  code: string;
  region: string;
  utilization: number; // %
  ordersPerHr: number;
  processingHrs: number;
  loadingEff: number; // %
  idleInventory: number; // ₹ lakhs stuck
  dispatch: number; // % on-time dispatch
  co2Month: number; // tonnes
  zones: number;
  // map position (approx India grid 0-100)
  x: number;
  y: number;
};

export const warehouses: Warehouse[] = [
  { id: "del", city: "Delhi NCR", code: "DEL-01", region: "North", utilization: 88, ordersPerHr: 1240, processingHrs: 3.4, loadingEff: 91, idleInventory: 420, dispatch: 94.1, co2Month: 184, zones: 12, x: 36, y: 22 },
  { id: "mum", city: "Mumbai", code: "MUM-02", region: "West", utilization: 94, ordersPerHr: 1580, processingHrs: 4.1, loadingEff: 88, idleInventory: 610, dispatch: 91.7, co2Month: 212, zones: 14, x: 24, y: 52 },
  { id: "blr", city: "Bengaluru", code: "BLR-03", region: "South", utilization: 79, ordersPerHr: 1320, processingHrs: 2.9, loadingEff: 93, idleInventory: 280, dispatch: 96.3, co2Month: 156, zones: 11, x: 38, y: 74 },
  { id: "che", city: "Chennai", code: "CHE-04", region: "South", utilization: 72, ordersPerHr: 980, processingHrs: 3.1, loadingEff: 90, idleInventory: 190, dispatch: 93.8, co2Month: 142, zones: 9, x: 50, y: 76 },
  { id: "kol", city: "Kolkata", code: "KOL-05", region: "East", utilization: 81, ordersPerHr: 1080, processingHrs: 3.6, loadingEff: 86, idleInventory: 340, dispatch: 89.4, co2Month: 168, zones: 10, x: 66, y: 40 },
  { id: "hyd", city: "Hyderabad", code: "HYD-06", region: "South", utilization: 68, ordersPerHr: 870, processingHrs: 2.7, loadingEff: 92, idleInventory: 150, dispatch: 95.0, co2Month: 118, zones: 8, x: 44, y: 62 },
  { id: "pun", city: "Pune", code: "PUN-07", region: "West", utilization: 85, ordersPerHr: 1140, processingHrs: 3.2, loadingEff: 89, idleInventory: 260, dispatch: 92.5, co2Month: 134, zones: 10, x: 30, y: 58 },
  { id: "ahd", city: "Ahmedabad", code: "AHD-08", region: "West", utilization: 64, ordersPerHr: 760, processingHrs: 2.8, loadingEff: 91, idleInventory: 120, dispatch: 90.9, co2Month: 96, zones: 7, x: 22, y: 38 },
];

// ------------------------------------------------------------
// Executive KPIs
// ------------------------------------------------------------
export const executiveKPIs = {
  shipments: { value: 1115000, delta: 8.4, spark: [62, 64, 63, 68, 71, 70, 76, 78, 82, 86] },
  monthlyCost: { value: 84200000, delta: -4.2, spark: [90, 88, 86, 88, 84, 82, 80, 81, 84, 84] },
  costPerShipment: { value: 75.5, delta: -6.1, spark: [88, 86, 85, 84, 82, 80, 79, 78, 77, 75.5] },
  onTime: { value: 93.6, delta: 2.3, spark: [89, 90, 90, 91, 91, 92, 92, 93, 93, 93.6] },
  savings: { value: 12800000, delta: 14.7, spark: [40, 48, 52, 60, 66, 70, 78, 90, 102, 112] },
  carbon: { value: 1240, delta: -7.8, spark: [98, 96, 95, 93, 91, 90, 88, 87, 86, 84] },
  esgScore: { value: 78.4, delta: 5.1, spark: [70, 71, 72, 73, 74, 75, 76, 77, 78, 78.4] },
  warehouses: { value: 8, delta: 0, spark: [6, 6, 7, 7, 7, 8, 8, 8, 8, 8] },
  couriers: { value: 7, delta: 0, spark: [5, 5, 6, 6, 7, 7, 7, 7, 7, 7] },
  riskAlerts: { value: 12, delta: -18, spark: [22, 20, 19, 18, 16, 15, 14, 13, 13, 12] },
  healthIndex: { value: 87.2, delta: 3.4, spark: [80, 81, 82, 82, 84, 84, 85, 86, 86, 87.2] },
};

// 12-month trend
export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const costTrend = months.map((m, i) => ({
  month: m,
  cost: Math.round(78 + Math.sin(i / 2) * 6 + i * 0.9),
  budget: 86,
  forecast: i > 8 ? Math.round(80 + (i - 8) * 1.4 + Math.sin(i) * 2) : null,
}));

export const onTimeTrend = months.map((m, i) => ({
  month: m,
  onTime: +(88 + i * 0.48 + Math.sin(i) * 1.1).toFixed(1),
  target: 95,
}));

export const emissionsTrend = months.map((m, i) => ({
  month: m,
  emissions: +(138 - i * 1.5 + Math.sin(i / 1.5) * 4).toFixed(0),
  intensity: +(0.62 - i * 0.012).toFixed(2),
}));

// ------------------------------------------------------------
// Cost optimization
// ------------------------------------------------------------
export const costByCourier = couriers.map((c) => ({
  name: c.name,
  cost: Math.round((c.costPerKg * c.volume) / 100000) / 10, // ₹ crore
  color: c.color,
}));

export const costByRegion = [
  { name: "North", cost: 18.2 },
  { name: "West", cost: 26.8 },
  { name: "South", cost: 21.4 },
  { name: "East", cost: 11.6 },
  { name: "Central", cost: 6.4 },
];

export const costByMode = [
  { name: "Surface", cost: 41.2, pct: 49 },
  { name: "Air", cost: 28.6, pct: 34 },
  { name: "Rail", cost: 9.1, pct: 11 },
  { name: "Express Road", cost: 5.1, pct: 6 },
];

export const costByWeight = [
  { band: "0-1 kg", cost: 9.4 },
  { band: "1-5 kg", cost: 22.1 },
  { band: "5-10 kg", cost: 19.8 },
  { band: "10-25 kg", cost: 17.2 },
  { band: "25+ kg", cost: 15.7 },
];

export const optimizationOpportunities = [
  { id: 1, title: "Shift 22% volume from DTDC → Delhivery (North zone)", saving: 3.84, co2: 142, effort: "Low", region: "North" },
  { id: 2, title: "Consolidate Mumbai–Pune express lanes", saving: 2.61, co2: 98, effort: "Medium", region: "West" },
  { id: 3, title: "Re-allocate heavy parcels to rail (Delhi–Kolkata)", saving: 4.12, co2: 318, effort: "Medium", region: "East" },
  { id: 4, title: "Cap Shadowfax for fragile categories", saving: 1.95, co2: 0, effort: "Low", region: "All" },
  { id: 5, title: "Negotiate volume rebate with BlueDart (T3 cities)", saving: 2.30, co2: 0, effort: "Low", region: "All" },
];

// ------------------------------------------------------------
// ESG
// ------------------------------------------------------------
export const co2ByCourier = couriers
  .map((c) => ({ name: c.name, co2: Math.round(c.co2PerPkg * c.volume) / 1000, color: c.color }))
  .sort((a, b) => b.co2 - a.co2);

export const co2ByWarehouse = warehouses
  .map((w) => ({ name: w.city, co2: w.co2Month, color: "#f97316" }))
  .sort((a, b) => b.co2 - a.co2);

export const esgBreakdown = [
  { name: "Environmental", score: 81, color: "#10b981" },
  { name: "Social", score: 76, color: "#3b82f6" },
  { name: "Governance", score: 84, color: "#f97316" },
];

export const sustainability = {
  recyclablePackaging: 68,
  paperlessAdoption: 89,
  routeOptimization: 74,
  shipmentConsolidation: 61,
  evFleet: 23,
  greenWarehouses: 38,
};

export const esgTrend = months.map((m, i) => ({
  month: m,
  score: +(70 + i * 0.72 + Math.sin(i) * 0.8).toFixed(1),
  emissions: +(138 - i * 1.5).toFixed(0),
}));

// ------------------------------------------------------------
// AI ESG Recommendations
// ------------------------------------------------------------
export type EsgRec = {
  id: string;
  title: string;
  desc: string;
  category: "Routing" | "Consolidation" | "Mode Shift" | "Packaging" | "Allocation";
  savings: number; // ₹ lakh/yr
  co2: number; // tonnes/yr
  complexity: "Low" | "Medium" | "High";
  priority: "Critical" | "High" | "Medium";
  business: number; // 0-100 twin score
  esg: number; // 0-100 twin score
};

export const esgRecommendations: EsgRec[] = [
  { id: "r1", title: "Eliminate empty backhaul miles (Delhi↔Jaipur corridor)", desc: "AI route matching pairs 38% of empty return trips with outbound loads, cutting fuel burn without adding transit time.", category: "Routing", savings: 214, co2: 486, complexity: "Medium", priority: "Critical", business: 88, esg: 92 },
  { id: "r2", title: "Consolidate last-mile deliveries in Bengaluru zones", desc: "Merge sub-truckload shipments into full truckloads across 3 pin-code clusters during peak window.", category: "Consolidation", savings: 176, co2: 312, complexity: "Low", priority: "High", business: 81, esg: 86 },
  { id: "r3", title: "Shift Delhi–Kolkata heavy freight to rail", desc: "Move parcels >10kg on dedicated rail container service; surface fleet handles first/last mile only.", category: "Mode Shift", savings: 248, co2: 740, complexity: "High", priority: "Critical", business: 90, esg: 95 },
  { id: "r4", title: "Adopt right-sized recyclable cartons", desc: "Replace 6 standard box sizes with algorithmic size selection to cut void-fill and corrugate use by 31%.", category: "Packaging", savings: 132, co2: 198, complexity: "Low", priority: "High", business: 74, esg: 88 },
  { id: "r5", title: "Re-allocate inventory from Mumbai (94%) to Pune (85%)", desc: "Balance utilization to reduce congestion-driven idling and overtime at the over-loaded Mumbai hub.", category: "Allocation", savings: 98, co2: 76, complexity: "Medium", priority: "Medium", business: 69, esg: 71 },
  { id: "r6", title: "Deploy EV last-mile fleet in 4 metro cores", desc: "Electrify dense intra-city routes where daily distance < 90 km; phased charging infrastructure.", category: "Mode Shift", savings: 156, co2: 528, complexity: "High", priority: "High", business: 72, esg: 90 },
];

// ------------------------------------------------------------
// Shipments / tracking
// ------------------------------------------------------------
export type Shipment = {
  id: string;
  order: string;
  courier: string;
  origin: string;
  dest: string;
  status: "In Transit" | "Out for Delivery" | "Delivered" | "Delayed" | "Processing";
  eta: string;
  progress: number;
  zone: string;
  co2: number;
};

export const shipments: Shipment[] = [
  { id: "1", order: "ORD-48213", courier: "BlueDart", origin: "Delhi NCR", dest: "Jaipur (302001)", status: "Out for Delivery", eta: "Today, 5:40 PM", progress: 86, zone: "North", co2: 0.74 },
  { id: "2", order: "ORD-48190", courier: "Delhivery", origin: "Mumbai", dest: "Pune (411001)", status: "In Transit", eta: "Tomorrow, 11:00 AM", progress: 54, zone: "West", co2: 0.31 },
  { id: "3", order: "ORD-48177", courier: "FedEx", origin: "Bengaluru", dest: "Kochi (682001)", status: "Delayed", eta: "2 days late", progress: 62, zone: "South", co2: 0.92 },
  { id: "4", order: "ORD-48155", courier: "Xpressbees", origin: "Chennai", dest: "Coimbatore (641001)", status: "Delivered", eta: "Delivered 9:12 AM", progress: 100, zone: "South", co2: 0.46 },
  { id: "5", order: "ORD-48122", courier: "DTDC", origin: "Kolkata", dest: "Bhubaneswar (751001)", status: "In Transit", eta: "Tomorrow, 4:20 PM", progress: 41, zone: "East", co2: 0.83 },
  { id: "6", order: "ORD-48098", courier: "Ecom Express", origin: "Hyderabad", dest: "Vizag (530001)", status: "Processing", eta: "Pickup scheduled", progress: 14, zone: "South", co2: 0.0 },
  { id: "7", order: "ORD-48077", courier: "BlueDart", origin: "Ahmedabad", dest: "Surat (395001)", status: "Out for Delivery", eta: "Today, 6:10 PM", progress: 92, zone: "West", co2: 0.22 },
  { id: "8", order: "ORD-48051", courier: "Delhivery", origin: "Delhi NCR", dest: "Lucknow (226001)", status: "Delayed", eta: "1 day late", progress: 58, zone: "North", co2: 0.71 },
];

export const indiaNodes = [
  { city: "Delhi NCR", x: 36, y: 22, hub: true },
  { city: "Mumbai", x: 24, y: 52, hub: true },
  { city: "Bengaluru", x: 38, y: 74, hub: true },
  { city: "Chennai", x: 50, y: 76, hub: true },
  { city: "Kolkata", x: 66, y: 40, hub: true },
  { city: "Hyderabad", x: 44, y: 62, hub: true },
  { city: "Pune", x: 30, y: 58, hub: false },
  { city: "Ahmedabad", x: 22, y: 38, hub: false },
  { city: "Jaipur", x: 33, y: 28, hub: false },
  { city: "Lucknow", x: 47, y: 26, hub: false },
  { city: "Kochi", x: 41, y: 86, hub: false },
  { city: "Vizag", x: 56, y: 58, hub: false },
  { city: "Bhubaneswar", x: 60, y: 48, hub: false },
  { city: "Surat", x: 25, y: 44, hub: false },
];

export const activeRoutes = [
  { from: "Delhi NCR", to: "Jaipur", co2: 0.74, delayed: false },
  { from: "Mumbai", to: "Pune", co2: 0.31, delayed: false },
  { from: "Bengaluru", to: "Kochi", co2: 0.92, delayed: true },
  { from: "Chennai", to: "Vizag", co2: 0.69, delayed: false },
  { from: "Kolkata", to: "Bhubaneswar", co2: 0.83, delayed: false },
  { from: "Delhi NCR", to: "Lucknow", co2: 0.71, delayed: true },
];

// ------------------------------------------------------------
// Business Analytics Lab
// ------------------------------------------------------------
// Pareto — shipment volume by lane
export const paretoData = [
  { lane: "MUM-PUN", value: 18.4 },
  { lane: "DEL-JAI", value: 14.2 },
  { lane: "BLR-CHE", value: 11.8 },
  { lane: "DEL-LKO", value: 9.1 },
  { lane: "MUM-AHD", value: 7.6 },
  { lane: "BLR-HYD", value: 6.2 },
  { lane: "CHE-COK", value: 4.9 },
  { lane: "KOL-BHU", value: 3.7 },
  { lane: "HYD-VZG", value: 2.6 },
  { lane: "Others", value: 6.1 },
].map((d, i, arr) => {
  const cum = arr.slice(0, i + 1).reduce((s, x) => s + x.value, 0);
  const total = arr.reduce((s, x) => s + x.value, 0);
  return { ...d, cumPct: +((cum / total) * 100).toFixed(1) };
});

// ABC analysis
export const abcData = [
  { class: "A", items: 12, value: 68, color: "#f97316" },
  { class: "B", items: 28, value: 24, color: "#3b82f6" },
  { class: "C", items: 60, value: 8, color: "#94a3b8" },
];

// Cost variance
export const varianceData = months.map((m, i) => ({
  month: m,
  actual: +(78 + Math.sin(i) * 5 + i * 0.7).toFixed(1),
  planned: 86,
  variance: +((78 + Math.sin(i) * 5 + i * 0.7) - 86).toFixed(1),
}));

// Moving average forecast
export const forecastData = (() => {
  const series = months.map((m, i) => ({
    month: m,
    actual: i < 9 ? +(72 + i * 1.1 + Math.sin(i) * 2).toFixed(1) : null,
    ma: +(72 + i * 1.1).toFixed(1),
  }));
  const future = ["Jan+", "Feb+"].map((m, i) => ({
    month: m,
    actual: null,
    ma: +(72 + 9 * 1.1 + (i + 1) * 1.1).toFixed(1),
    forecast: +(72 + 9 * 1.1 + (i + 1) * 1.1 + 1.4).toFixed(1),
  }));
  return [...series, ...future];
})();

// Route efficiency
export const routeEfficiency = couriers.map((c) => ({
  name: c.short,
  efficiency: +(100 - c.delayPct * 3 - (c.avgDeliveryHrs - 19) * 0.4).toFixed(1),
  fill: c.color,
}));

// SLA performance matrix
export const slaMatrix = warehouses.map((w) => ({
  name: w.code,
  sla: w.dispatch,
  util: w.utilization,
}));

// Risk heatmap (warehouse x risk-type), value 0-100 severity
export const riskHeatmap = {
  rows: ["Mumbai", "Delhi NCR", "Kolkata", "Bengaluru", "Chennai", "Hyderabad"],
  cols: ["Cost", "Delay", "Damage", "Capacity", "ESG"],
  values: [
    [72, 58, 41, 88, 49],
    [55, 64, 38, 71, 44],
    [61, 79, 52, 66, 58],
    [42, 48, 35, 53, 31],
    [49, 55, 44, 47, 38],
    [38, 41, 33, 39, 29],
  ],
};

// KPI decomposition — cost per shipment tree
export const kpiDecomposition = [
  { stage: "Base Rate", value: 41.2, color: "#cbd5e1" },
  { stage: "Fuel Surcharge", value: 9.8, color: "#fdba74" },
  { stage: "Handling", value: 7.4, color: "#fcd34d" },
  { stage: "RTO Penalty", value: 6.1, color: "#fca5a5" },
  { stage: "Damage Claims", value: 4.3, color: "#f87171" },
  { stage: "Optimization Saving", value: -6.3, color: "#6ee7b7" },
];

// ------------------------------------------------------------
// Twin Optimization helper
// ------------------------------------------------------------
export type Twin = { business: number; esg: number };

export const twinLabel = (t: Twin) => {
  const avg = (t.business + t.esg) / 2;
  if (avg >= 85) return "Exceptional";
  if (avg >= 70) return "Strong";
  if (avg >= 55) return "Moderate";
  return "Limited";
};

export const riskAlerts = [
  { id: 1, level: "Critical", title: "Bengaluru → Kochi lane breaching SLA", detail: "FedEx ETA +2 days · 14 shipments affected", time: "8 min ago" },
  { id: 2, level: "High", title: "Mumbai warehouse at 94% capacity", detail: "Risk of dispatch delay during peak (5–8 PM)", time: "26 min ago" },
  { id: 3, level: "Medium", title: "DTDC damage rate trending up (+0.3%)", detail: "Suggested cap on fragile electronics", time: "1 hr ago" },
  { id: 4, level: "Medium", title: "Carbon intensity spike — East region", detail: "Consolidation opportunity identified (+18%)", time: "2 hr ago" },
];

export const cities = ["All Cities", "Delhi NCR", "Mumbai", "Bengaluru", "Chennai", "Kolkata", "Hyderabad", "Pune", "Ahmedabad"];
export const productCategories = ["All Categories", "Electronics", "Apparel", "Furniture", "FMCG", "Accessories", "Fragile"];
export const deliveryZones = ["All Zones", "Metro", "Tier-2", "Tier-3", "Rural"];
