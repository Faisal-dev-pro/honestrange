import { randomBytes } from "node:crypto";

/** Opaque confirmation token for GDPR double opt-in (SPEC §10). */
export function confirmToken(): string {
  return randomBytes(24).toString("base64url");
}
