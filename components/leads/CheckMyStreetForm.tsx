"use client";

import { useState } from "react";

// "Check my street" installer lead form (SPEC §6/§10). Postcode + email +
// GDPR-compliant named-purpose consent checkbox. Submits to /api/lead, which
// starts the double opt-in.

export function CheckMyStreetForm() {
  const [postcode, setPostcode] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "installer", postcode, email, consent }),
      });
      const data = await res.json();
      setMessage(data.message ?? "");
      setStatus(res.ok ? "done" : "error");
    } catch {
      setMessage("Network error — please try again.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
        <p className="font-medium text-gray-900">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-xl border border-gray-200 p-5">
      <h3 className="font-display text-lg font-semibold text-gray-900">
        Can your street get a charger?
      </h3>
      <p className="mt-1 text-sm text-gray-500">
        Tell us your postcode and we&apos;ll look into home and on-street
        charging options for you.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Postcode</span>
          <input
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            placeholder="LS1 4DY"
            required
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm uppercase"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-gray-700">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            required
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </label>
      </div>

      <label className="mt-4 flex items-start gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-1 accent-primary"
        />
        <span>
          I agree to HonestRange contacting me by email about charging options
          for my street. I can withdraw consent at any time. (You&apos;ll get a
          confirmation email first.)
        </span>
      </label>

      {status === "error" ? (
        <p className="mt-3 text-sm text-risk">{message}</p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending" || !consent}
        className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
      >
        {status === "sending" ? "Sending…" : "Check my street"}
      </button>
    </form>
  );
}
