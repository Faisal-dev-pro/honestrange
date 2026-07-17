// Vehicle make matching for the advisor's exclude_makes filter. Kept pure and
// separate so it's unit-testable and so the catalogue's canonical make strings
// stay the single source of truth.

/** Canonical makes present in the launch catalogue (SPEC §8). */
export const KNOWN_MAKES = [
  "Nissan",
  "Renault",
  "Kia",
  "Hyundai",
  "MG",
  "Volkswagen",
  "Tesla",
  "BMW",
  "Peugeot",
  "Vauxhall",
] as const;

/** Spoken/typed aliases → canonical make. */
const ALIASES: Record<string, string> = {
  vw: "Volkswagen",
  volkswagon: "Volkswagen", // common misspelling
  "merc benz": "Mercedes", // not in catalogue, but normalise rather than mis-match
  beemer: "BMW",
  bimmer: "BMW",
};

/**
 * Normalise a user-supplied make to its canonical form, or return the input
 * trimmed if we don't recognise it (never guess it into a different make).
 */
export function normaliseMake(input: string): string {
  const key = input.trim().toLowerCase();
  if (ALIASES[key]) return ALIASES[key];
  const known = KNOWN_MAKES.find((m) => m.toLowerCase() === key);
  return known ?? input.trim();
}

/** True when `make` appears in the exclusion list (alias- and case-tolerant). */
export function isExcluded(make: string, excludeMakes: string[] | undefined): boolean {
  if (!excludeMakes || excludeMakes.length === 0) return false;
  const target = normaliseMake(make).toLowerCase();
  return excludeMakes.some((e) => normaliseMake(e).toLowerCase() === target);
}
