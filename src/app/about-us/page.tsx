import type { Metadata } from "next";
import Link from "next/link";
import PartnerLogos from "@/components/PartnerLogos";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/motion/Reveal";
import { Container, CtaBand, PageMasthead, SectionHead } from "@/components/Section";
import { convictions, credentials, founderNote, programmes, record, story, team } from "@/content/site";

export const metadata: Metadata = {
  title: "About us and our leadership",
  description:
    "AfroFutureTech Global joins Afro Future Global UK in London and AfroFuture Tech in Johannesburg. Delivering entrepreneurship and innovation programmes across Africa since 2019. Meet our founder Jean S Chawapiwa and the team.",
  alternates: { canonical: "/about-us" },
};

export default function About() {
  const [founder, ...others] = team;
  return (
    <>
      <PageMasthead
        kicker="About us"
        title="A bridge between the UK and Africa"
        lede={story.lead}
        image={{ src: "/photos/page-about.webp", alt: "Five colleagues talking around a meeting table" }}
      />

      <section aria-labelledby="story" className="mt-14 md:mt-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="The story" title={<span id="story">Started in Johannesburg in 2019. Now in London too.</span>} />
          </div>
          <Reveal className="lg:col-span-8">
            <div className="border-t border-rule-strong pt-5 md:columns-2 md:gap-10 [&>p+p]:mt-4">
              {story.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-lede" : "text-ink-soft"}>
                  {p}
                </p>
              ))}
            </div>
            <blockquote className="mt-10 border-l-4 border-magenta pl-5 text-title font-medium leading-snug">
              &ldquo;{founderNote.quote}&rdquo;
              <footer className="mt-3 text-small font-normal text-ink-soft">
                {founderNote.by}, {founderNote.title}
              </footer>
            </blockquote>
          </Reveal>
        </Container>
      </section>

      {/* Leadership: founder first, then down by seniority */}
      <section id="leadership" aria-labelledby="leadership-h" className="mt-20 scroll-mt-28 md:mt-28">
        <Container>
          <SectionHead kicker="Our leadership" title={<span id="leadership-h">Meet the directors</span>}>
            Five people across London and Johannesburg, led by our founder.
          </SectionHead>

          <Reveal className="mt-10 grid gap-8 border-t border-rule-strong pt-8 md:grid-cols-12">
            <div className="md:col-span-5 lg:col-span-4">
              <Link href={`/team/${founder.slug}`} aria-label={`${founder.name} profile`}>
                <Portrait slug={founder.slug} name={founder.name} sizes="(min-width: 768px) 33vw, 100vw" fine />
              </Link>
            </div>
            <div className="md:col-span-7 lg:col-span-8 md:self-end">
              <p className="kicker text-violet">{founder.rank}</p>
              <h3 className="mt-2 text-display font-semibold">{founder.name}</h3>
              <p className="mt-3 font-sans font-semibold">{founder.role}</p>
              <p className="mt-4 max-w-[52ch] text-lede text-ink-soft">{founder.summary}</p>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-small">
                <a href={`mailto:${founder.email}`} className="link-ink">
                  {founder.email}
                </a>
                {founder.linkedin && (
                  <a href={founder.linkedin} target="_blank" rel="noopener" className="link-ink">
                    LinkedIn
                  </a>
                )}
                <Link href={`/team/${founder.slug}`} className="link-ink font-semibold">
                  Full profile
                </Link>
              </p>
            </div>
          </Reveal>

          <Reveal stagger={0.08} className="mt-12 grid gap-x-6 gap-y-12 border-t border-rule pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((p) => (
              <article key={p.slug}>
                <Link href={`/team/${p.slug}`} className="group block">
                  <Portrait slug={p.slug} name={p.name} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw" />
                  <p className="kicker mt-4 text-violet">{p.rank}</p>
                  <h3 className="mt-1 text-title font-semibold transition-colors duration-300 group-hover:text-magenta-ink">{p.name}</h3>
                </Link>
                <p className="mt-1 font-sans text-small font-semibold">{p.role}</p>
                <p className="mt-2 text-small text-ink-soft">{p.summary}</p>
                <p className="mt-3 text-small">
                  <a href={`mailto:${p.email}`} className="link-ink break-all">
                    {p.email}
                  </a>
                </p>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Process for success */}
      <section aria-labelledby="process" className="mt-20 bg-violet-deep text-white md:mt-28">
        <Container className="py-16 md:py-20">
          <p className="kicker text-white/70">Our process for success</p>
          <p id="process" className="mt-5 max-w-[28ch] text-headline font-semibold">
            {convictions.belief}
          </p>
          <Reveal stagger={0.1} className="mt-12 grid border-t border-white/25 md:grid-cols-3">
            {convictions.steps.map((s, i) => (
              <div key={s.title} className={`py-6 md:px-8 ${i > 0 ? "border-t border-white/20 md:border-l md:border-t-0" : "md:pl-0"}`}>
                <p className="kicker tabular text-magenta">0{i + 1}</p>
                <h3 className="mt-3 text-title font-semibold">{s.title}</h3>
                <p className="mt-2 text-white/85">{s.text}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Programmes and record */}
      <section id="programmes" aria-labelledby="programmes-h" className="mt-20 scroll-mt-28 md:mt-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHead kicker="Our projects" title={<span id="programmes-h">What we deliver</span>}>
              We identify, coach and train youth and people with disabilities to become inspired, tech enabled entrepreneurs.
            </SectionHead>
            <ol className="mt-8 border-t border-rule-strong">
              {programmes.map((p, i) => (
                <li key={p} className="grid grid-cols-[2.5rem_1fr] border-b border-rule py-4">
                  <span className="kicker tabular pt-1 text-violet">{String(i + 1).padStart(2, "0")}</span>
                  <span>{p}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6 lg:border-l lg:border-rule lg:pl-10">
            <SectionHead kicker="On record" title="Who we have worked with" />
            <ul className="mt-8 border-t border-rule-strong">
              {record.map((r) => (
                <li key={r.name} className="border-b border-rule py-4">
                  <p className="font-sans font-semibold">{r.name}</p>
                  <p className="mt-1 text-small text-ink-soft">{r.what}</p>
                </li>
              ))}
            </ul>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {credentials.map((c) => (
                <li key={c.title} className="border-t-2 border-violet pt-3">
                  <p className="font-sans font-semibold text-violet">{c.title}</p>
                  <p className="mt-1 text-small text-ink-soft">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Container className="mt-14">
        <PartnerLogos />
      </Container>

      <CtaBand title="We are always ready to discuss cooperation." />
    </>
  );
}
