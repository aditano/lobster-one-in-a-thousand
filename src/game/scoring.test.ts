import { describe, expect, it } from "vitest";
import {
  depthFromScore,
  fmtM,
  hashStr,
  makeRng,
  shuffle,
  todayInfo,
  zoneFor,
} from "./scoring";

describe("scoring and depth math", () => {
  it("converts points to meters at 10m per point up to 7,000m", () => {
    expect(depthFromScore(0)).toBe(0);
    expect(depthFromScore(10)).toBe(100);
    expect(depthFromScore(100)).toBe(1000);
    expect(depthFromScore(700)).toBe(7000);
  });

  it("formats depths with thousands separators", () => {
    expect(fmtM(0)).toBe("0m");
    expect(fmtM(1000)).toBe("1,000m");
    expect(fmtM(7000)).toBe("7,000m");
  });

  it("maps depth to ocean zones", () => {
    expect(zoneFor(0)).toBe("Sunlit Shallows");
    expect(zoneFor(999)).toBe("Sunlit Shallows");
    expect(zoneFor(1000)).toBe("Kelp Shelf");
    expect(zoneFor(1999)).toBe("Kelp Shelf");
    expect(zoneFor(2000)).toBe("Twilight Reef");
    expect(zoneFor(3499)).toBe("Twilight Reef");
    expect(zoneFor(3500)).toBe("Midnight Slope");
    expect(zoneFor(4999)).toBe("Midnight Slope");
    expect(zoneFor(5000)).toBe("Abyssal Sand");
    expect(zoneFor(6499)).toBe("Abyssal Sand");
    expect(zoneFor(6500)).toBe("The 7,000m Trench");
    expect(zoneFor(7000)).toBe("The 7,000m Trench");
  });
});

describe("Daily Dive date seeding", () => {
  it("builds a stable YYYY-MM-DD key and dive number", () => {
    const info = todayInfo(new Date(2026, 11, 11));
    expect(info.key).toBe("2026-12-11");
    expect(info.num).toBe(1);

    const next = todayInfo(new Date(2026, 11, 12));
    expect(next.key).toBe("2026-12-12");
    expect(next.num).toBe(2);
  });

  it("seeds the same Daily Dive order for a given date key", () => {
    const all = Array.from({ length: 30 }, (_, i) => i);
    const a = shuffle(all, makeRng(hashStr("lobster-2026-12-11"))).slice(0, 7);
    const b = shuffle(all, makeRng(hashStr("lobster-2026-12-11"))).slice(0, 7);
    const c = shuffle(all, makeRng(hashStr("lobster-2026-12-12"))).slice(0, 7);
    expect(a).toEqual(b);
    expect(a).not.toEqual(c);
    expect(new Set(a).size).toBe(7);
  });
});
