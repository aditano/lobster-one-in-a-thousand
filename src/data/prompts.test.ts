import { describe, expect, it } from "vitest";
import { TIERS, RAW, buildPrompts } from "./prompts";

describe("prompt bank integrity", () => {
  const prompts = buildPrompts();

  it("has exactly 30 prompts", () => {
    expect(RAW).toHaveLength(30);
    expect(prompts).toHaveLength(30);
  });

  it("defines six Krillion-style rarity tiers with expected points", () => {
    expect(TIERS).toHaveLength(6);
    expect(TIERS.map((t) => t.name)).toEqual([
      "Plankton",
      "Too Clever",
      "Schooler",
      "Rare",
      "Deep Cut",
      "One in a thouSAND",
    ]);
    expect(TIERS.map((t) => t.pts)).toEqual([10, 15, 30, 60, 85, 100]);
  });

  it("gives every prompt five tier strings, a gem, and a fact", () => {
    for (const [cat, q, tiers, gem, fact] of RAW) {
      expect(cat.length).toBeGreaterThan(0);
      expect(q.length).toBeGreaterThan(0);
      expect(tiers).toHaveLength(5);
      expect(gem.trim().length).toBeGreaterThan(0);
      expect(fact.trim().length).toBeGreaterThan(0);
    }
  });

  it("parses gems as tier 5 One in a thouSAND entries", () => {
    for (const prompt of prompts) {
      const gems = prompt.entries.filter((e) => e.tier === 5);
      expect(gems.length).toBeGreaterThanOrEqual(1);
      expect(gems[0].display).toBe(prompt.gem);
      expect(prompt.fact.length).toBeGreaterThan(0);
    }
  });

  it("contains about 1,350+ accepted answers including aliases", () => {
    const entries = prompts.reduce((sum, p) => sum + p.entries.length, 0);
    const aliases = prompts.reduce(
      (sum, p) => sum + p.entries.reduce((a, e) => a + e.norms.length, 0),
      0,
    );
    expect(entries).toBeGreaterThanOrEqual(1300);
    expect(aliases).toBeGreaterThanOrEqual(entries);
  });

  it("keeps display names unique within a prompt", () => {
    for (const prompt of prompts) {
      const displays = prompt.entries.map((e) => e.display.toLowerCase());
      expect(new Set(displays).size).toBe(displays.length);
    }
  });
});
