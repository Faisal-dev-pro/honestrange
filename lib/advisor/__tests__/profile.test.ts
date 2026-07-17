import { describe, expect, it } from "vitest";
import { keywordExtract, patchProfile } from "../profile";

describe("keywordExtract", () => {
  it("pulls weekly miles", () => {
    expect(keywordExtract("I drive about 150 miles a week").weekly_miles).toBe(150);
  });

  it("pulls a budget in £k and full form", () => {
    expect(keywordExtract("my budget is £12k").budget_gbp).toBe(12000);
    expect(keywordExtract("I can spend £15,000").budget_gbp).toBe(15000);
  });

  it("detects charging situation", () => {
    expect(keywordExtract("I have a driveway").home_charging).toBe("driveway");
    expect(keywordExtract("only on-street parking").home_charging).toBe("on_street");
    expect(keywordExtract("I have no home charging").home_charging).toBe("none");
  });

  it("detects household and season signals", () => {
    expect(keywordExtract("two kids, school run daily").household).toBe("kids");
    expect(keywordExtract("I tow a caravan").household).toBe("tows_caravan");
    expect(keywordExtract("worried about winter range").season_concern).toBe("winter");
  });

  it("invents nothing from a vague message", () => {
    expect(keywordExtract("hello there")).toEqual({});
  });
});

describe("patchProfile", () => {
  it("merges non-empty fields and preserves existing ones", () => {
    const merged = patchProfile(
      { weekly_miles: 100, home_charging: "none" },
      { home_charging: "driveway", budget_gbp: 9000 },
    );
    expect(merged).toEqual({
      weekly_miles: 100,
      home_charging: "driveway",
      budget_gbp: 9000,
    });
  });

  it("ignores undefined and empty-array patches", () => {
    const merged = patchProfile(
      { weekly_miles: 100 },
      { weekly_miles: undefined, journey_pattern: [] },
    );
    expect(merged).toEqual({ weekly_miles: 100 });
  });
});
