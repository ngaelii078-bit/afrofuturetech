// Built-in answers for the website assistant, written from src/content/site.ts so they always
// match the site. Used for the suggested questions (instant and exact, even with an API key)
// and for every question while no ANTHROPIC_API_KEY is set. Server only: imported by the route.
import { credentials, desks, getPerson, join, offices, operations, record, services, servicesByDesk, site, story, team } from "@/content/site";

const london = offices.find((o) => o.key === "london")!;
const joburg = offices.find((o) => o.key === "johannesburg")!;
const mail = (e: string) => `[${e}](mailto:${e})`;
const tel = (o: typeof london) => `[${o.phone}](${o.phoneHref})`;
const svc = (slug: string) => {
  const s = services.find((x) => x.slug === slug)!;
  return `[${s.title}](/services/${s.slug})`;
};
const listJoin = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`);
const founder = team[0];

const A = {
  greeting:
    "Hello! How can I help? You can ask me about our services, our team, trips between the UK and Africa, joining our specialist network, or how to reach us.",

  thanks: "You're welcome! If there's anything else, just ask, or reach the team on [Contact us](/contact-us).",

  services: [
    "We work across four areas:",
    desks.map((d) => `- **${d.title}**: ${servicesByDesk(d.key).map((s) => `[${s.title}](/services/${s.slug})`).join(", ")}`).join("\n"),
    "See the details on [What we do](/services), or [start an enquiry](/contact-us) and tell us what you need.",
  ].join("\n\n"),

  trips: [
    "Yes. We coordinate business and investment trips between the UK and a range of African markets, with a particular focus on the African diaspora in the UK.",
    `Alongside the trips we run business exchanges, innovation programmes and networking events that connect UK and African entrepreneurs. Read more on ${svc("investment-and-growth")} and [UK and Africa](/uk-and-africa).`,
    `For upcoming trips and dates, contact our London office on ${mail(london.email)} or ${tel(london)}.`,
  ].join("\n\n"),

  join: [
    `${join.intro.replace("We have a growing need", "We're always looking")}`,
    `**How to join:** register on the [Join the network](/join) page, or email your full CV with your experience, qualifications and availability to ${mail(site.email)}.`,
    // several areas already contain "and", so they are separated with semicolons
    `Areas we look for: ${join.areas
      .filter((a) => a !== "Other")
      .map((a) => a.toLowerCase())
      .join("; ")}.`,
  ].join("\n\n"),

  founder: [
    `Our founder is **${founder.name}**, ${founder.role}, based in ${founder.base}. Jean founded AfroFuture Tech in South Africa and is Director of Afro Future Global UK, advising the businesses we work with and leading the partnership between our London and Johannesburg offices.`,
    `AfroFuture Tech has delivered entrepreneurship and innovation programmes across Africa since ${site.founded}, including work with EY (Ernst & Young).`,
    `Read [Jean's profile](/team/${founder.slug}) or email ${mail(founder.email)}.`,
  ].join("\n\n"),

  team: [
    "Our leadership team, founder first:",
    team.map((p) => `- [${p.name}](/team/${p.slug}), ${p.role}${p.base ? ` (${p.base})` : ""}`).join("\n"),
    "Meet them on [About us](/about-us#leadership).",
  ].join("\n\n"),

  contact: [
    "You can reach us in either office:",
    [
      `- **London** (${london.entity}): ${tel(london)}, ${mail(london.email)}. Contact: ${getPerson(london.contactSlug)?.name}.`,
      `- **Johannesburg** (${joburg.entity}): ${joburg.address.slice(0, 2).join(", ")}. ${tel(joburg)}, ${mail(joburg.email)}. Contact: ${getPerson(joburg.contactSlug)?.name}.`,
    ].join("\n"),
    "You can also message us on WhatsApp with the green button, or send an enquiry on [Contact us](/contact-us).",
  ].join("\n\n"),

  credentials: [
    `We are a **B-BBEE Level 1** contributor, and **Women Owned**, ${credentials[0].text.charAt(0).toLowerCase() + credentials[0].text.slice(1)}`,
    "We have more than 20 years of experience working with Africa's diverse suppliers: women, youth and people with disabilities.",
    "See [our record](/about-us#programmes).",
  ].join("\n\n"),

  clients: [
    "Organisations we have worked with include:",
    record.map((r) => `- **${r.name}**: ${r.what}`).join("\n"),
    "More on [About us](/about-us#programmes).",
  ].join("\n\n"),

  about: [
    site.description,
    `${story.lead} We work hand in hand with our sister organisation, AfroFuture Tech in South Africa, which has run entrepreneurship and innovation programmes across Africa since ${site.founded}.`,
    "Read our story on [About us](/about-us).",
  ].join("\n\n"),

  prices: `Every project is shaped around what you need, so we don't publish prices on the website. Tell us what you're looking for on [Contact us](/contact-us), or call ${tel(london)} (London) or ${tel(joburg)} (Johannesburg), and the team will get back to you.`,

  countries: [
    `We currently operate mainly in the ${listJoin(operations.countries.list)}, through our offices in London and Johannesburg. Our trips and programmes connect the UK with a range of African markets.`,
    "As the business grows we plan to expand our partnerships to more African and European countries. If you have a project elsewhere, [tell us about it](/contact-us).",
  ].join("\n\n"),
};

