// Free-question quota (SPEC §7.5: "ADVISOR_FREE_QUESTION_LIMIT=3 per anon_id
// per day"). The allowance is per DAY, so the count must reset when the date
// rolls over — otherwise a returning visitor (whose anon_id lives in
// localStorage forever) gets 3 questions for all time and is gated thereafter.
//
// Pure and clock-injectable so it can be unit-tested.

export interface QuotaState {
  question_count: number;
  /** ISO date (YYYY-MM-DD) the current count belongs to. */
  quota_date?: string;
}

/** Today's date as YYYY-MM-DD (UTC). */
export function todayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/**
 * Reset the count when the stored quota date isn't today. Returns the state to
 * use for this request; idempotent, so it's safe to call on every load.
 */
export function resetIfNewDay(state: QuotaState, today: string): QuotaState {
  if (state.quota_date === today) return state;
  return { question_count: 0, quota_date: today };
}
