export function Lobster({ scale = 1 }: { scale?: number }) {
  const red = "#D7402B";
  const dark = "#8E2414";
  return (
    <g transform={`scale(${scale})`}>
      <path d="M -3 -17 Q -12 -34 -24 -42" stroke={red} strokeWidth={1.6} fill="none" />
      <path d="M 3 -17 Q 12 -34 24 -42" stroke={red} strokeWidth={1.6} fill="none" />
      <line x1={-5} y1={-8} x2={-12} y2={-12} stroke={dark} strokeWidth={2.2} />
      <line x1={5} y1={-8} x2={12} y2={-12} stroke={dark} strokeWidth={2.2} />
      <ellipse
        cx={-15}
        cy={-19}
        rx={5.5}
        ry={8.5}
        fill={red}
        stroke={dark}
        strokeWidth={1}
        transform="rotate(-25 -15 -19)"
      />
      <ellipse
        cx={15}
        cy={-19}
        rx={5.5}
        ry={8.5}
        fill={red}
        stroke={dark}
        strokeWidth={1}
        transform="rotate(25 15 -19)"
      />
      {[-2, 2, 6].map((y: number) => (
        <g key={y}>
          <line x1={-5} y1={y} x2={-12} y2={y + 4} stroke={dark} strokeWidth={1.2} />
          <line x1={5} y1={y} x2={12} y2={y + 4} stroke={dark} strokeWidth={1.2} />
        </g>
      ))}
      <ellipse cx={0} cy={-6} rx={7} ry={11} fill={red} stroke={dark} strokeWidth={1} />
      <ellipse cx={0} cy={7} rx={6} ry={3.6} fill={red} stroke={dark} strokeWidth={1} />
      <ellipse cx={0} cy={12.5} rx={5.2} ry={3.2} fill={red} stroke={dark} strokeWidth={1} />
      <ellipse cx={0} cy={17.5} rx={4.4} ry={2.9} fill={red} stroke={dark} strokeWidth={1} />
      <path
        d="M -8 25 L 0 21 L 8 25 L 4 29 L 0 26 L -4 29 Z"
        fill={red}
        stroke={dark}
        strokeWidth={1}
      />
      <circle cx={-3} cy={-15} r={1.5} fill="#111" />
      <circle cx={3} cy={-15} r={1.5} fill="#111" />
    </g>
  );
}

export function oceanStops(kind: "light" | "dark"): string[] {
  return kind === "dark"
    ? ["#2C7FB0", "#16507E", "#0B2D4F", "#061A30", "#030C18"]
    : ["#8FDCF5", "#3F9FD3", "#1C5F98", "#0E3463", "#071A36"];
}
