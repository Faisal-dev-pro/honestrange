import { describe, expect, it } from "vitest";
import { routeIntent } from "../intent";

describe("routeIntent", () => {
  it("routes recommendation questions", () => {
    expect(routeIntent("Which EV should I buy?", {})).toBe("recommend");
    expect(routeIntent("what car is best for me", {})).toBe("recommend");
  });

  it("routes cost questions", () => {
    expect(routeIntent("Is it cheaper than petrol?", {})).toBe("cost");
    expect(routeIntent("what's the running cost", {})).toBe("cost");
  });

  it("routes week questions only when a journey pattern is known", () => {
    expect(
      routeIntent("will it do my week?", { journey_pattern: ["commute_8mi"] }),
    ).toBe("week");
    // Without a pattern, a vague 'week' mention falls back to recommend.
    expect(routeIntent("tell me about my week", {})).toBe("recommend");
  });

  it("defaults to recommend when there's no clear signal", () => {
    expect(routeIntent("hello", {})).toBe("recommend");
  });

  it("routes requests for an alternative", () => {
    expect(routeIntent("suggest another option", {})).toBe("want_alternative");
    expect(routeIntent("give me an alternative", {})).toBe("want_alternative");
    expect(routeIntent("something else please", {})).toBe("want_alternative");
    expect(routeIntent("any others?", {})).toBe("want_alternative");
    expect(routeIntent("show me a different car", {})).toBe("want_alternative");
  });

  it("prefers want_alternative over recommend when both match", () => {
    // "suggest" also matches the recommend keywords — alternative must win.
    expect(routeIntent("suggest another one", {})).toBe("want_alternative");
    expect(routeIntent("which other options are there?", {})).toBe("want_alternative");
  });

  it("does not treat a plain recommendation request as an alternative", () => {
    expect(routeIntent("which EV should I buy?", {})).toBe("recommend");
  });
});
