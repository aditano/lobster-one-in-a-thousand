export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeRng(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(arr: number[], rnd: () => number): number[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

export function todayInfo(date: Date = new Date()): { key: string; num: number } {
  const y = date.getFullYear();
  const m = date.getMonth();
  const day = date.getDate();
  const key = `${y}-${String(m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const num = Math.floor((Date.UTC(y, m, day) - Date.UTC(2026, 11, 11)) / 86400000) + 1;
  return { key, num: Math.max(1, num) };
}

export function zoneFor(depth: number): string {
  if (depth < 1000) return "Sunlit Shallows";
  if (depth < 2000) return "Kelp Shelf";
  if (depth < 3500) return "Twilight Reef";
  if (depth < 5000) return "Midnight Slope";
  if (depth < 6500) return "Abyssal Sand";
  return "The 7,000m Trench";
}

export const fmtM = (m: number): string => `${m.toLocaleString("en-US")}m`;

export function depthFromScore(score: number): number {
  return score * 10;
}
