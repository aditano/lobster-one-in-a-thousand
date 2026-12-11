import { fmtM } from "../game/scoring";
import type { ThemeKind } from "../theme";
import { Lobster, oceanStops } from "./Lobster";

export function DepthMeter({ depth, kind }: { depth: number; kind: ThemeKind }) {
  const top = 14;
  const span = 380;
  const y = top + (Math.min(depth, 7000) / 7000) * span;
  const stops = oceanStops(kind);
  const sand = kind === "dark" ? "#9C7F4C" : "#DDBB7C";
  return (
    <svg
      viewBox="0 0 130 440"
      width="100%"
      style={{ maxWidth: 130, display: "block" }}
      role="img"
      aria-label={`Depth meter at ${fmtM(depth)}`}
    >
      <defs>
        <linearGradient id="lobOcean" x1="0" y1="0" x2="0" y2="1">
          {stops.map((c: string, i: number) => (
            <stop
              key={i}
              offset={`${(i / (stops.length - 1)) * 100}%`}
              stopColor={c}
            />
          ))}
        </linearGradient>
      </defs>
      <rect x={4} y={4} width={122} height={410} rx={14} fill="url(#lobOcean)" />
      <path
        d={`M 4 402 Q 30 392 60 400 T 126 398 L 126 420 Q 126 432 114 432 L 16 432 Q 4 432 4 420 Z`}
        fill={sand}
      />
      {[0, 1000, 2000, 3000, 4000, 5000, 6000, 7000].map((m: number) => {
        const yy = top + (m / 7000) * span;
        return (
          <g key={m}>
            <line
              x1={8}
              y1={yy}
              x2={18}
              y2={yy}
              stroke="#FFFFFF"
              strokeOpacity={0.55}
              strokeWidth={1}
            />
            <text x={21} y={yy + 3.5} fontSize={9} fill="#FFFFFF" fillOpacity={0.8}>
              {m === 0 ? "0m" : `${m / 1000}k`}
            </text>
          </g>
        );
      })}
      {[
        [100, 60, 3],
        [110, 140, 2],
        [96, 230, 2.5],
        [112, 300, 1.8],
        [104, 360, 2.2],
      ].map((b: number[], i: number) => (
        <circle
          key={i}
          cx={b[0]}
          cy={b[1]}
          r={b[2]}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity={0.45}
        />
      ))}
      <g
        style={{
          transform: `translate(78px, ${y}px)`,
          transition: "transform 900ms cubic-bezier(.3,1.3,.5,1)",
        }}
      >
        <Lobster scale={0.85} />
      </g>
    </svg>
  );
}
