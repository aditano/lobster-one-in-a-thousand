import { useEffect, useMemo, useState } from "react";

type DeepSeaBackgroundProps = {
  /** Dive depth in metres; subtly deepens the abyss as you sink. */
  depth?: number;
};

/**
 * Fixed, non-interactive deep-sea atmosphere inspired by Krillion:
 * abyssal gradient, soft surface caustics, sonar grid, marine snow,
 * and distant silhouettes. Animations respect prefers-reduced-motion.
 */
export function DeepSeaBackground({ depth = 0 }: DeepSeaBackgroundProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const deepen = Math.min(depth, 7000) / 7000;
  const style = {
    ["--sea-deepen" as string]: String(deepen),
  };

  const snow = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        size: 1 + (i % 3),
        delay: `${(i * 0.47) % 12}s`,
        duration: `${14 + (i % 9)}s`,
        opacity: 0.15 + (i % 5) * 0.06,
      })),
    [],
  );

  const bubbles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        left: `${8 + ((i * 19) % 84)}%`,
        size: 3 + (i % 4) * 2,
        delay: `${(i * 1.3) % 10}s`,
        duration: `${18 + (i % 7)}s`,
      })),
    [],
  );

  return (
    <div
      className="deep-sea-bg"
      style={style}
      aria-hidden="true"
      data-reduced-motion={reducedMotion ? "true" : "false"}
    >
      <div className="deep-sea-bg__gradient" />
      <div className="deep-sea-bg__rays" />
      <div className="deep-sea-bg__caustics" />
      <div className="deep-sea-bg__grid" />
      <div className="deep-sea-bg__depth-ticks">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
          <span key={k} className="deep-sea-bg__tick" style={{ top: `${k * 12.5}%` }}>
            <i />
            {k === 0 ? "0m" : `${k}k`}
          </span>
        ))}
      </div>
      <svg
        className="deep-sea-bg__life"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <g fill="#4de3ff" fillOpacity="0.06">
          <ellipse cx="180" cy="520" rx="42" ry="14" />
          <ellipse cx="980" cy="610" rx="55" ry="16" />
          <path d="M 620 380 C 660 360 700 360 730 385 C 700 400 660 400 620 380 Z" />
          <path d="M 340 680 C 370 655 410 655 440 680 C 410 695 370 695 340 680 Z" />
        </g>
        <g stroke="#4de3ff" strokeOpacity="0.08" fill="none" strokeWidth="1.5">
          <path d="M 90 300 Q 130 280 170 300 Q 130 320 90 300" />
          <path d="M 1050 420 Q 1090 400 1130 420 Q 1090 440 1050 420" />
        </g>
      </svg>
      <div className="deep-sea-bg__snow">
        {snow.map((p) => (
          <span
            key={p.id}
            className="deep-sea-bg__flake"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              opacity: p.opacity,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>
      <div className="deep-sea-bg__bubbles">
        {bubbles.map((b) => (
          <span
            key={b.id}
            className="deep-sea-bg__bubble"
            style={{
              left: b.left,
              width: b.size,
              height: b.size,
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          />
        ))}
      </div>
      <div className="deep-sea-bg__vignette" />
    </div>
  );
}
