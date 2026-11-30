// Receives contact, join-the-network and mailing-list submissions and emails them to the team.
// Delivery uses Resend's HTTP API when RESEND_API_KEY is set. Without it the route answers
// with { fallback: true } and the form shows the team's email address instead, so nothing
// silently disappears.
//
// Env:
//   RESEND_API_KEY   Resend key (https://resend.com)
//   ENQUIRY_TO       inbox(es), comma separated. Default info@womenintech.africa
//   ENQUIRY_FROM     verified sender, e.g. "AfroFutureTech Global <web@afrofutureglobal.tech>"

type Kind = "contact" | "join" | "subscribe";

const LABELS: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  organisation: "Organisation",
  iam: "I am",
  hear: "Heard about us via",
  country: "Country",
  area: "Main expertise",
  years: "Years of experience",
  availability: "Availability",
  link: "LinkedIn / CV",
  message: "Message",
};

const SUBJECT: Record<Kind, string> = {
  contact: "New enquiry from the website",
  join: "New network registration from the website",
  subscribe: "New mailing list sign-up",
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "That form did not arrive in one piece." }, { status: 400 });
  }

  const kind = body.kind as Kind;
  if (!["contact", "join", "subscribe"].includes(kind)) {
    return Response.json({ ok: false, error: "Unknown form." }, { status: 400 });
  }

  // honeypot: pretend success so bots learn nothing
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const fields: Record<string, string> = {};
  for (const key of Object.keys(LABELS)) {
    const v = body[key];
    if (typeof v === "string" && v.trim()) fields[key] = v.trim().slice(0, key === "message" ? 5000 : 300);
  }

  const email = fields.email ?? "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "Please check the email address." }, { status: 422 });
  }
  if (kind !== "subscribe" && !fields.name) {
    return Response.json({ ok: false, error: "Please add your name." }, { status: 422 });
  }
  if (body.consent !== "yes") {
    return Response.json({ ok: false, error: "Please tick the consent box." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return Response.json({ ok: false, fallback: true }, { status: 503 });
  }

  const to = (process.env.ENQUIRY_TO ?? "info@womenintech.africa").split(",").map((s) => s.trim());
  const from = process.env.ENQUIRY_FROM ?? "AfroFutureTech Global <onboarding@resend.dev>";
  const rows = Object.entries(fields)
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#4b4452;vertical-align:top">${LABELS[k]}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("");
  const text = Object.entries(fields)
    .map(([k, v]) => `${LABELS[k]}: ${v}`)
    .join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      reply_to: email,
      subject: `${SUBJECT[kind]}${fields.name ? `: ${fields.name}` : ""}`,
      html: `<h2 style="font-family:Georgia,serif">${SUBJECT[kind]}</h2><table style="font-family:Georgia,serif;font-size:15px">${rows}</table>`,
      text,
    }),
  });

  if (!res.ok) {
    return Response.json({ ok: false, fallback: true }, { status: 502 });
  }
  return Response.json({ ok: true });
}
