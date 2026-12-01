import { describe, expect, test } from "vitest";
import { isFestiveSeasonActive } from "./festive-season";

describe("festive season end date", () => {
  test("keeps festive features active through January 3, 2027", () => {
    expect(isFestiveSeasonActive(new Date("2027-01-03T00:00:00Z"))).toBe(true);
    expect(isFestiveSeasonActive(new Date("2027-01-03T23:59:59Z"))).toBe(true);
  });

  test("removes festive features at the start of January 4, 2027", () => {
    expect(isFestiveSeasonActive(new Date("2027-01-04T00:00:00Z"))).toBe(false);
  });
});