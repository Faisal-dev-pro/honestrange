// Pure validators for lead capture (SPEC §10). No I/O — unit-testable.

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
// UK postcode (outward + inward), tolerant of missing space.
const UK_POSTCODE_RE = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function isValidUkPostcode(postcode: string): boolean {
  return UK_POSTCODE_RE.test(postcode.trim());
}

export function normalisePostcode(postcode: string): string {
  return postcode.trim().toUpperCase();
}
