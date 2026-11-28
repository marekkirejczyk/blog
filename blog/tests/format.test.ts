import { describe, expect, it } from "vitest";
import { compactNumber, groupByYear, monthYear } from "../src/lib/format";

describe("compactNumber", () => {
  it("formats small, thousand and million counts compactly", () => {
    expect([959, 1581, 45519, 18121821].map(compactNumber)).toEqual([
      "959",
      "1.6K",
      "45.5K",
      "18.1M",
    ]);
  });
});

describe("groupByYear", () => {
  it("groups by UTC year, newest year first, keeping order within a year", () => {
    const items = [
      { id: "a", date: new Date("2018-07-18") },
      { id: "b", date: new Date("2025-07-01") },
      { id: "c", date: new Date("2018-02-01") },
      { id: "d", date: new Date("2024-10-09") },
    ];
    expect(groupByYear(items, (i) => i.date)).toEqual([
      { year: 2025, items: [items[1]] },
      { year: 2024, items: [items[3]] },
      { year: 2018, items: [items[0], items[2]] },
    ]);
  });

  it("returns no groups for no items", () => {
    expect(groupByYear([], () => new Date())).toEqual([]);
  });
});

describe("monthYear", () => {
  it("shows the short month and year in UTC", () => {
    expect(monthYear(new Date("2025-07-01T00:30:00Z"))).toBe("Jul 2025");
  });
});
