// The website's AI assistant. Streams Claude's reply as plain text to the chat widget.
//
// The suggested questions always get the built-in answers (lib/assistant-answers.ts): instant,
// exact and free. Anything else goes to Claude when ANTHROPIC_API_KEY (or another credential the
// SDK resolves) is set; without one, the built-in answers cover it as best they can.
//
// Public endpoint, so: same-origin only, a per-visitor rate limit, short history, capped
// message length and a max_tokens cap. The business brief is the cached prefix of every call.
import Anthropic from "@anthropic-ai/sdk";
import { LOCAL_FALLBACK, localAnswer } from "@/lib/assistant-answers";
import { ASSISTANT_SYSTEM_PROMPT } from "@/lib/assistant-knowledge";

const MODEL = "claude-opus-5-5";
const MAX_TURNS = 12; // messages kept from the conversation
const MAX_CHARS = 1500; // per message
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 20; // messages per visitor per window

const CONTACT_LINE =
  "You can email info@womenintech.africa, call +44 7831 382113 (London) or +27 10 593 4978 (Johannesburg), or message us on WhatsApp.";

// Best effort: per server instance. Put a shared store (e.g. Upstash, Vercel KV) in front if
// traffic grows.
const hits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
  }
  return recent.length > RATE_MAX;
}

let client: Anthropic | null = null;
const getClient = () => (client ??= new Anthropic());

const text = (body: string, status = 200) =>
  new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

// a built-in answer, sent a few words at a time so it types out like a live reply
function typed(body: string) {
  const parts = body.match(/\S+\s*/g) ?? [body];
  const encoder = new TextEncoder();
  let i = 0;
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      await new Promise((r) => setTimeout(r, i === 0 ? 450 : 22));
      if (i >= parts.length) {
        controller.close();
        return;
      }
      controller.enqueue(encoder.encode(parts.slice(i, i + 3).join("")));
      i += 3;
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

export async function POST(request: Request) {
  // only the website itself may call this
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return text("Forbidden", 403);
    } catch {
      return text("Forbidden", 403);
    }
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || request.headers.get("x-real-ip") || "local";
  if (limited(ip)) {
    return text(`You have sent a lot of messages in a short time. Please try again in a few minutes. ${CONTACT_LINE}`, 429);
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return text("Bad request", 400);
  }
  const list = (raw as { messages?: unknown })?.messages;
  if (!Array.isArray(list)) return text("Bad request", 400);

  // clean the history: user/assistant turns only, strings only, trimmed and capped,
  // starting with a user turn and ending with one
  const messages: Anthropic.Beta.BetaMessageParam[] = [];
  for (const m of list.slice(-MAX_TURNS)) {
    const role = (m as { role?: unknown })?.role;
    const content = (m as { content?: unknown })?.content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") continue;
    const clean = content.trim().slice(0, MAX_CHARS);
    if (!clean) continue;
    if (messages.length === 0 && role !== "user") continue;
    messages.push({ role, content: clean });
  }
  if (messages.length === 0 || messages[messages.length - 1].role !== "user") return text("Bad request", 400);

  const local = localAnswer(messages[messages.length - 1].content as string);
  const hasKey = Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
  if (local?.exact || !hasKey) return typed(local?.answer ?? LOCAL_FALLBACK);

  const stream = getClient().beta.messages.stream({
    model: MODEL,
    max_tokens: 2048, // short chat answers; caps cost on a public endpoint
    output_config: { effort: "low" }, // chat: quick, consolidated replies
    // if a safety classifier declines, the API retries on a suitable model in the same call
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: ASSISTANT_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
    messages,
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (s: string) => controller.enqueue(encoder.encode(s));
      let wrote = false;
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send(event.delta.text);
            wrote = true;
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") {
          send(`${wrote ? "\n\n" : ""}I can't help with that one here. ${CONTACT_LINE}`);
        } else if (final.stop_reason === "max_tokens") {
          send("…");
        }
      } catch (err) {
        const prefix = wrote ? "\n\n" : "";
        if (err instanceof Anthropic.RateLimitError || err instanceof Anthropic.InternalServerError) {
          send(`${prefix}The assistant is busy right now. Please try again in a moment. ${CONTACT_LINE}`);
        } else if (err instanceof Anthropic.AuthenticationError || err instanceof Anthropic.PermissionDeniedError) {
          console.error("assistant: credential problem", err.status);
          send(`${prefix}The assistant is unavailable at the moment. ${CONTACT_LINE}`);
        } else if (err instanceof Anthropic.APIError) {
          console.error("assistant: API error", err.status, err.message);
          send(`${prefix}Something went wrong on our side. ${CONTACT_LINE}`);
        } else {
          console.error("assistant: stream error", err);
          send(`${prefix}The connection dropped. Please try again. ${CONTACT_LINE}`);
        }
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}