export const LOCAL_FALLBACK = [
  "I don't have a ready answer for that one. I can help with our services, our team, trips between the UK and Africa, joining our specialist network, our credentials, or how to reach us.",
  `For anything else, email ${mail(site.email)}, call ${tel(london)}, or message us on WhatsApp and a person will reply.`,
].join("\n\n");

function serviceAnswer(slug: string) {
  const s = services.find((x) => x.slug === slug)!;
  const desk = desks.find((d) => d.key === s.desk)!;
  const lines = [`**${s.title}** (${desk.title}): ${s.summary}`];
  if (s.points?.length) lines.push(s.points.slice(0, 4).map((p) => `- ${p.title ?? p.text}`).join("\n"));
  else if (s.body[0] && s.body[0] !== s.summary) lines.push(s.body[0]);
  lines.push(`Read more on [${s.title}](/services/${s.slug}), or [contact us](/contact-us) to talk it through.`);
  return lines.join("\n\n");
}

function personAnswer(slug: string) {
  const p = getPerson(slug)!;
  const first = p.name.split(" ")[0];
  const lc = p.summary.charAt(0).toLowerCase() + p.summary.slice(1);
  // summaries start either with a verb ("Leads ...") or a description ("Cloud infrastructure engineer ...")
  const line = /^[A-Z][a-z]+s\b/.test(p.summary) ? `${first} ${lc}` : `${first} is a ${lc}`;
  const more = p.bio?.[0] ? `\n\n${p.bio[0]}` : "";
  return `**${p.name}** is our ${p.role}${p.base ? `, based in ${p.base}` : ""}. ${line}${more}\n\nSee [the full profile](/team/${p.slug}) or email ${mail(p.email)}.`;
}

type Topic = { answer: string; keys: [RegExp, number][] };

const w = (re: RegExp, weight = 1): [RegExp, number] => [re, weight];

