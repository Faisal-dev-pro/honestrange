// Transactional email templates (SPEC §10). Plain, honest HTML. Every template's
// footer carries the newsletter opt-in where relevant.

import { SITE_URL } from "@/lib/config/monetisation";

const TEAL = "#0F6E56";

function shell(bodyHtml: string, footerHtml: string): string {
  return `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:520px;margin:0 auto;color:#111827;line-height:1.6">
  <p style="font-weight:700;color:${TEAL};letter-spacing:.04em;text-transform:uppercase;font-size:13px">HonestRange</p>
  ${bodyHtml}
  <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0" />
  ${footerHtml}
</div>`;
}

/** Newsletter opt-in block used in email footers (SPEC §10). */
function newsletterFooter(): string {
  return `<p style="font-size:13px;color:#6b7280">
    Want honest EV tips and running-cost updates?
    <a href="${SITE_URL}/?subscribe=1" style="color:${TEAL}">Join the newsletter</a> — occasional, no spam, unsubscribe anytime.
  </p>`;
}

export function installerConfirmEmail(confirmUrl: string): { subject: string; html: string } {
  return {
    subject: "Confirm your street-charging enquiry",
    html: shell(
      `<p>Thanks for asking us to look into charging options for your street.</p>
       <p>Please confirm this request so we can follow up:</p>
       <p><a href="${confirmUrl}" style="display:inline-block;background:${TEAL};color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Confirm my enquiry</a></p>
       <p style="font-size:13px;color:#6b7280">If you didn't request this, just ignore this email — nothing happens without your confirmation.</p>`,
      newsletterFooter(),
    ),
  };
}

export function newsletterConfirmEmail(confirmUrl: string): { subject: string; html: string } {
  return {
    subject: "Confirm your HonestRange subscription",
    html: shell(
      `<p>Please confirm you'd like honest EV tips and running-cost updates:</p>
       <p><a href="${confirmUrl}" style="display:inline-block;background:${TEAL};color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none">Confirm subscription</a></p>
       <p style="font-size:13px;color:#6b7280">Didn't sign up? Ignore this — you won't be subscribed.</p>`,
      `<p style="font-size:13px;color:#6b7280">You're receiving this because someone entered this address at ${SITE_URL}.</p>`,
    ),
  };
}

export interface PlanEmailData {
  make: string;
  model: string;
  variant: string;
  winter_range_mi: number;
  weekly_need_mi: number | null;
  monthly_cost_gbp: number;
  cost_delta_gbp: number;
  slug: string;
}

/** The advisor "email me this plan" message (SPEC §7.6/§10). Numbers come
 *  straight from the engine-computed card — the email invents nothing. */
export function planEmail(plan: PlanEmailData): { subject: string; html: string } {
  const cheaper = plan.cost_delta_gbp >= 0;
  const delta = Math.abs(plan.cost_delta_gbp).toFixed(2);
  return {
    subject: `Your EV plan: ${plan.make} ${plan.model}`,
    html: shell(
      `<h2 style="font-size:20px;margin:8px 0">Your plan: ${plan.make} ${plan.model} (${plan.variant})</h2>
       <ul style="padding-left:18px">
         <li>Real winter range: about <strong>${Math.round(plan.winter_range_mi)} miles</strong></li>
         ${plan.weekly_need_mi !== null ? `<li>Your weekly need: about <strong>${Math.round(plan.weekly_need_mi)} miles</strong></li>` : ""}
         <li>Running cost: about <strong>£${plan.monthly_cost_gbp.toFixed(2)}/month</strong></li>
         <li>vs 40 mpg petrol: <strong>${cheaper ? `£${delta}/month cheaper` : `£${delta}/month more`}</strong></li>
       </ul>
       <p><a href="${SITE_URL}/cars/${plan.slug}" style="color:${TEAL}">See the full breakdown and journey twin →</a></p>
       <p style="font-size:13px;color:#6b7280">Every figure is computed by our physics model — <a href="${SITE_URL}/methodology" style="color:${TEAL}">how we work it out</a>.</p>`,
      newsletterFooter(),
    ),
  };
}
