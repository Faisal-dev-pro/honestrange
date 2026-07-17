import { describe, expect, it } from "vitest";
import { resetIfNewDay, todayIso } from "../quota";

describe("todayIso", () => {
  it("formats as YYYY-MM-DD", () => {
    expect(todayIso(new Date("2026-07-17T13:45:00Z"))).toBe("2026-07-17");
  });
});

describe("resetIfNewDay", () => {
  it("keeps the count within the same day", () => {
    const s = { question_count: 2, quota_date: "2026-07-17" };
    expect(resetIfNewDay(s, "2026-07-17")).toEqual({
      question_count: 2,
      quota_date: "2026-07-17",
    });
  });

  it("resets the count when the day rolls over", () => {
    const s = { question_count: 3, quota_date: "2026-07-16" };
    expect(resetIfNewDay(s, "2026-07-17")).toEqual({
      question_count: 0,
      quota_date: "2026-07-17",
    });
  });

  it("resets a legacy session that has no quota_date (the cumulative-count bug)", () => {
    // Sessions created before the daily reset existed carry a count but no date;
    // they must not stay gated forever.
    const s = { question_count: 9 };
    expect(resetIfNewDay(s, "2026-07-17")).toEqual({
      question_count: 0,
      quota_date: "2026-07-17",
    });
  });

  it("is idempotent", () => {
    const once = resetIfNewDay({ question_count: 5, quota_date: "2026-07-16" }, "2026-07-17");
    const twice = resetIfNewDay(once, "2026-07-17");
    expect(twice).toEqual(once);
  });
});
