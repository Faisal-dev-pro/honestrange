import { describe, expect, it } from "vitest";
import { isValidEmail, isValidUkPostcode, normalisePostcode } from "../validate";

describe("lead validators", () => {
  it("accepts sane emails and rejects junk", () => {
    expect(isValidEmail("you@example.com")).toBe(true);
    expect(isValidEmail("a.b@sub.domain.co.uk")).toBe(true);
    expect(isValidEmail("nope")).toBe(false);
    expect(isValidEmail("no@spaces .com")).toBe(false);
    expect(isValidEmail("")).toBe(false);
  });

  it("accepts UK postcodes with or without a space", () => {
    expect(isValidUkPostcode("LS1 4DY")).toBe(true);
    expect(isValidUkPostcode("ls14dy")).toBe(true);
    expect(isValidUkPostcode("SW1A 1AA")).toBe(true);
    expect(isValidUkPostcode("M1 1AE")).toBe(true);
    expect(isValidUkPostcode("not a postcode")).toBe(false);
    expect(isValidUkPostcode("12345")).toBe(false);
  });

  it("normalises to trimmed uppercase", () => {
    expect(normalisePostcode(" ls1 4dy ")).toBe("LS1 4DY");
  });
});
