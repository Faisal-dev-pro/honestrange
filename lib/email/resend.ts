// Email sending via Resend (SPEC §2/§10). Uses the REST API directly (no extra
// dependency). When RESEND_API_KEY is unset, degrades gracefully: it logs the
// message (including any confirmation link) instead of sending, so lead flows
// still work in local dev — the double opt-in just can't complete without a key.

import "server-only";

const FROM = process.env.RESEND_FROM ?? "HonestRange <hello@honestrange.co.uk>";

export interface SendResult {
  sent: boolean;
  reason?: string;
}

export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
}): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(
      `[email:dev] would send "${opts.subject}" to ${opts.to} (RESEND_API_KEY not set)`,
    );
    return { sent: false, reason: "no_api_key" };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: opts.to,
        subject: opts.subject,
        html: opts.html,
      }),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error("resend error", res.status, text);
      return { sent: false, reason: `resend_${res.status}` };
    }
    return { sent: true };
  } catch (err) {
    console.error("resend fetch failed", err);
    return { sent: false, reason: "fetch_failed" };
  }
}
