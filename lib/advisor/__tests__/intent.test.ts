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
});
