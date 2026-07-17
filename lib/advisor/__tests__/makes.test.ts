import { describe, expect, it } from "vitest";
import { isExcluded, normaliseMake } from "../makes";

describe("normaliseMake", () => {
  it("canonicalises case and known aliases", () => {
    expect(normaliseMake("renault")).toBe("Renault");
    expect(normaliseMake("VW")).toBe("Volkswagen");
    expect(normaliseMake("vw")).toBe("Volkswagen");
    expect(normaliseMake("BMW")).toBe("BMW");
  });

  it("leaves unknown makes alone rather than guessing", () => {
    expect(normaliseMake("Polestar")).toBe("Polestar");
  });
});

describe("isExcluded", () => {
  it("matches case-insensitively and via aliases", () => {
    expect(isExcluded("Renault", ["renault"])).toBe(true);
    expect(isExcluded("Volkswagen", ["VW"])).toBe(true);
    expect(isExcluded("Tesla", ["Renault", "Tesla"])).toBe(true);
  });

  it("does not exclude unrelated makes", () => {
    expect(isExcluded("Kia", ["Renault"])).toBe(false);
    expect(isExcluded("Kia", [])).toBe(false);
    expect(isExcluded("Kia", undefined)).toBe(false);
  });
});
