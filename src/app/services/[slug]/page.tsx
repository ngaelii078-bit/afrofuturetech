import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Breadcrumb, Container, JsonLd, PageMasthead } from "@/components/Section";
import { deskPhoto, desks, getService, offices, services, servicesByDesk, site } from "@/content/site";

// Fully static: unknown slugs are resolved before anything is sent, so notFound() returns a real 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.summary,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

// params are URL data: read them inside Suspense so the shared App Shell stays URL-free (Partial Prefetching).
export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Pick<PageProps<"/services/[slug]">, "params">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const desk = desks.find((d) => d.key === s.desk)!;
  const siblings = servicesByDesk(s.desk).filter((x) => x.slug !== s.slug);
  const number = services.findIndex((x) => x.slug === s.slug) + 1;
  const next = services[number % services.length];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.summary,
          serviceType: desk.title,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: ["United Kingdom", "South Africa", "Africa"],
          url: `${site.url}/services/${s.slug}`,
        }}
      />
      <PageMasthead kicker={desk.title} title={s.title} lede={s.summary} image={deskPhoto[desk.key]}>
        <div className="mt-8">
          <Breadcrumb light items={[{ href: "/services", label: "What we do" }, { href: `/services#${desk.key}`, label: desk.title }, { label: s.title }]} />
        </div>
      </PageMasthead>

      <Container className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <div className="max-w-[64ch] space-y-5">
            {s.body.map((p, i) => (
              <p key={i} className={i === 0 ? "text-lede" : "text-ink-soft"}>
                {p}
              </p>
            ))}
          </div>
          {s.points && (
            <ul className="mt-10 border-t border-rule-strong">
              {s.points.map((pt, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] border-b border-rule py-5">
                  <span className="kicker tabular pt-1 text-violet">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    {pt.title && <span className="block font-sans text-[1.0625rem] font-semibold">{pt.title}</span>}
                    <span className={pt.title ? "mt-1 block text-ink-soft" : ""}>{pt.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </article>

        <aside className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
          <div className="bg-violet-night p-6 text-white md:p-8">
            <p className="kicker text-white/70">Talk to us about this</p>
            <ul className="mt-4 space-y-4">
              {offices.map((o) => (
                <li key={o.key}>
                  <p className="font-sans text-small font-semibold">{o.city}</p>
                  <p className="text-small">
                    <a href={`mailto:${o.email}`} className="link-ink break-all hover:!text-magenta">
                      {o.email}
                    </a>
                    <br />
                    <a href={o.phoneHref} className="link-ink tabular hover:!text-magenta">
                      {o.phone}
                    </a>
                  </p>
                </li>
              ))}
            </ul>
            <Link href="/contact-us" className="btn btn-white mt-6 w-full justify-center">
              Start an enquiry
            </Link>
          </div>

          {siblings.length > 0 && (
            <div className="mt-10">
              <p className="kicker border-t border-rule-strong pt-4 text-ink-soft">More in {desk.title}</p>
              <ul className="mt-3">
                {siblings.map((x) => (
                  <li key={x.slug} className="border-b border-rule py-3">
                    <Link href={`/services/${x.slug}`} className="link-ink font-sans font-semibold">
                      {x.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </Container>

      <Container className="mb-20 mt-16 md:mb-28">
        <Link href={`/services/${next.slug}`} className="group flex items-baseline justify-between gap-6 border-y border-rule-strong py-6">
          <span className="kicker text-ink-soft">Next service</span>
          <span className="text-title font-semibold text-violet transition-colors duration-300 group-hover:text-magenta-ink">{next.title} &rarr;</span>
        </Link>
      </Container>
    </>
  );
}
