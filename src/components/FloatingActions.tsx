"use client";
// Floating actions, bottom right on every page: WhatsApp the team, and the AI assistant.
import Image from "next/image";
import Link from "next/link";
import { FormEvent, Fragment, ReactNode, useEffect, useRef, useState } from "react";

// kept here, not in lib/assistant-knowledge, so the full brief never ships to the browser
const ASSISTANT_GREETING =
  "Hello! I'm the AfroFutureTech Global assistant. Ask me about our services, our team in London and Johannesburg, trade trips, or joining our specialist network.";
const ASSISTANT_SUGGESTIONS = [
  "What services do you offer?",
  "Do you organise trips between the UK and Africa?",
  "How do I join your IT specialist network?",
  "Who is your founder?",
];

// London mobile from the site content. Confirm with the client that this number is on WhatsApp.
const WHATSAPP_NUMBER = "447831382113";
const WHATSAPP_TEXT = "Hello AfroFutureTech Global, I'd like to find out more about working with you.";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;

// WhatsApp glyph from Simple Icons (CC0 1.0)
const WA_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

type Msg = { role: "user" | "assistant"; content: string };

// only shown if the connection fails
const FALLBACK_REPLY =
  "Sorry, I couldn't connect just now. Please try again, or email [info@womenintech.africa](mailto:info@womenintech.africa), call +44 7831 382113, or message us on WhatsApp and a person will reply.";

// Small, safe markdown: [links](...), **bold**, "- " lists and line breaks. No raw HTML.
function inline(s: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1]) {
      const href = m[2];
      if (href.startsWith("/")) {
        out.push(
          <Link key={`${key}-${i++}`} href={href} className="link-ink font-semibold text-violet">
            {m[1]}
          </Link>
        );
      } else if (/^(https?:|mailto:|tel:)/.test(href)) {
        out.push(
          <a key={`${key}-${i++}`} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="link-ink font-semibold text-violet">
            {m[1]}
          </a>
        );
      } else out.push(m[1]);
    } else if (m[3]) {
      out.push(<strong key={`${key}-${i++}`}>{m[3]}</strong>);
    }
    last = re.lastIndex;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

// while a reply is still arriving, hold back a half-written [link](...) or **bold** so the raw
// markdown never flashes up
function settled(text: string) {
  let t = text.replace(/\[[^\]\n]*(\]\([^)\n]*)?$/, "");
  if ((t.match(/\*\*/g)?.length ?? 0) % 2) t = t.slice(0, t.lastIndexOf("**"));
  return t;
}

