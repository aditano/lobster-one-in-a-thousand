import { describe, expect, it } from "vitest";
import { buildPrompts } from "../data/prompts";
import { matchAnswer, norm, toKey } from "./matcher";

const prompts = buildPrompts();

function entriesFor(question: string) {
  const prompt = prompts.find((p) => p.q === question);
  if (!prompt) throw new Error(`Missing prompt: ${question}`);
  return prompt.entries;
}

describe("norm / toKey", () => {
  it("strips articles, punctuation, and accents", () => {
    expect(norm("The Nile")).toBe("nile");
    expect(norm("São Tomé")).toBe("sao tome");
    expect(norm("Cote d'Ivoire")).toBe("cote divoire");
  });

  it("handles C++ and C#", () => {
    expect(toKey("C++")).toBe("cpp");
    expect(toKey("C#")).toBe("csharp");
    expect(toKey("C Sharp")).toBe("csharp");
  });
});

describe("matchAnswer", () => {
  const africa = entriesFor("Name a country in Africa");
  const languages = entriesFor("Name a programming language");
  const capitals = entriesFor("Name a U.S. state capital");

  it("matches exact answers", () => {
    expect(matchAnswer("Egypt", africa)?.display).toBe("Egypt");
    expect(matchAnswer("Montpelier", capitals)?.display).toBe("Montpelier");
  });

  it("matches aliases", () => {
    expect(matchAnswer("DRC", africa)?.display).toBe(
      "Democratic Republic of the Congo",
    );
    expect(matchAnswer("Swaziland", africa)?.display).toBe("Eswatini");
  });

  it("ignores punctuation and articles", () => {
    expect(matchAnswer("the egypt!", africa)?.display).toBe("Egypt");
    expect(matchAnswer("St. Paul", capitals)?.display).toBe("Saint Paul");
  });

  it("allows small typos on longer answers", () => {
    expect(matchAnswer("Madagscar", africa)?.display).toBe("Madagascar");
  });

  it("handles C++ and C#", () => {
    expect(matchAnswer("C++", languages)?.display).toBe("C++");
    expect(matchAnswer("Cpp", languages)?.display).toBe("C++");
    expect(matchAnswer("C#", languages)?.display).toBe("C#");
    expect(matchAnswer("C Sharp", languages)?.display).toBe("C#");
  });

  it("returns null for unknown answers", () => {
    expect(matchAnswer("Atlantis", africa)).toBeNull();
    expect(matchAnswer("", africa)).toBeNull();
  });
});
