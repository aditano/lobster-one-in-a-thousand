import { TIERS, type Result } from "../data/prompts";
import type { ThemeKind } from "../theme";
import { Lobster, oceanStops } from "./Lobster";

export function DiveChart({
  results,
  kind,
}: {
  results: Result[];
  kind: ThemeKind;
}) {
  const x0 = 56;
  const x1 = 620;
  const yTop = 24;
  const yBot = 236;
  const stepX = (x1 - x0) / 7;
  const yFor = (d: number): number =>
    yTop + (Math.min(d, 7000) / 7000) * (yBot - yTop);
  const pts: { x: number; y: number; tier: number }[] = [
    { x: x0, y: yTop, tier: -2 },
  ];
  let cum = 0;
  results.forEach((r: Result, i: number) => {
    cum += r.pts * 10;
    pts.push({ x: x0 + stepX * (i + 1), y: yFor(cum), tier: r.tier });
  });
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    d += ` L ${pts[i].x} ${pts[i - 1].y} L ${pts[i].x} ${pts[i].y}`;
  }
  const stops = oceanStops(kind);
  const sand = kind === "dark" ? "#9C7F4C" : "#DDBB7C";
  const last = pts[pts.length - 1];
  return (
    <svg
      viewBox="0 0 640 280"
      width="100%"
      style={{ display: "block" }}
      role="img"
      aria-label="Dive depth chart"
    >
      <defs>
        <linearGradient id="lobChart" x1="0" y1="0" x2="0" y2="1">
          {stops.map((c: string, i: number) => (
            <stop
              key={i}
              offset={`${(i / (stops.length - 1)) * 100}%`}
              stopColor={c}
            />
          ))}
        </linearGradient>
      </defs>
      <rect x={44} y={10} width={590} height={240} rx={14} fill="url(#lobChart)" />
      <path
        d="M 44 238 Q 150 226 260 236 T 480 232 T 634 236 L 634 262 Q 634 270 626 270 L 54 270 Q 44 270 44 262 Z"
        fill={sand}
      />
      {[0, 1000, 2000, 3000, 4000, 5000, 6000, 7000].map((m: number) => (
        <g key={m}>
          <line
            x1={48}
            y1={yFor(m)}
            x2={630}
            y2={yFor(m)}
            stroke="#FFFFFF"
            strokeOpacity={0.12}
          />
          <text
            x={38}
            y={yFor(m) + 3.5}
            fontSize={10}
            textAnchor="end"
            fill="currentColor"
            fillOpacity={0.6}
          >
            {m === 0 ? "0" : `${m / 1000}k`}
          </text>
        </g>
      ))}
      <path
        d={d}
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity={0.85}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      {pts.slice(1).map((p: { x: number; y: number; tier: number }, i: number) => (
        <g key={i}>
          <circle
            cx={p.x}
            cy={p.y}
            r={7}
            fill={p.tier >= 0 ? TIERS[p.tier].color : "#8A8F98"}
            stroke="#FFFFFF"
            strokeWidth={2}
          />
          <text x={p.x} y={262} fontSize={10} textAnchor="middle" fill="#3B2E14">
            {`P${i + 1}`}
          </text>
        </g>
      ))}
      <g
        transform={`translate(${Math.min(last.x, 600)}, ${Math.max(last.y - 26, 40)})`}
      >
        <Lobster scale={0.7} />
      </g>
    </svg>
  );
}
