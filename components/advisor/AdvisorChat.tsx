"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { AdvisorApiResponse, VehicleResult } from "@/lib/advisor/types";
import { gbp2, miles } from "@/lib/format";

// Chat UI for the advisor (SPEC §7.6). User bubble, advisor reply, embedded
// result card, action buttons, email gate, disclaimer. The advisor only ever
// shows numbers the physics engine computed — the disclaimer says exactly that.

type Turn =
  | { role: "user"; text: string }
  | { role: "advisor"; text: string; card: VehicleResult | null }
  | { role: "system"; text: string };

function anonId(): string {
  if (typeof window === "undefined") return "server";
  const KEY = "hr_anon_id";
  let id = localStorage.getItem(KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(KEY, id);
  }
  return id;
}

export function AdvisorChat({
  chips,
  initialInput = "",
}: {
  chips: string[];
  /** Prefill handed over from the home teaser (?q=). Deliberately prefills rather
   *  than auto-sends: a URL should never be able to spend a user's quota. */
  initialInput?: string;
}) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState(initialInput);
  const [busy, setBusy] = useState(false);
  const [gated, setGated] = useState(false);
  const [email, setEmail] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [turns, gated]);

  async function send(message: string) {
    const text = message.trim();
    if (!text || busy) return;
    setInput("");
    setTurns((t) => [...t, { role: "user", text }]);
    setBusy(true);
    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ anon_id: anonId(), message: text }),
      });
      const data: AdvisorApiResponse = await res.json();

      if (data.gated) {
        setGated(true);
      } else if (data.limitReached) {
        setTurns((t) => [...t, { role: "system", text: data.message ?? "" }]);
      } else if (data.ok && data.reply) {
        setTurns((t) => [
          ...t,
          { role: "advisor", text: data.reply!.text, card: data.reply!.card },
        ]);
      } else {
        setTurns((t) => [
          ...t,
          { role: "system", text: data.message ?? "Something went wrong." },
        ]);
      }
    } catch {
      setTurns((t) => [
        ...t,
        { role: "system", text: "Network error — please try again." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  async function submitEmail() {
    const res = await fetch("/api/advisor", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ anon_id: anonId(), email }),
    });
    const data: AdvisorApiResponse = await res.json();
    if (data.ok) {
      setGated(false);
      setTurns((t) => [
        ...t,
        { role: "system", text: "Thanks — ask away, it's free." },
      ]);
    }
  }

  const empty = turns.length === 0;

  return (
    <div className="flex flex-1 flex-col rounded-2xl border border-gray-200 bg-white">
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4" style={{ minHeight: 320 }}>
        {empty ? (
          <div className="space-y-3">
            <p className="text-gray-600">
              Try something like &ldquo;I do about 150 miles a week, mostly the
              school run and a commute, and I&apos;ve got a driveway. Would an EV
              save me money?&rdquo;
            </p>
            <div className="flex flex-wrap gap-2">
              {chips.map((c) => (
                <button
                  key={c}
                  onClick={() => send(c)}
                  className="rounded-full border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {turns.map((t, i) => (
          <TurnView key={i} turn={t} />
        ))}

        {busy ? <p className="text-sm text-gray-400">Working out the numbers…</p> : null}

        {gated ? (
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
            <p className="font-medium text-gray-900">Save this plan and keep asking — free.</p>
            <div className="mt-2 flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
              />
              <button
                onClick={submitEmail}
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white"
              >
                Continue
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">
              We&apos;ll email your plan and occasional honest EV tips. Unsubscribe anytime.
            </p>
          </div>
        ) : null}
      </div>

      <div className="border-t border-gray-200 p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe your driving, budget, charging…"
            disabled={busy || gated}
            className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
          <button
            type="submit"
            disabled={busy || gated || !input.trim()}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            Ask
          </button>
        </form>
        <p className="mt-2 text-center text-xs text-gray-400">
          Answers are computed by a physics model; the AI only explains them.
        </p>
      </div>
    </div>
  );
}

function TurnView({ turn }: { turn: Turn }) {
  if (turn.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-2 text-white">
          {turn.text}
        </div>
      </div>
    );
  }
  if (turn.role === "system") {
    return <p className="text-center text-sm text-gray-500">{turn.text}</p>;
  }
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="max-w-[90%] whitespace-pre-wrap rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-2 text-gray-900">
        {turn.text}
      </div>
      {turn.card ? <ResultCard card={turn.card} /> : null}
    </div>
  );
}

function PlanEmail({ card }: { card: VehicleResult }) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  async function send() {
    setStatus("sending");
    const plan = {
      make: card.make,
      model: card.model,
      variant: card.variant,
      winter_range_mi: card.winter_range_mi,
      weekly_need_mi: card.weekly_need_mi,
      monthly_cost_gbp: card.monthly_cost_gbp,
      cost_delta_gbp: card.cost_delta_gbp,
      slug: card.slug,
    };
    await fetch("/api/lead", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ kind: "plan_email", email, plan }),
    });
    setStatus("done");
  }

  if (status === "done") {
    return <p className="mt-3 text-xs text-primary">Sent — your plan is on its way.</p>;
  }
  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700"
      >
        Email me this plan
      </button>
    );
  }
  return (
    <div className="mt-2 flex w-full flex-wrap items-center gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        className="min-w-0 flex-1 rounded-md border border-gray-300 px-2 py-1.5 text-xs"
      />
      <button
        onClick={send}
        disabled={status === "sending" || !email}
        className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-white disabled:opacity-40"
      >
        Send
      </button>
    </div>
  );
}

function ResultCard({ card }: { card: VehicleResult }) {
  const cheaper = card.cost_delta_gbp >= 0;
  return (
    <div className="w-full max-w-[90%] rounded-xl border border-gray-200 p-4">
      <p className="font-display text-lg font-semibold text-gray-900">
        {card.make} {card.model}{" "}
        <span className="text-sm font-normal text-gray-500">{card.variant}</span>
      </p>
      <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
        <Stat label="Winter range" value={miles(card.winter_range_mi)} />
        <Stat
          label="Your weekly need"
          value={card.weekly_need_mi !== null ? miles(card.weekly_need_mi) : "—"}
        />
        <Stat label="Running cost" value={`${gbp2(card.monthly_cost_gbp)}/mo`} />
        <Stat
          label="vs petrol"
          value={`${cheaper ? "−" : "+"}${gbp2(Math.abs(card.cost_delta_gbp))}/mo`}
          tone={cheaper ? "good" : "warn"}
        />
      </dl>
      {card.charging_risk ? (
        <p className="mt-3 rounded-md bg-caveat/10 px-3 py-2 text-xs text-caveat">
          {card.charging_risk}
        </p>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <Link
          href={`/cars/${card.slug}`}
          className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-white"
        >
          Full details &amp; journey twin
        </Link>
        <Link
          href="/methodology"
          className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700"
        >
          How do we know?
        </Link>
        <PlanEmail card={card} />
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "good" | "warn";
}) {
  const color =
    tone === "good" ? "text-primary" : tone === "warn" ? "text-caveat" : "text-gray-900";
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className={`font-display text-base font-bold ${color}`}>{value}</dd>
    </div>
  );
}
