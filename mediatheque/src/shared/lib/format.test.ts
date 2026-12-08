import { describe, expect, it } from "vitest";
import {
  addDays,
  daysUntil,
  formatDate,
  formatDueIn,
  toIsoDate,
} from "./format";

describe("date formatting", () => {
  it("formats API dates in French and calculates calendar-day differences", () => {
    expect(formatDate("2026-12-09")).toBe("9 décembre 2026");
    expect(daysUntil("2026-12-09", new Date(2026, 10, 25))).toBe(14);
    expect(formatDueIn("2026-11-26", new Date(2026, 10, 25))).toBe("demain");
  });

  it("adds days without mutating its input and serializes local date parts", () => {
    const start = new Date(2026, 0, 1, 0, 30);
    const result = addDays(start, 21);
    expect(result).not.toBe(start);
    expect(start.getDate()).toBe(1);
    expect(result.getDate()).toBe(22);
    expect(toIsoDate(start)).toBe("2026-01-01");
  });
});
