import type { Metadata } from "next";
import Link from "next/link";
import CityDesks from "@/components/CityDesks";
import Portrait from "@/components/Portrait";
import Reveal from "@/components/motion/Reveal";
import { Container, CtaBand, PageMasthead, SectionHead } from "@/components/Section";
import { founderNote, operations, servicesByDesk, team } from "@/content/site";

export const metadata: Metadata = {
  title: "UK and Africa: how we operate across borders",
  description:
    "Afro Future Global UK works with AfroFuture Tech in South Africa on joint programmes, business and investment trips between the UK and Africa, and cross-border exchange for entrepreneurs and the African diaspora.",
  alternates: { canonical: "/uk-and-africa" },
};

export default function UkAfrica() {
  const founder = team[0];
  return (
    <>
      <PageMasthead
        kicker="UK and Africa"
        title="Two markets, one team between them"
        lede="We coordinate business and investment trips between the UK and African markets, with a focus on the African diaspora in the UK, and we build the exchanges and partnerships that make the trips worth taking."
        image={{ src: "/photos/page-uk-africa.webp", alt: "A traveller photographing the wing of a plane above the clouds" }}
      />

      <section aria-labelledby="offices-h" className="bg-paper py-14 md:py-20">
        <Container>
          <SectionHead kicker="Our offices" title={<span id="offices-h">One team in London and Johannesburg</span>} />
          <div className="mt-10">
            <CityDesks />
          </div>
        </Container>
      </section>

      <section aria-labelledby="ops" className="mt-20 md:mt-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="How we operate" title={<span id="ops">Countries of operation</span>} />
          </div>
          <Reveal className="lg:col-span-8">
            <p className="border-t border-rule-strong pt-5 text-lede">{operations.countries.intro}</p>
            <ul className="mt-6 grid border-y border-rule-strong sm:grid-cols-2">
              {operations.countries.list.map((c, i) => (
                <li key={c} className={`py-6 text-headline font-semibold ${i > 0 ? "border-t border-rule sm:border-l sm:border-t-0 sm:pl-8" : ""}`}>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[62ch] text-ink-soft">{operations.countries.outro}</p>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="transfers" className="mt-20 md:mt-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead kicker="Money between markets" title={<span id="transfers">International transfers</span>} />
          </div>
          <Reveal className="lg:col-span-8">
            <p className="border-t border-rule-strong pt-5 text-lede">{operations.transfers.intro}</p>
            <ol className="mt-6 border-t border-rule-strong">
              {operations.transfers.list.map((t, i) => (
                <li key={t.title} className="grid grid-cols-[2.5rem_1fr] border-b border-rule py-5">
                  <span className="kicker tabular pt-1 text-violet">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="font-sans font-semibold">{t.title}</span>, <span className="text-ink-soft">{t.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="next" className="mt-20 md:mt-28">
        <Container>
          <Reveal className="card grid gap-8 p-6 md:grid-cols-[10rem_1fr] md:gap-10 md:p-10">
            <Portrait slug={founder.slug} name={founder.name} sizes="160px" className="max-w-40" />
            <div>
              <p id="next" className="kicker text-violet">
                Current stage and next steps
              </p>
              <blockquote className="mt-4 max-w-[40ch] border-l-4 border-magenta pl-5 text-title font-medium leading-snug">&ldquo;{founderNote.quote}&rdquo;</blockquote>
              <p className="mt-4 text-small text-ink-soft">
                {founderNote.by}, {founderNote.title}
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="desk" className="mt-20 md:mt-28">
        <Container>
          <SectionHead kicker="The UK and Africa desk" title={<span id="desk">Services that cross the border</span>} />
          <ul className="mt-8 border-t border-rule-strong">
            {servicesByDesk("cross-border").map((s) => (
              <li key={s.slug} className="border-b border-rule">
                <Link href={`/services/${s.slug}`} className="group grid gap-2 py-5 md:grid-cols-[20rem_1fr] md:gap-8">
                  <h3 className="text-title font-semibold transition-colors duration-300 group-hover:text-violet">{s.title}</h3>
                  <p className="text-ink-soft">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title="Planning a trip or a partnership?" text="Tell us which market you are looking at and the right person in London or Johannesburg will reply." />
    </>
  );
}
