import {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
  type KeyboardEvent,
  type ChangeEvent,
  type CSSProperties,
  type ReactNode,
} from "react";
import { DepthMeter } from "./components/DepthMeter";
import { DiveChart } from "./components/DiveChart";
import {
  TIERS,
  buildPrompts,
  type Prompt,
  type Result,
  type Tier,
} from "./data/prompts";
import { matchAnswer, norm } from "./game/matcher";
import {
  fmtM,
  hashStr,
  makeRng,
  shuffle,
  todayInfo,
  zoneFor,
} from "./game/scoring";
import { useTheme } from "./theme";

export default function App() {
  const { theme, toggleKind } = useTheme();
  const prompts = useMemo<Prompt[]>(() => buildPrompts(), []);
  const today = useMemo(() => todayInfo(), []);

  const [screen, setScreen] = useState<"start" | "play" | "recap">("start");
  const [mode, setMode] = useState<"daily" | "random">("daily");
  const [ids, setIds] = useState<number[]>([]);
  const [idx, setIdx] = useState<number>(0);
  const [results, setResults] = useState<Result[]>([]);
  const [phase, setPhase] = useState<"answer" | "reveal">("answer");
  const [input, setInput] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");
  const [misses, setMisses] = useState<string[]>([]);
  const [used, setUsed] = useState<number[]>([]);
  const [showHelp, setShowHelp] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lockedAt = useRef<number>(0);

  const totalAnswers = useMemo<number>(
    () => prompts.reduce((s: number, p: Prompt) => s + p.entries.length, 0),
    [prompts],
  );
  const score = results.reduce((s: number, r: Result) => s + r.pts, 0);
  const depth = score * 10;

  const startDive = useCallback(
    (m: "daily" | "random") => {
      let chosen: number[];
      const all = prompts.map((p: Prompt) => p.id);
      if (m === "daily") {
        chosen = shuffle(all, makeRng(hashStr("lobster-" + today.key))).slice(
          0,
          7,
        );
      } else {
        let pool = all.filter((i: number) => !used.includes(i));
        let base = used;
        if (pool.length < 7) {
          pool = all;
          base = [];
        }
        chosen = shuffle(pool, Math.random).slice(0, 7);
        setUsed([...base, ...chosen]);
      }
      setMode(m);
      setIds(chosen);
      setIdx(0);
      setResults([]);
      setPhase("answer");
      setInput("");
      setFeedback("");
      setMisses([]);
      setCopied(false);
      setShowHelp(false);
      setScreen("play");
    },
    [prompts, today.key, used],
  );

  const cur: Prompt | null =
    screen === "play" && ids.length > 0 ? prompts[ids[idx]] : null;

  const lock = useCallback((r: Result) => {
    setResults((prev: Result[]) => [...prev, r]);
    setPhase("reveal");
    setFeedback("");
    lockedAt.current = Date.now();
  }, []);

  const submit = useCallback(() => {
    if (!cur || phase !== "answer") return;
    const txt = input.trim();
    if (!txt) return;
    const e = matchAnswer(txt, cur.entries);
    if (!e) {
      setFeedback(`"${txt}" is not in the sandbank, try another`);
      setMisses((m: string[]) => (m.includes(txt) ? m : [...m, txt]));
      setInput("");
      return;
    }
    lock({
      promptId: cur.id,
      answer: txt,
      matched: e.display,
      tier: e.tier,
      pts: TIERS[e.tier].pts,
    });
  }, [cur, phase, input, lock]);

  const skip = useCallback(() => {
    if (!cur || phase !== "answer") return;
    lock({
      promptId: cur.id,
      answer: null,
      matched: null,
      tier: -1,
      pts: 0,
    });
  }, [cur, phase, lock]);

  const next = useCallback(() => {
    if (idx + 1 >= ids.length) {
      setScreen("recap");
      return;
    }
    setIdx(idx + 1);
    setPhase("answer");
    setInput("");
    setMisses([]);
    setFeedback("");
  }, [idx, ids.length]);

  useEffect(() => {
    if (screen === "play" && phase === "answer" && inputRef.current) {
      inputRef.current.focus();
    }
  }, [screen, phase, idx]);

  useEffect(() => {
    if (screen !== "play" || phase !== "reveal") return;
    const onKey = (ev: { key: string }) => {
      if (ev.key === "Enter" && Date.now() - lockedAt.current > 300) next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, phase, next]);

  const summaryText = useMemo<string>(() => {
    const icons = results
      .map((r: Result) => (r.tier >= 0 ? TIERS[r.tier].icon : "⬛"))
      .join("");
    const label = mode === "daily" ? `Daily Dive #${today.num}` : "Random Dive";
    return `lobster: one in a thouSAND 🦞 ${label}\n${icons}\nScore ${score}/700 | Depth ${fmtM(depth)} / 7,000m\n${zoneFor(depth)} | No clock, took my time`;
  }, [results, mode, today.num, score, depth]);

  const copyResults = useCallback(async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(summaryText);
      ok = true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = summaryText;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }, [summaryText]);

  const font: CSSProperties = { fontFamily: theme.font.family };
  const panel: CSSProperties = {
    border: `1px solid ${theme.border.default}`,
    borderRadius: 16,
    padding: 20,
    background: theme.bg.base,
  };
  const btn = (primary: boolean, disabled = false): CSSProperties => ({
    ...font,
    cursor: disabled ? "default" : "pointer",
    border: "none",
    borderRadius: 999,
    padding: "10px 18px",
    fontSize: 15,
    fontWeight: theme.weight.medium,
    background: primary ? theme.fill.primary : theme.fill.secondary,
    color: primary ? theme.text.onPrimary : theme.text.primary,
    opacity: disabled ? 0.5 : 1,
  });
  const muted: CSSProperties = {
    color: theme.text.secondary,
    fontSize: 14,
    lineHeight: "20px",
  };
  const chip = (color: string): CSSProperties => ({
    display: "inline-block",
    width: 10,
    height: 10,
    borderRadius: 999,
    background: color,
    marginRight: 8,
    flexShrink: 0,
  });

  const themeToggle = (
    <button
      type="button"
      style={{ ...btn(false), padding: "8px 14px", fontSize: 13 }}
      onClick={toggleKind}
      aria-label="Toggle light and dark mode"
    >
      {theme.kind === "dark" ? "Light mode" : "Dark mode"}
    </button>
  );

  const tierLegend = (): ReactNode => (
    <div style={{ display: "grid", gap: 10 }}>
      {TIERS.map((t: Tier) => (
        <div key={t.name} style={{ display: "flex", alignItems: "flex-start", gap: 4 }}>
          <span style={{ ...chip(t.color), marginTop: 5 }} />
          <div>
            <div style={{ fontWeight: theme.weight.semibold, fontSize: 15 }}>
              {t.name}{" "}
              <span
                style={{
                  color: theme.text.secondary,
                  fontWeight: theme.weight.regular,
                }}
              >
                {t.pts} pts, +{fmtM(t.pts * 10)}
              </span>
            </div>
            <div style={muted}>{t.blurb}</div>
          </div>
        </div>
      ))}
    </div>
  );

  const helpPanel = (): ReactNode => (
    <div style={{ ...panel, background: theme.bg.subtle, marginTop: 16 }}>
      <div
        style={{
          fontSize: 18,
          fontWeight: theme.weight.semibold,
          marginBottom: 8,
        }}
      >
        How to play
      </div>
      <div style={{ ...muted, marginBottom: 12 }}>
        Every dive has 7 prompts. Type an answer and press Enter. Your first accepted answer locks in. If it's not in the sandbank, nothing is lost, just try another. The rarer your answer, the deeper your lobster sinks: 10 meters per point, up to 700 points and the 7,000m sandy trench.
      </div>
      <div
        style={{
          ...muted,
          marginBottom: 12,
          color: theme.text.primary,
        }}
      >
        No clock. Take your time. There is no timer on any prompt, ever.
      </div>
      <div style={{ ...muted, marginBottom: 14 }}>
        Watch out for the Too Clever trap: that "obscure" answer you're proud of? Everyone else thought of it too, so it's only worth 15. Spelling is forgiving (small typos, "the", plurals and punctuation are fine). Stuck? Skip for 0 points.
      </div>
      {tierLegend()}
    </div>
  );

  const samplesByTier = (p: Prompt, max: number): ReactNode => (
    <div style={{ display: "grid", gap: 6 }}>
      {TIERS.slice(0, 5).map((t: Tier, ti: number) => {
        const list = p.entries
          .filter((e) => e.tier === ti)
          .map((e) => e.display);
        if (list.length === 0) return null;
        const shown = list.slice(0, max);
        return (
          <div
            key={t.name}
            style={{ display: "flex", gap: 4, fontSize: 14, lineHeight: "20px" }}
          >
            <span style={{ ...chip(t.color), marginTop: 5 }} />
            <div>
              <span style={{ fontWeight: theme.weight.medium }}>{t.name}: </span>
              <span style={{ color: theme.text.secondary }}>
                {shown.join(", ")}
                {list.length > shown.length
                  ? `, +${list.length - shown.length} more`
                  : ""}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );

  const gemBox = (p: Prompt, hit: boolean): ReactNode => (
    <div
      style={{
        borderLeft: `4px solid ${TIERS[5].color}`,
        padding: "10px 14px",
        background: theme.fill.secondary,
        borderRadius: 10,
      }}
    >
      <div
        style={{
          fontSize: 13,
          color: theme.text.secondary,
          marginBottom: 2,
        }}
      >
        {hit ? "You found the One in a thouSAND!" : "The One in a thouSAND"}
      </div>
      <div
        style={{
          fontWeight: theme.weight.semibold,
          fontSize: 16,
          marginBottom: 4,
        }}
      >
        {p.gem}
      </div>
      <div style={{ fontSize: 14, lineHeight: "21px" }}>{p.fact}</div>
    </div>
  );

  const header = (
    <div style={{ marginBottom: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ flex: 1, minWidth: 220 }}>
          <div
            style={{
              fontSize: 30,
              lineHeight: "36px",
              fontWeight: theme.weight.semibold,
              letterSpacing: "-0.01em",
            }}
          >
            lobster: one in a thouSAND
          </div>
          <div style={{ ...muted, marginTop: 4 }}>
            Name the rarest answer you can and sink your lobster to the 7,000m
            sandy trench. No clock. Take your time.
          </div>
        </div>
        {themeToggle}
      </div>
    </div>
  );

  if (screen === "start") {
    return (
      <div
        style={{
          ...font,
          color: theme.text.primary,
          background: theme.bg.base,
          padding: "24px 16px",
          maxWidth: 820,
          margin: "0 auto",
          minHeight: "100vh",
        }}
      >
        {header}
        <div
          style={{
            display: "flex",
            gap: 20,
            flexWrap: "wrap",
            alignItems: "stretch",
          }}
        >
          <div style={{ width: 130, flexShrink: 0 }}>
            <DepthMeter depth={0} kind={theme.kind} />
          </div>
          <div style={{ ...panel, flex: 1, minWidth: 260 }}>
            <div
              style={{
                fontSize: 20,
                fontWeight: theme.weight.semibold,
                marginBottom: 6,
              }}
            >
              Ready to dive?
            </div>
            <div style={{ ...muted, marginBottom: 14 }}>
              7 prompts per dive. 6 rarity tiers. 700 points max.{" "}
              {prompts.length} prompts and about{" "}
              {Math.round(totalAnswers / 10) * 10} accepted answers in the
              sandbank.
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: theme.weight.semibold,
                marginBottom: 16,
              }}
            >
              No clock. Take your time.
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button style={btn(true)} onClick={() => startDive("daily")}>
                {`Daily Dive #${today.num}`}
              </button>
              <button style={btn(false)} onClick={() => startDive("random")}>
                Random Dive
              </button>
              <button
                style={btn(false)}
                onClick={() => setShowHelp(!showHelp)}
              >
                {showHelp ? "Hide How to Play" : "How to Play"}
              </button>
            </div>
            <div style={{ ...muted, marginTop: 12, fontSize: 13 }}>
              Daily Dive is the same 7 prompts for everyone today. Random Dive serves fresh prompts and won't repeat until you've seen the whole bank.
            </div>
          </div>
        </div>
        {showHelp ? helpPanel() : null}
      </div>
    );
  }

  if (screen === "recap") {
    const zone = zoneFor(depth);
    return (
      <div
        style={{
          ...font,
          color: theme.text.primary,
          background: theme.bg.base,
          padding: "24px 16px",
          maxWidth: 820,
          margin: "0 auto",
          minHeight: "100vh",
        }}
      >
        {header}
        <div style={{ ...panel, marginBottom: 16 }}>
          <div style={{ ...muted, fontSize: 13 }}>
            {mode === "daily"
              ? `Daily Dive #${today.num} recap`
              : "Random Dive recap"}
          </div>
          <div
            style={{
              display: "flex",
              gap: 28,
              flexWrap: "wrap",
              margin: "8px 0 14px",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: theme.weight.semibold,
                  lineHeight: "40px",
                }}
              >
                {score}
                <span style={{ fontSize: 18, color: theme.text.secondary }}>
                  {" "}
                  / 700
                </span>
              </div>
              <div style={muted}>Score</div>
            </div>
            <div>
              <div
                style={{
                  fontSize: 34,
                  fontWeight: theme.weight.semibold,
                  lineHeight: "40px",
                }}
              >
                {fmtM(depth)}
                <span style={{ fontSize: 18, color: theme.text.secondary }}>
                  {" "}
                  / 7,000m
                </span>
              </div>
              <div style={muted}>Depth</div>
            </div>
            <div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: theme.weight.semibold,
                  lineHeight: "40px",
                }}
              >
                {zone}
              </div>
              <div style={muted}>Zone reached</div>
            </div>
          </div>
          <div style={{ color: theme.text.secondary }}>
            <DiveChart results={results} kind={theme.kind} />
          </div>
          <div
            style={{
              fontSize: 22,
              letterSpacing: 2,
              margin: "12px 0 4px",
            }}
          >
            {results.map((r: Result, i: number) => (
              <span
                key={i}
                style={{
                  ...chip(
                    r.tier >= 0 ? TIERS[r.tier].color : theme.dataviz.other,
                  ),
                  width: 18,
                  height: 18,
                  marginRight: 6,
                }}
              />
            ))}
          </div>
          <div
            style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}
          >
            <button
              style={btn(true)}
              onClick={() => {
                void copyResults();
              }}
            >
              {copied ? "Copied!" : "Copy results"}
            </button>
            <button style={btn(false)} onClick={() => startDive("random")}>
              Random Dive
            </button>
            <button style={btn(false)} onClick={() => setScreen("start")}>
              Back to start
            </button>
          </div>
        </div>

        <div
          style={{
            fontSize: 18,
            fontWeight: theme.weight.semibold,
            margin: "20px 0 10px",
          }}
        >
          Dive breakdown
        </div>
        <div style={{ display: "grid", gap: 12 }}>
          {results.map((r: Result, i: number) => {
            const p = prompts[r.promptId];
            const t = r.tier >= 0 ? TIERS[r.tier] : null;
            return (
              <div key={i} style={panel}>
                <div style={{ ...muted, fontSize: 13 }}>
                  {`Prompt ${i + 1} of 7 | ${p.cat}`}
                </div>
                <div
                  style={{
                    fontSize: 17,
                    fontWeight: theme.weight.semibold,
                    margin: "2px 0 8px",
                  }}
                >
                  {p.q}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 8,
                    marginBottom: 12,
                    fontSize: 15,
                  }}
                >
                  <span
                    style={chip(t ? t.color : theme.dataviz.other)}
                  />
                  <span style={{ fontWeight: theme.weight.medium }}>
                    {r.answer ? `"${r.answer}"` : "Skipped"}
                  </span>
                  {r.matched &&
                  norm(r.matched) !== norm(r.answer || "") ? (
                    <span style={{ color: theme.text.secondary }}>
                      {`(counted as ${r.matched})`}
                    </span>
                  ) : null}
                  <span style={{ color: theme.text.secondary }}>
                    {t
                      ? `${t.name}, ${t.pts} pts, +${fmtM(t.pts * 10)}`
                      : "0 pts"}
                  </span>
                </div>
                {gemBox(p, r.tier === 5)}
                <details style={{ marginTop: 10 }}>
                  <summary
                    style={{
                      cursor: "pointer",
                      fontSize: 14,
                      color: theme.text.secondary,
                    }}
                  >
                    Sample answers by tier
                  </summary>
                  <div style={{ marginTop: 8 }}>{samplesByTier(p, 8)}</div>
                </details>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (!cur) return null;
  const lastResult: Result | undefined =
    phase === "reveal" ? results[results.length - 1] : undefined;
  const lastTier =
    lastResult && lastResult.tier >= 0 ? TIERS[lastResult.tier] : null;

  return (
    <div
      style={{
        ...font,
        color: theme.text.primary,
        background: theme.bg.base,
        padding: "24px 16px",
        maxWidth: 820,
        margin: "0 auto",
        minHeight: "100vh",
      }}
    >
      {header}
      <div
        style={{
          display: "flex",
          gap: 20,
          flexWrap: "wrap",
          alignItems: "flex-start",
        }}
      >
        <div style={{ width: 130, flexShrink: 0 }}>
          <DepthMeter depth={depth} kind={theme.kind} />
          <div style={{ textAlign: "center", marginTop: 8 }}>
            <div style={{ fontSize: 18, fontWeight: theme.weight.semibold }}>
              {fmtM(depth)}
            </div>
            <div style={{ ...muted, fontSize: 12 }}>{`${score} / 700 pts`}</div>
            <div style={{ ...muted, fontSize: 12 }}>{zoneFor(depth)}</div>
          </div>
        </div>
        <div style={{ flex: 1, minWidth: 270 }}>
          <div style={panel}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 8,
                marginBottom: 6,
              }}
            >
              <span style={{ ...muted, fontSize: 13 }}>
                {`${mode === "daily" ? `Daily Dive #${today.num}` : "Random Dive"} | Prompt ${idx + 1} of 7 | ${cur.cat}`}
              </span>
              <span style={{ ...muted, fontSize: 13 }}>No clock</span>
            </div>
            <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
              {ids.map((_: number, i: number) => {
                const r = results[i];
                const c = r
                  ? r.tier >= 0
                    ? TIERS[r.tier].color
                    : theme.dataviz.other
                  : theme.fill.secondary;
                return (
                  <span
                    key={i}
                    style={{
                      flex: 1,
                      height: 6,
                      borderRadius: 999,
                      background: c,
                      outline:
                        i === idx
                          ? `1px solid ${theme.border.strong}`
                          : "none",
                    }}
                  />
                );
              })}
            </div>
            <div
              style={{
                fontSize: 24,
                lineHeight: "30px",
                fontWeight: theme.weight.semibold,
                marginBottom: 16,
              }}
            >
              {cur.q}
            </div>

            {phase === "answer" ? (
              <div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <input
                    ref={inputRef}
                    value={input}
                    placeholder="Type your answer, press Enter"
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      setInput(e.target.value)
                    }
                    onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                      if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        submit();
                      }
                    }}
                    autoComplete="off"
                    spellCheck={false}
                    style={{
                      ...font,
                      flex: 1,
                      minWidth: 180,
                      fontSize: 16,
                      padding: "11px 14px",
                      borderRadius: 12,
                      border: `1px solid ${theme.border.strong}`,
                      background: theme.bg.base,
                      color: theme.text.primary,
                      outline: "none",
                    }}
                  />
                  <button
                    style={btn(true, !input.trim())}
                    disabled={!input.trim()}
                    onClick={submit}
                  >
                    Submit
                  </button>
                </div>
                {feedback ? (
                  <div
                    style={{
                      marginTop: 10,
                      fontSize: 14,
                      color: theme.text.warning,
                    }}
                  >
                    {feedback}
                  </div>
                ) : null}
                {misses.length > 0 ? (
                  <div style={{ ...muted, marginTop: 6, fontSize: 13 }}>
                    {`Tried: ${misses.join(", ")}`}
                  </div>
                ) : null}
                <div style={{ marginTop: 14 }}>
                  <button style={btn(false)} onClick={skip}>
                    Skip prompt (0 pts)
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div
                  style={{
                    borderRadius: 12,
                    padding: "14px 16px",
                    background: lastTier
                      ? lastTier.color
                      : theme.fill.secondary,
                    color: lastTier ? "#FFFFFF" : theme.text.primary,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ fontSize: 13, opacity: 0.9 }}>
                    {lastResult && lastResult.answer
                      ? `You said "${lastResult.answer}"${
                          lastResult.matched &&
                          norm(lastResult.matched) !==
                            norm(lastResult.answer)
                            ? `, counted as ${lastResult.matched}`
                            : ""
                        }`
                      : "Skipped"}
                  </div>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: theme.weight.semibold,
                      lineHeight: "30px",
                    }}
                  >
                    {lastTier ? lastTier.name : "No dive this time"}
                  </div>
                  <div style={{ fontSize: 15 }}>
                    {lastTier
                      ? `+${lastTier.pts} pts, +${fmtM(lastTier.pts * 10)} deeper`
                      : "+0 pts, +0m"}
                  </div>
                </div>
                {gemBox(cur, !!lastResult && lastResult.tier === 5)}
                <div
                  style={{
                    marginTop: 14,
                    marginBottom: 6,
                    fontSize: 14,
                    fontWeight: theme.weight.medium,
                  }}
                >
                  Other answers in the sandbank
                </div>
                {samplesByTier(cur, 4)}
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "center",
                    marginTop: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <button style={btn(true)} onClick={next}>
                    {idx + 1 >= ids.length
                      ? "See dive recap"
                      : "Next prompt"}
                  </button>
                  <span style={{ ...muted, fontSize: 13 }}>or press Enter</span>
                </div>
              </div>
            )}
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 12,
              flexWrap: "wrap",
            }}
          >
            <button
              style={btn(false)}
              onClick={() => setShowHelp(!showHelp)}
            >
              {showHelp ? "Hide How to Play" : "How to Play"}
            </button>
            <button style={btn(false)} onClick={() => setScreen("start")}>
              Quit dive
            </button>
          </div>
          {showHelp ? helpPanel() : null}
        </div>
      </div>
    </div>
  );
}
