import type { Entry } from "../data/prompts";

export function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\+\+/g, "pp")
    .replace(/#/g, "sharp")
    .replace(/&/g, " and ")
    .replace(/['\u2018\u2019`]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^(a|an|the) /, "")
    .trim();
}

export function toKey(s: string): string {
  return norm(s).replace(/ /g, "");
}

export function lev(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  let prev: number[] = [];
  for (let j = 0; j <= n; j++) prev.push(j);
  for (let i = 1; i <= m; i++) {
    const cur: number[] = [i];
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost));
    }
    prev = cur;
  }
  return prev[n];
}

export function matchAnswer(input: string, entries: Entry[]): Entry | null {
  const n = norm(input);
  const k = n.replace(/ /g, "");
  if (!k) return null;
  let best: Entry | null = null;
  let bestD = 99;
  for (const e of entries) {
    for (const ek of e.keys) {
      let d: number;
      if (k === ek || k === ek + "s" || ek === k + "s" || k === ek + "es" || ek === k + "es") {
        d = 0;
      } else {
        const allow = ek.length >= 9 ? 2 : ek.length >= 5 ? 1 : 0;
        if (allow === 0 || Math.abs(ek.length - k.length) > allow) continue;
        d = lev(k, ek);
        if (d > allow) continue;
      }
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
  }
  if (best) return best;
  const padded = " " + n + " ";
  let bestLen = 0;
  for (const e of entries) {
    for (const en of e.norms) {
      if (en.length >= 3 && en.length > bestLen && padded.includes(" " + en + " ")) {
        bestLen = en.length;
        best = e;
      }
    }
  }
  return best;
}
