"use client";
import { FormEvent, useState } from "react";

export default function SubscribeForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "fallback">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setState("sending");
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "subscribe", consent: "yes", ...data }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean };
      setState(res.ok && body.ok ? "sent" : "fallback");
    } catch {
      setState("fallback");
    }
  }

  if (state === "sent") return <p className="text-small">You are on the list. Thank you.</p>;

  return (
    <form onSubmit={onSubmit} className={`flex flex-col ${compact ? "gap-2" : "gap-3"}`}>
      <label htmlFor="subscribe-email" className="kicker opacity-80">
        Join our mailing list
      </label>
      <div className="absolute left-[-9999px]" aria-hidden>
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex items-center rounded-full border border-paper/30 bg-white/10 p-1 pl-4 focus-within:border-magenta">
        <input
          id="subscribe-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email"
          className="w-full min-w-0 bg-transparent py-1.5 font-sans text-small text-paper placeholder:text-paper/60 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 rounded-full bg-white px-4 py-2 text-[0.8125rem] font-semibold text-violet transition-colors duration-300 hover:bg-magenta hover:text-white"
        >
          {state === "sending" ? "Sending" : "Sign up"}
        </button>
      </div>
      {(!compact || state === "fallback") && (
        <p className="text-[0.8125rem] leading-snug opacity-70">
          {state === "fallback"
            ? "That did not go through. Email info@womenintech.africa with SUBSCRIBE and we will add you."
            : "Occasional news on programmes, trips and events. Unsubscribe any time."}
        </p>
      )}
    </form>
  );
}