// Ordered: on a tie, the earlier topic wins.
const topics: Topic[] = [
  { answer: A.thanks, keys: [w(/^(thanks|thank you|cheers|ta|great thanks|ok thanks)\b/, 3)] },
  { answer: A.prices, keys: [w(/\b(price|prices|pricing|cost|costs|fee|fees|charge|charges|rates?|budget|afford|expensive)\b/, 2), w(/\bhow much\b/, 2), w(/\bquote\b/)] },
  { answer: A.join, keys: [w(/\bjoin\b/, 2), w(/\bnetwork\b/), w(/\bspecialists?\b/), w(/\bregist(er|ration)\b/), w(/\bcv\b/, 2), w(/\bfreelanc/), w(/\bcontractors?\b/), w(/\b(jobs?|careers?|vacanc(y|ies)|hiring|recruit)/, 2), w(/\bwork for you\b/, 2), w(/\bapply\b/)] },
  { answer: A.trips, keys: [w(/\btrips?\b/, 2), w(/\btravel/, 2), w(/\bdelegations?\b/, 2), w(/\b(trade|business) missions?\b/, 2), w(/\bdiaspora\b/, 2), w(/\btours?\b/), w(/\binvest(ment|ors?|ing)?\b/)] },
  { answer: A.founder, keys: [w(/\bfound(er|ers|ed)\b/, 2), w(/\b(ceo|owner|boss|chawapiwa)\b/, 2), w(/\bjean\b/, 2), w(/\bwho (started|runs|owns|leads|created)\b/, 2)] },
  { answer: personAnswer("tulani-pama"), keys: [w(/\btulani\b/, 3), w(/\bco.?founder\b/, 2), w(/\bhead of tech/, 2)] },
  { answer: personAnswer("zeona-jacobs"), keys: [w(/\bzeona\b/, 3)] },
  { answer: personAnswer("carole-mumba"), keys: [w(/\bcarole\b/, 3)] },
  { answer: personAnswer("khanyisa-pama"), keys: [w(/\bkhanyisa\b/, 3)] },
  { answer: A.team, keys: [w(/\bteam\b/, 2), w(/\bdirectors?\b/, 2), w(/\bstaff\b/, 2), w(/\bleadership\b/, 2), w(/\bemployees?\b/), w(/\bwho works\b/, 2), w(/\bpama\b/)] },
  { answer: A.credentials, keys: [w(/\bb.?bbee\b|\bbbbee\b|\bbee\b/, 3), w(/\blevel (1|one)\b/, 2), w(/\bcertified\b/, 2), w(/\bwomen.owned\b/, 3), w(/\b(weconnect|wbenc)\b/, 2), w(/\baccredit/, 2), w(/\bcredentials?\b/, 2), w(/\bblack.owned\b/, 2)] },
  { answer: A.clients, keys: [w(/\bclients?\b/, 2), w(/\bworked with\b/, 2), w(/\btrack record\b/, 2), w(/\b(ey|ernst|johnson|oracle|basf)\b/, 2), w(/\bcase stud/, 2), w(/\bexperience\b/), w(/\bportfolio\b/)] },
  { answer: A.countries, keys: [w(/\bcountr(y|ies)\b/, 2), w(/\boperate\b/, 2), w(/\b(nigeria|kenya|ghana|zimbabwe|zambia|rwanda|uganda|tanzania|botswana|namibia|egypt|morocco|europe|usa|america)\b/, 2)] },
  { answer: serviceAnswer("youth-certification"), keys: [w(/\byouth\b/, 2), w(/\byoung people\b/, 2), w(/\bdisabilit/, 2), w(/\bcertification\b/)] },
  { answer: serviceAnswer("client-training"), keys: [w(/\bclient training\b/, 3), w(/\bsmmes?\b/, 2), w(/\bafrica app\b/, 3)] },
  { answer: serviceAnswer("training"), keys: [w(/\btraining\b/, 2), w(/\btrain\b/), w(/\b(workshops?|courses?|sessions?)\b/)] },
  { answer: serviceAnswer("entrepreneurial-development"), keys: [w(/\bentrepreneur/, 2), w(/\bmentor/, 2), w(/\bcoach/, 2), w(/\bstart.?ups?\b/, 2), w(/\bsmall business/, 2), w(/\bgrants?\b/, 2), w(/\bvirtual assist/, 2)] },
  { answer: serviceAnswer("technology-integration"), keys: [w(/\bintegrat/, 2), w(/\bcloud\b/, 2), w(/\b(aws|azure|google cloud)\b/, 2), w(/\bimplement/), w(/\bsoftware\b/), w(/\bit support\b/, 2), w(/\bdigital transform/, 2), w(/\bcyber|security\b/)] },
  { answer: serviceAnswer("sourcing-innovative-technology"), keys: [w(/\bsourc(e|ing)\b/, 2), w(/\b3d\b/, 3), w(/\bprinting\b/, 2), w(/\bsdgs?\b|sustainable development/, 2)] },
  { answer: serviceAnswer("innovation-and-technology"), keys: [w(/\binnovat/, 2), w(/\btechnology\b/), w(/\btech\b/)] },
  { answer: serviceAnswer("collaborative-partnerships"), keys: [w(/\bsupplier diversity\b/, 3), w(/\bsuppliers?\b/, 2), w(/\besg\b/, 2), w(/\bscorecards?\b/, 2), w(/\bpartnerships?\b/, 2), w(/\bprocurement\b/, 2), w(/\bcorporates?\b/)] },
  { answer: serviceAnswer("administrative-and-project-support"), keys: [w(/\badmin/, 2), w(/\bproject (support|management|coordination)\b/, 2), w(/\bpaperwork\b/, 2), w(/\breporting\b/)] },
  { answer: serviceAnswer("cross-border-exchange"), keys: [w(/\bexchanges?\b/, 2), w(/\bcross.?border\b/, 2), w(/\bmarket entry\b/, 2), w(/\bexpand(ing)? (to|into)\b/, 2)] },
  { answer: serviceAnswer("networking-events"), keys: [w(/\bevents?\b/, 2), w(/\bnetworking\b/, 2), w(/\b(conferences?|webinars?|gig economy)\b/, 2)] },
  { answer: A.services, keys: [w(/\bservices?\b/, 2), w(/\boffer(s|ing)?\b/), w(/\bwhat (do|can) you (do|help|offer)\b/, 2), w(/\bhelp (me|my|us|with)\b/), w(/\bprovide\b/), w(/\bsolutions?\b/)] },
  { answer: A.contact, keys: [w(/\bcontact\b/, 2), w(/\bemail\b/, 2), w(/\b(phone|telephone|number|call)\b/, 2), w(/\bwhatsapp\b/, 2), w(/\baddress\b/, 2), w(/\boffices?\b/, 2), w(/\b(reach|speak|talk) to\b/, 2), w(/\bwork with (you|us)\b/, 2), w(/\benquir/, 2),w(/\b(human|real person|someone)\b/), w(/\b(where|located|location|based)\b/), w(/\b(meeting|appointment|book)\b/), w(/\b(london|johannesburg|joburg|jozi|rosebank)\b/, 0.5)] },
  { answer: A.about, keys: [w(/\bwho (are|is) (you|afro)/, 2), w(/\bwhat is (this|afro|the company|your company)/, 2), w(/\babout (you|the company|afro|your company)\b/, 2), w(/\b(mission|vision|values|story|history|purpose)\b/, 2), w(/\bbeliev/), w(/\bwomen in tech\b/, 2), w(/\bwhat do you do\b/)] },
  { answer: A.greeting, keys: [w(/^(hi|hello|hey|hiya|howzit|sawubona|molo|good (morning|afternoon|evening)|yo)\b/, 1)] },
];

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9'+&.\- ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

// the four suggestion chips in the widget, answered word for word
const exact = new Map<string, string>([
  [norm("What services do you offer?"), A.services],
  [norm("Do you organise trips between the UK and Africa?"), A.trips],
  [norm("How do I join your IT specialist network?"), A.join],
  [norm("Who is your founder?"), A.founder],
]);

/** The built-in answer for a question: `exact` when it is one of the suggested questions. */
export function localAnswer(question: string): { answer: string; exact: boolean } | null {
  const q = norm(question);
  const hit = exact.get(q);
  if (hit) return { answer: hit, exact: true };
  let best: Topic | null = null;
  let bestScore = 0;
  for (const t of topics) {
    let score = 0;
    for (const [re, weight] of t.keys) if (re.test(q)) score += weight;
    if (score > bestScore) {
      best = t;
      bestScore = score;
    }
  }
  // a lone place name is not enough to go on
  return best && bestScore >= 1 ? { answer: best.answer, exact: false } : null;
}
