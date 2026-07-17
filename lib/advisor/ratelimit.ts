// Abuse controls (SPEC §7.5). In-memory: 30 req/hour/IP and a per-session
// narration cache so identical questions return the cached answer.
//
// NOTE: in-memory state is per-instance. For a multi-instance production
// deployment this should move to a shared store (e.g. Upstash/Redis). Adequate
// and correct for a single instance / M4.

import type { AdvisorReply } from "./types";

const HOUR_MS = 60 * 60 * 1000;
const MAX_PER_HOUR = 30;

const ipHits = new Map<string, number[]>();

/** Returns true if the request is allowed; records the hit when allowed. */
export function allowRequest(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < HOUR_MS);
  if (recent.length >= MAX_PER_HOUR) {
    ipHits.set(ip, recent);
    return false;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return true;
}

// --- Per-session narration cache -------------------------------------------

interface CacheEntry {
  reply: AdvisorReply;
  at: number;
}
const CACHE_TTL_MS = 30 * 60 * 1000;
const narrationCache = new Map<string, CacheEntry>();

function cacheKey(anonId: string, message: string): string {
  return `${anonId}::${message.trim().toLowerCase().replace(/\s+/g, " ")}`;
}

export function getCachedReply(anonId: string, message: string): AdvisorReply | null {
  const entry = narrationCache.get(cacheKey(anonId, message));
  if (!entry) return null;
  if (Date.now() - entry.at > CACHE_TTL_MS) return null;
  return entry.reply;
}

export function setCachedReply(
  anonId: string,
  message: string,
  reply: AdvisorReply,
): void {
  // Bound the cache size crudely.
  if (narrationCache.size > 500) narrationCache.clear();
  narrationCache.set(cacheKey(anonId, message), { reply, at: Date.now() });
}
