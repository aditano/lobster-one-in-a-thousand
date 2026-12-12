import { describe, expect, it } from "vitest";
import { oceanStops } from "./Lobster";

describe("oceanStops", () => {
  it("returns a single abyssal dark gradient with no light-mode overload", () => {
    expect(oceanStops.length).toBe(0);
    const stops = oceanStops();
    expect(stops).toEqual([
      "#1C7CBC",
      "#0A2C54",
      "#071223",
      "#050c18",
      "#020409",
    ]);
  });
});
