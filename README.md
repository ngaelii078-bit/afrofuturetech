# AfroFutureTech Global website

One site replacing **womenintech.africa** (AfroFuture Tech, Johannesburg) and **afrofutureglobal.tech** (Afro Future Global UK, London).
Next.js 16 (App Router, Cache Components) + Tailwind 4 + GSAP + Lenis. Design decisions: `../TASTE.md`. Source content audit: `../_source/CONTENT-INVENTORY.md`.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | File |
|---|---|
| Every word on the site (team, services, offices, copy) | `src/content/site.ts` |
| Colours, type sizes, motion (design tokens) | `src/app/globals.css` (`@theme`) |
| Front page | `src/app/page.tsx` |
| London / Johannesburg desks (signature) | `src/components/CityDesks.tsx` |
| Old-site URL redirects | `next.config.ts` + `legacy` on each service in `site.ts` |
| Form handler (contact, join, mailing list) | `src/app/api/enquiry/route.ts` |
| Portraits, halftones, logo lockup, icons | `node scripts/prepare-assets.mjs` (reads `../_source/images`) |

Team order is the order of the `team` array: founder first, then by seniority.

## Forms: turn on email delivery

Forms work without setup but show the team's email address instead of sending. To deliver to an inbox, set these on the host:

```
RESEND_API_KEY=re_...                       # resend.com, free tier is enough
ENQUIRY_TO=info@womenintech.africa          # comma separated for several
ENQUIRY_FROM="AfroFutureTech Global <web@afrofutureglobal.tech>"   # domain verified in Resend
NEXT_PUBLIC_SITE_URL=https://afrofutureglobal.tech
```

## AI assistant and WhatsApp button

Both float bottom right on every page (`src/components/FloatingActions.tsx`).

- **WhatsApp** opens a chat with `+44 7831 382113` (the London mobile) with a starter message. Change `WHATSAPP_NUMBER` at the top of the file if the client wants another number on WhatsApp Business.
- **AI assistant** answers questions about the business only. The route is `src/app/api/assistant/route.ts`.
  - **Built-in answers** (`src/lib/assistant-answers.ts`) are written from `src/content/site.ts`, so they update with the content. They cover services, each of the 12 services, trips, joining the network, the founder and each director, offices and contacts, credentials, clients, prices and countries. The four suggested questions always use them, so they are instant, exact and free.
  - **Claude** answers everything else once `ANTHROPIC_API_KEY=sk-ant-...` is set on the host (console.anthropic.com, set a monthly spend limit there). Its brief is built the same way (`src/lib/assistant-knowledge.ts`). Without a key, the built-in answers handle every question and point to the team when they can't.
  - Model: Claude Opus 5.5 (`claude-opus-5-5`) at low effort for quick chat replies. The brief is prompt-cached, so repeat questions only pay full price for the new message. Server-side refusal fallback is on.
  - Guard rails: same-origin only, 20 messages per visitor per 10 minutes, last 12 messages kept, 1,500 characters per message, replies capped at 2,048 tokens. Nothing is stored.
  - The rate limit is in memory per server instance. If traffic grows, put a shared store (Upstash or Vercel KV) in front.

## Going live (replacing both old sites)

1. Deploy this folder to Vercel (or any Node host).
2. Point the main domain (recommended: `afrofutureglobal.tech`) at it.
3. Point `womenintech.africa` at the **same** deployment as a redirect domain (Vercel: Domains, add, "Redirect to afrofutureglobal.tech", keep the path). The redirects in `next.config.ts` then send every old page to its new home with a 308.
4. Do **not** touch the MX records: the team's `@womenintech.africa` email must keep working.
5. Submit `https://afrofutureglobal.tech/sitemap.xml` in Google Search Console for both domains, and use the Change of Address tool on the old one.

## Waiting on the client

- Confirm team order and that Carole Mumba is the Johannesburg contact on the front page.
- Approve the rewritten copy for Training, Technology Integration, and Administrative and Project Support (`draft: true` in `site.ts`; old pages were lorem ipsum).
- Short bios for Jean, Zeona, Carole and Khanyisa.
- Confirm the SA phone number (+27 10 593 4978 used; the old About page also showed "+27 880 6261").
- Company registration numbers for the footer and terms (ECT Act section 43 for the SA company; Companies Act for the UK one).
- Legal review of `/terms` and `/privacy-policy`.
- Whether the old Member Login was used. It is replaced by the Join the network form.
- Real photos from the Oracle, EY and Johnson & Johnson sessions, if any exist.
- Which number should be on WhatsApp (the London mobile is used now; the Johannesburg number is a landline).
- An Anthropic account and API key for the AI assistant, with a spend limit.
