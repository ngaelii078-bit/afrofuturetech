"use client";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { africa, hearAbout, join } from "@/content/site";

type Kind = "contact" | "join";
type Status = { state: "idle" | "sending" | "sent" | "fallback" | "error"; message?: string };

const label = "kicker block text-ink-soft";

function Field({ id, text, required, children }: { id: string; text: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {text}
        {required && <span className="text-magenta-ink"> *</span>}
      </label>
      {children}
    </div>
  );
}

export default function EnquiryForm({ kind, fallbackEmail }: { kind: Kind; fallbackEmail: string }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus({ state: "sending" });
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind, ...data }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean; error?: string };
      if (res.ok && body.ok) {
        setStatus({ state: "sent" });
        form.reset();
      } else if (body.fallback) {
        setStatus({ state: "fallback" });
      } else {
        setStatus({ state: "error", message: body.error });
      }
    } catch {
      setStatus({ state: "fallback" });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="border-t border-rule-strong pt-6">
        <p className="kicker text-violet">Received</p>
        <p className="mt-3 text-title">
          {kind === "join" ? "Thank you. Your details are with the team." : "Thank you. A real person will reply, usually within one working day."}
        </p>
      </div>
    );
  }

  const sending = status.state === "sending";

  return (
    <form onSubmit={onSubmit} noValidate={false} className="grid gap-7">
      {/* spam trap: real people never see or fill this */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${kind}-website`}>Leave this empty</label>
        <input id={`${kind}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-7 md:grid-cols-2">
        <Field id={`${kind}-name`} text="Full name" required>
          <input id={`${kind}-name`} name="name" required autoComplete="name" className="field" />
        </Field>
        <Field id={`${kind}-email`} text="Email" required>
          <input id={`${kind}-email`} name="email" type="email" required autoComplete="email" className="field" />
        </Field>
        <Field id={`${kind}-phone`} text="Phone">
          <input id={`${kind}-phone`} name="phone" type="tel" autoComplete="tel" className="field" />
        </Field>

        {kind === "contact" ? (
          <Field id="contact-org" text="Organisation">
            <input id="contact-org" name="organisation" autoComplete="organization" className="field" />
          </Field>
        ) : (
          <Field id="join-country" text="Country" required>
            <select id="join-country" name="country" required defaultValue="South Africa" className="field">
              {africa.map((c) => (
                <option key={c}>{c}</option>
              ))}
              <option>United Kingdom</option>
              <option>Other</option>
            </select>
          </Field>
        )}
      </div>

      {kind === "contact" ? (
        <div className="grid gap-7 md:grid-cols-2">
          <Field id="contact-iam" text="I am" required>
            <select id="contact-iam" name="iam" required defaultValue="" className="field">
              <option value="" disabled>
                Choose one
              </option>
              <option>A corporate or public sector buyer</option>
              <option>An entrepreneur or founder</option>
              <option>A partner or investor</option>
              <option>Interested in a UK and Africa trip</option>
              <option>Something else</option>
            </select>
          </Field>
          <Field id="contact-hear" text="How did you hear about us?">
            <select id="contact-hear" name="hear" defaultValue="" className="field">
              <option value="">Choose one</option>
              {hearAbout.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </Field>
        </div>
      ) : (
        <div className="grid gap-7 md:grid-cols-3">
          <Field id="join-area" text="Main expertise" required>
            <select id="join-area" name="area" required defaultValue="" className="field">
              <option value="" disabled>
                Choose one
              </option>
              {join.areas.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </Field>
          <Field id="join-years" text="Years of experience">
            <select id="join-years" name="years" defaultValue="" className="field">
              <option value="">Choose one</option>
              <option>0 to 2</option>
              <option>3 to 5</option>
              <option>6 to 10</option>
              <option>More than 10</option>
            </select>
          </Field>
          <Field id="join-availability" text="Availability">
            <select id="join-availability" name="availability" defaultValue="" className="field">
              <option value="">Choose one</option>
              <option>Available now</option>
              <option>Within a month</option>
              <option>Part time only</option>
              <option>Not right now, keep me on file</option>
            </select>
          </Field>
          <div className="md:col-span-3">
            <Field id="join-link" text="LinkedIn profile or link to your CV">
              <input id="join-link" name="link" type="url" inputMode="url" placeholder="https://" className="field" />
            </Field>
          </div>
        </div>
      )}

      <Field id={`${kind}-message`} text={kind === "join" ? "Tell us about your experience" : "How can we help?"} required={kind === "contact"}>
        <textarea id={`${kind}-message`} name="message" rows={5} required={kind === "contact"} className="field resize-y" />
      </Field>

      <label className="flex items-start gap-3 text-small text-ink-soft">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 size-4 accent-violet" />
        <span>
          I agree to AfroFutureTech Global storing these details to respond to me, as set out in the{" "}
          <Link href="/privacy-policy" className="link-ink">
            privacy policy
          </Link>
          {kind === "join" && (
            <>
              {" "}
              and{" "}
              <Link href="/terms" className="link-ink">
                terms
              </Link>
            </>
          )}
          .
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={sending} className="btn btn-violet disabled:opacity-60">
          {sending ? "Sending" : kind === "join" ? "Join the network" : "Send enquiry"}
        </button>
        <p className="text-small text-ink-soft">
          Or email{" "}
          <a href={`mailto:${fallbackEmail}`} className="link-ink">
            {fallbackEmail}
          </a>
        </p>
      </div>

      {(status.state === "fallback" || status.state === "error") && (
        <p role="alert" className="border-l-2 border-magenta-ink pl-4 text-small">
          {status.message ?? "We could not send that from here."} Please email{" "}
          <a href={`mailto:${fallbackEmail}`} className="link-ink font-semibold">
            {fallbackEmail}
          </a>{" "}
          and we will reply directly.
        </p>
      )}
    </form>
  );
}
