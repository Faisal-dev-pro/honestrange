// Lead capture (SPEC §10). Handles installer "check my street" enquiries and
// newsletter signups (GDPR double opt-in), plus the advisor's transactional
// "email me this plan". Writes go through the service role; RLS keeps the anon
// key out (SPEC §4).

import { NextResponse } from "next/server";
import { SITE_URL } from "@/lib/config/monetisation";
import { insertLead, type LeadKind } from "@/lib/leads/store";
import { confirmToken } from "@/lib/leads/tokens";
import { sendEmail } from "@/lib/email/resend";
import { isValidEmail, isValidUkPostcode, normalisePostcode } from "@/lib/leads/validate";
import {
  installerConfirmEmail,
  newsletterConfirmEmail,
  planEmail,
  type PlanEmailData,
} from "@/lib/email/templates";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  let body: {
    kind?: LeadKind;
    email?: string;
    postcode?: string;
    consent?: boolean;
    plan?: PlanEmailData;
  };
  try {
    body = await req.json();
  } catch {
    return json(400, "Invalid request.");
  }

  const email = (body.email ?? "").trim();
  if (!isValidEmail(email)) return json(400, "Please enter a valid email address.");

  try {
    switch (body.kind) {
      case "installer": {
        // GDPR: named-purpose consent checkbox is mandatory (SPEC §10).
        if (body.consent !== true) {
          return json(400, "Please tick the consent box so we can contact you.");
        }
        const postcode = (body.postcode ?? "").trim();
        if (!isValidUkPostcode(postcode)) {
          return json(400, "Please enter a valid UK postcode.");
        }
        const token = confirmToken();
        await insertLead({
          email,
          kind: "installer",
          consented: false, // double opt-in: not consented until confirmed
          payload: { postcode: normalisePostcode(postcode), purpose: "installer", confirm_token: token },
        });
        const { subject, html } = installerConfirmEmail(
          `${SITE_URL}/api/lead/confirm?token=${token}`,
        );
        await sendEmail({ to: email, subject, html });
        return json(200, "Almost there — check your email to confirm your enquiry.");
      }

      case "newsletter": {
        const token = confirmToken();
        await insertLead({
          email,
          kind: "newsletter",
          consented: false,
          payload: { purpose: "newsletter", confirm_token: token },
        });
        const { subject, html } = newsletterConfirmEmail(
          `${SITE_URL}/api/lead/confirm?token=${token}`,
        );
        await sendEmail({ to: email, subject, html });
        return json(200, "Check your email to confirm your subscription.");
      }

      case "plan_email": {
        if (!body.plan) return json(400, "No plan to email.");
        // Transactional — the user asked for it. Newsletter opt-in lives in the
        // email footer (SPEC §10), so this is consented as a one-off send.
        await insertLead({
          email,
          kind: "plan_email",
          consented: true,
          payload: { plan: body.plan as unknown as Record<string, unknown> },
        });
        const { subject, html } = planEmail(body.plan);
        await sendEmail({ to: email, subject, html });
        return json(200, "Sent — your plan is on its way.");
      }

      default:
        return json(400, "Unknown request type.");
    }
  } catch (err) {
    console.error("lead error", err);
    return json(500, "Something went wrong. Please try again.");
  }
}

function json(status: number, message: string) {
  return NextResponse.json({ ok: status < 400, message }, { status });
}
