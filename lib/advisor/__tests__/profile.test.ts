import { describe, expect, it } from "vitest";
import { keywordExtract, patchProfile, sanitiseExtracted } from "../profile";

describe("sanitiseExtracted", () => {
  it("strips advisor-managed keys so the extractor can't overwrite bookkeeping", () => {
    const clean = sanitiseExtracted({
      weekly_miles: 100,
      last_recommended_make: "Tesla",
      quota_date: "2020-01-01",
    });
    expect(clean).toEqual({ weekly_miles: 100 });
  });
});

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

  it("picks up a make the user has ruled out", () => {
    expect(keywordExtract("I don't like Renault").exclude_makes).toEqual(["Renault"]);
    expect(keywordExtract("anything but a Tesla please").exclude_makes).toEqual(["Tesla"]);
    expect(keywordExtract("I'd rather not have a VW").exclude_makes).toEqual([
      "Volkswagen",
    ]);
  });

  it("does not rule out a make merely mentioned positively", () => {
    expect(keywordExtract("I currently drive a Renault").exclude_makes).toBeUndefined();
    expect(keywordExtract("is the Kia any good?").exclude_makes).toBeUndefined();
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

  it("accumulates exclude_makes across turns instead of replacing", () => {
    const turn1 = patchProfile({}, { exclude_makes: ["Renault"] });
    const turn2 = patchProfile(turn1, { exclude_makes: ["Tesla"] });
    expect(turn2.exclude_makes).toEqual(["Renault", "Tesla"]);
  });

  it("dedupes and canonicalises accumulated exclusions", () => {
    const merged = patchProfile(
      { exclude_makes: ["Renault"] },
      { exclude_makes: ["renault", "VW"] },
    );
    expect(merged.exclude_makes).toEqual(["Renault", "Volkswagen"]);
  });
});
