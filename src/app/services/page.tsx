import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { Container, CtaBand, PageMasthead } from "@/components/Section";
import { deskPhoto, desks, services, servicesByDesk } from "@/content/site";

export const metadata: Metadata = {
  title: "What we do: services for entrepreneurs, corporates and cross-border business",
  description:
    "Entrepreneurial development, training, youth certification, technology integration, supplier diversity partnerships, client training, networking events and UK to Africa investment trips.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageMasthead
        kicker="What we do"
        title="Everything you need to start, run and grow a business"
        lede="Twelve services, grouped the way we run them: four areas, one team across London and Johannesburg."
        image={{ src: "/photos/page-services.webp", alt: "A team working together around a meeting table" }}
      >
        <nav aria-label="Service areas" className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {desks.map((d) => (
            <a key={d.key} href={`#${d.key}`} className="kicker link-ink text-white">
              {d.title}
            </a>
          ))}
        </nav>
      </PageMasthead>

      <Container>
        {desks.map((d) => {
          const photo = deskPhoto[d.key];
          return (
            <section key={d.key} id={d.key} aria-labelledby={`${d.key}-h`} className="mt-14 scroll-mt-28 md:mt-20">
              <Reveal className="grid gap-8 border-t border-rule pt-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <h2 id={`${d.key}-h`} className="mt-6 border-l-4 border-magenta pl-3 text-headline font-semibold">
                    {d.title}
                  </h2>
                  <p className="mt-3 max-w-[38ch] text-ink-soft">{d.line}</p>
                </div>
                <ol className="lg:col-span-8">
                  {servicesByDesk(d.key).map((s) => {
                    const n = services.indexOf(s) + 1;
                    return (
                      <li key={s.slug} className="border-b border-rule first:border-t">
                        <Link href={`/services/${s.slug}`} className="group grid grid-cols-[2.75rem_1fr_auto] items-baseline gap-2 py-6">
                          <span className="kicker tabular text-violet">{String(n).padStart(2, "0")}</span>
                          <span>
                            <span className="text-title font-semibold transition-colors duration-300 group-hover:text-violet">{s.title}</span>
                            <span className="mt-1 block text-ink-soft">{s.summary}</span>
                          </span>
                          <span aria-hidden className="inline-flex items-center gap-1 text-small font-semibold text-violet">
                            Read
                            <svg viewBox="0 0 16 16" className="size-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m6 3.5 4.5 4.5L6 12.5" />
                            </svg>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </Reveal>
            </section>
          );
        })}
      </Container>

      <CtaBand title="Not sure which service fits?" text="Tell us what you need and we will point you to the right person in London or Johannesburg." />
    </>
  );
}