function Rich({ text, live = false }: { text: string; live?: boolean }) {
  const blocks = (live ? settled(text) : text).split(/\n{2,}/);
  return (
    <>
      {blocks.map((b, bi) => {
        const rows = b.split("\n");
        if (rows.every((r) => /^\s*[-*•]\s+/.test(r))) {
          return (
            <ul key={bi} className="my-1.5 list-disc space-y-1 pl-5 marker:text-magenta">
              {rows.map((r, ri) => (
                <li key={ri}>{inline(r.replace(/^\s*[-*•]\s+/, ""), `${bi}-${ri}`)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bi} className={bi ? "mt-2" : ""}>
            {rows.map((r, ri) => (
              <Fragment key={ri}>
                {ri > 0 && <br />}
                {inline(r, `${bi}-${ri}`)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </>
  );
}

function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2.5c.4 3.9 1.9 6.1 6.5 7.3-4.6 1.2-6.1 3.4-6.5 7.3-.4-3.9-1.9-6.1-6.5-7.3 4.6-1.2 6.1-3.4 6.5-7.3Z" />
      <path d="M19 15.5c.2 1.7.8 2.6 2.7 3.1-1.9.5-2.5 1.4-2.7 3.1-.2-1.7-.8-2.6-2.7-3.1 1.9-.5 2.5-1.4 2.7-3.1Z" />
    </svg>
  );
}

function ChatIcon({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.3 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5Z" />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth="2.6" />
    </svg>
  );
}

function Cross({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

// the brand glyph in a white disc: the assistant's face in the chat
function Avatar({ size = "size-7", ai = false }: { size?: string; ai?: boolean }) {
  return (
    <span className={`relative grid shrink-0 place-items-center rounded-full bg-white ring-1 ring-violet/10 ${size}`}>
      <Image src="/brand/glyph.png" alt="" width={343} height={400} unoptimized className="h-[58%] w-auto" />
      {ai && (
        <span className="absolute -bottom-0.5 -right-0.5 grid size-4.5 place-items-center rounded-full bg-magenta-ink text-white ring-2 ring-white">
          <Sparkle className="size-2.5" />
        </span>
      )}
    </span>
  );
}

export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    const history: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const write = (fn: (prev: string) => string) =>
      setMsgs((cur) => {
        const next = cur.slice();
        next[next.length - 1] = { role: "assistant", content: fn(next[next.length - 1].content) };
        return next;
      });
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: ctrl.signal,
      });
      if (!res.ok && res.status !== 429) {
        write(() => FALLBACK_REPLY);
      } else if (!res.body) {
        write(() => FALLBACK_REPLY);
      } else {
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = dec.decode(value, { stream: true });
          write((prev) => prev + chunk);
        }
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") write((prev) => prev || FALLBACK_REPLY);
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  const bubble = "rounded-[20px] px-4 py-2.5 leading-relaxed";

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3.5 md:bottom-6 md:right-6">
      {open && (
        <section
          role="dialog"
          aria-label="AfroFutureTech Global assistant"
          className="panel-in pointer-events-auto flex h-[min(74dvh,38rem)] w-[min(calc(100vw-2rem),25rem)] flex-col overflow-hidden rounded-[16px] bg-white shadow-[0_40px_90px_-30px_rgb(35_18_58_/_0.65),0_0_0_1px_rgb(90_44_135_/_0.08)]"
        >
          <header className="bg-violet-deep px-4 py-4 text-white">
            <div className="flex items-center gap-3">
              <Avatar size="size-11" ai />
              <div className="min-w-0 flex-1">
                <p className="text-[1.0625rem] font-semibold leading-tight">AfroFutureTech assistant</p>
                <p className="mt-0.5 text-[0.75rem] leading-tight text-white/75">AI assistant · London &amp; Johannesburg</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="grid size-9 place-items-center rounded-full bg-white/10 ring-1 ring-white/25 transition-colors hover:bg-white/25"
              >
                <Cross className="size-4" />
              </button>
            </div>
          </header>

          <div
            ref={listRef}
            data-lenis-prevent
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto overscroll-contain bg-paper px-4 py-5 text-small"
          >
            <div className="flex items-end gap-2">
              <Avatar />
              <div data-msg="assistant" className={`${bubble} max-w-[85%] rounded-bl-md bg-white text-ink shadow-[0_8px_20px_-14px_rgb(35_18_58_/_0.4)] ring-1 ring-violet/10`}>
                {ASSISTANT_GREETING}
              </div>
            </div>

            {msgs.length === 0 && (
              <div className="pl-9 pt-1">
                <p className="mb-2 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-soft">Popular questions</p>
                <div className="space-y-2">
                  {ASSISTANT_SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      data-suggestion
                      onClick={() => ask(s)}
                      className="group flex w-full items-center justify-between gap-3 rounded-2xl bg-white px-3.5 py-2.5 text-left text-[0.8125rem] font-medium text-violet ring-1 ring-violet/15 transition-all duration-300 hover:-translate-y-px hover:bg-violet hover:text-white hover:ring-violet"
                    >
                      {s}
                      <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {msgs.map((m, i) =>
              m.role === "user" ? (
                <div
                  key={i}
                  data-msg="user"
                  className={`${bubble} ml-auto w-fit max-w-[82%] rounded-br-md bg-violet text-white`}
                >
                  {m.content}
                </div>
              ) : (
                <div key={i} className="flex items-end gap-2">
                  <Avatar />
                  <div data-msg="assistant" className={`${bubble} max-w-[85%] rounded-bl-md bg-white text-ink shadow-[0_8px_20px_-14px_rgb(35_18_58_/_0.4)] ring-1 ring-violet/10`}>
                    {m.content ? (
                      <Rich text={m.content} live={busy && i === msgs.length - 1} />
                    ) : (
                      <span className="flex h-5 items-center gap-1" aria-label="Typing">
                        <span className="size-1.5 animate-bounce rounded-full bg-violet-mid [animation-delay:-0.24s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-violet-mid [animation-delay:-0.12s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-violet-mid" />
                      </span>
                    )}
                  </div>
                </div>
              )
            )}
          </div>

          <form onSubmit={onSubmit} className="bg-white px-3.5 pb-3 pt-3 shadow-[0_-1px_0_rgb(35_18_58_/_0.06)]">
            <div className="flex items-center gap-2 rounded-full bg-paper py-1.5 pl-4 pr-1.5 ring-1 ring-violet/10 transition-shadow focus-within:bg-white focus-within:ring-2 focus-within:ring-violet/40">
              <label htmlFor="assistant-input" className="sr-only">
                Ask a question
              </label>
              <textarea
                ref={inputRef}
                id="assistant-input"
                rows={1}
                value={input}
                maxLength={1500}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    ask(input);
                  }
                }}
                placeholder="Ask about our services, team, trips…"
                className="chat-input h-6 flex-1 resize-none bg-transparent py-0.5 text-small leading-5 text-ink placeholder:text-ink-soft/70"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send"
                className="grid size-9 shrink-0 place-items-center rounded-full bg-violet text-white transition-colors duration-300 hover:bg-violet-deep disabled:bg-violet-mid/50"
              >
                <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
                </svg>
              </button>
            </div>
            <p className="mt-2 text-center text-[0.6875rem] leading-snug text-ink-soft">
              AI answers can be wrong. For anything important,{" "}
              <Link href="/contact-us" className="link-ink" onClick={() => setOpen(false)}>
                contact the team
              </Link>
              .
            </p>
          </form>
        </section>
      )}

      {/* plain, static buttons: flat colour, thin white edge, colour change on hover only */}
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener"
          aria-label="Chat with us on WhatsApp"
          className="grid size-12 place-items-center rounded-full bg-whatsapp text-white shadow-[0_6px_16px_rgb(0_0_0_/_0.18)] ring-2 ring-white transition-colors hover:bg-[#1fb757] md:size-14"
        >
          <svg aria-hidden viewBox="0 0 24 24" className="size-6 md:size-7" fill="currentColor">
            <path d={WA_PATH} />
          </svg>
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close the chat" : "Open the chat assistant"}
          className="flex size-12 items-center justify-center gap-2 rounded-full bg-violet text-white shadow-[0_6px_16px_rgb(0_0_0_/_0.18)] ring-2 ring-white transition-colors hover:bg-violet-deep md:h-14 md:w-auto md:px-5"
        >
          {open ? <Cross className="size-5" /> : <ChatIcon className="size-6" />}
          <span className="hidden text-[0.9375rem] font-semibold md:inline">{open ? "Close" : "Ask us"}</span>
        </button>
      </div>
    </div>
  );
}
