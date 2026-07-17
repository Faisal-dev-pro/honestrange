// GDPR double opt-in confirmation (SPEC §10). Follows the link from the
// confirmation email, marks the lead consented, and shows a plain confirmation.

import { confirmByToken } from "@/lib/leads/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token");
  let ok = false;
  if (token) {
    try {
      ok = (await confirmByToken(token)) !== null;
    } catch (err) {
      console.error("confirm error", err);
    }
  }

  const message = ok
    ? "You're confirmed. Thanks — we'll be in touch."
    : "That confirmation link is invalid or has already been used.";

  return new Response(page(message), {
    status: ok ? 200 : 400,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function page(message: string): string {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>HonestRange</title></head>
<body style="font-family:system-ui,-apple-system,sans-serif;max-width:520px;margin:80px auto;padding:0 20px;color:#111827">
<p style="font-weight:700;color:#0F6E56;letter-spacing:.04em;text-transform:uppercase;font-size:13px">HonestRange</p>
<p style="font-size:18px">${message}</p>
<p><a href="/" style="color:#0F6E56">Back to HonestRange</a></p>
</body></html>`;
}
