import { motion } from "framer-motion";

// Simplified, stylized India outline (decorative)
const INDIA_PATH =
  "M31 9 L36 6 L42 9 L47 7 L52 11 L50 16 L55 18 L60 14 L64 18 L69 16 L73 22 L70 28 L76 30 L72 36 L78 40 L73 46 L67 44 L63 49 L68 54 L62 58 L57 55 L54 61 L49 66 L46 74 L43 82 L40 78 L39 70 L35 62 L31 54 L28 46 L31 38 L27 31 L29 23 Z";

export type MapNode = {
  city: string;
  x: number;
  y: number;
  hub?: boolean;
  value?: number; // 0-100 for sizing
  color?: string;
  delayed?: boolean;
};

export type MapRoute = { from: string; to: string; color?: string; delayed?: boolean };

export default function IndiaMap({
  nodes,
  routes = [],
  selected,
  onSelect,
  showLabels = true,
}: {
  nodes: MapNode[];
  routes?: MapRoute[];
  selected?: string;
  onSelect?: (city: string) => void;
  showLabels?: boolean;
}) {
  const find = (city: string) => nodes.find((n) => n.city === city);
  return (
    <div className="relative w-full">
      <svg viewBox="0 0 100 90" className="w-full" style={{ aspectRatio: "100 / 90" }}>
        {/* outline */}
        <path d={INDIA_PATH} fill="#f1f5f9" stroke="#e2e8f0" strokeWidth={0.6} strokeLinejoin="round" />

        {/* routes */}
        {routes.map((r, i) => {
          const a = find(r.from);
          const b = find(r.to);
          if (!a || !b) return null;
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2 - 4;
          return (
            <g key={i}>
              <motion.path
                d={`M${a.x} ${a.y} Q${mx} ${my} ${b.x} ${b.y}`}
                fill="none"
                stroke={r.delayed ? "#ef4444" : r.color || "#f97316"}
                strokeWidth={r.delayed ? 0.9 : 0.6}
                strokeOpacity={0.7}
                strokeDasharray={r.delayed ? "1.5 1.5" : "0"}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: i * 0.15 }}
              />
            </g>
          );
        })}

        {/* nodes */}
        {nodes.map((n) => {
          const r = n.hub ? 2.4 : 1.6;
          const isSel = selected === n.city;
          return (
            <g key={n.city} className="cursor-pointer" onClick={() => onSelect?.(n.city)}>
              {(n.delayed || isSel) && (
                <circle cx={n.x} cy={n.y} r={r + 2.5} fill="none" stroke={n.delayed ? "#ef4444" : "#f97316"} strokeWidth={0.5} opacity={0.5}>
                  <animate attributeName="r" values={`${r + 1};${r + 4};${r + 1}`} dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={n.x} cy={n.y} r={r} fill={n.color || (n.hub ? "#f97316" : "#94a3b8")} stroke="white" strokeWidth={0.8} />
              {showLabels && (
                <text x={n.x + r + 0.8} y={n.y + 0.8} fontSize={2.1} fontWeight={n.hub ? 700 : 500} fill={isSel ? "#f97316" : "#475569"}>
                  {n.city}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
