import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Portrait from "@/components/Portrait";
import { Breadcrumb, Container, CtaBand, JsonLd, PageMasthead } from "@/components/Section";
import { getPerson, site, team } from "@/content/site";

// Fully static: unknown slugs are resolved before anything is sent, so notFound() returns a real 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return team.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/team/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPerson(slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.role}`,
    description: `${p.name}, ${p.role} at AfroFutureTech Global. ${p.summary}`,
    alternates: { canonical: `/team/${p.slug}` },
    openGraph: { type: "profile", images: [{ url: `/team/${p.slug}.webp`, width: 800, height: 1000, alt: p.name }] },
  };
}

// params are URL data: read them inside Suspense so the shared App Shell stays URL-free (Partial Prefetching).
export default function PersonPage({ params }: PageProps<"/team/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: Pick<PageProps<"/team/[slug]">, "params">) {
  const { slug } = await params;
  const p = getPerson(slug);
  if (!p) notFound();
  const index = team.findIndex((t) => t.slug === p.slug);
  const next = team[(index + 1) % team.length];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: p.name,
          jobTitle: p.role,
          email: `mailto:${p.email}`,
          image: `${site.url}/team/${p.slug}.webp`,
          url: `${site.url}/team/${p.slug}`,
          worksFor: { "@id": `${site.url}/#organization` },
          sameAs: p.linkedin ? [p.linkedin] : undefined,
          workLocation: p.base ? { "@type": "Place", name: p.base } : undefined,
        }}
      />
      <PageMasthead kicker={p.rank} title={p.name} lede={p.role} image={{ src: `/team/${p.slug}.webp`, alt: p.name }} portrait>
        {p.base && <p className="mt-3 text-small text-white/75">Based in {p.base}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${p.email}`} className="btn btn-white">
            Email {p.name.split(" ")[0]}
          </a>
          {p.linkedin && (
            <a href={p.linkedin} target="_blank" rel="noopener" className="btn btn-ghost">
              LinkedIn
            </a>
          )}
        </div>
      </PageMasthead>

      <Container className="mt-8">
        <Breadcrumb items={[{ href: "/about-us", label: "About" }, { href: "/about-us#leadership", label: "Leadership" }, { label: p.name }]} />
      </Container>

      <Container className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <h2 className="text-headline font-semibold">About {p.name.split(" ")[0]}</h2>
          <p className="mt-5 max-w-[60ch] text-lede">{p.summary}</p>
          {p.bio && (
            <div className="mt-6 max-w-[64ch] space-y-4 text-ink-soft">
              {p.bio.map((b, i) => (
                <p key={i}>{b}</p>
              ))}
            </div>
          )}
        </div>
        <aside className="lg:col-span-4">
          <dl className="card space-y-5 p-6">
            <div>
              <dt className="kicker text-violet">Role</dt>
              <dd className="mt-1 font-semibold">{p.role}</dd>
            </div>
            <div>
              <dt className="kicker text-violet">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${p.email}`} className="link-ink break-all">
                  {p.email}
                </a>
              </dd>
            </div>
            {p.linkedin && (
              <div>
                <dt className="kicker text-violet">LinkedIn</dt>
                <dd className="mt-1">
                  <a href={p.linkedin} target="_blank" rel="noopener" className="link-ink">
                    View profile
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </Container>

      <section aria-labelledby="team-h" className="mt-20 md:mt-28">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-6">
            <h2 id="team-h" className="text-headline font-semibold">
              The rest of the team
            </h2>
            <Link href={`/team/${next.slug}`} className="link-ink text-small font-semibold text-violet">
              Next: {next.name}
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {team
              .filter((t) => t.slug !== p.slug)
              .map((t) => (
                <li key={t.slug}>
                  <Link href={`/team/${t.slug}`} className="group block">
                    <Portrait slug={t.slug} name={t.name} sizes="(min-width: 640px) 22vw, 45vw" />
                    <p className="mt-3 font-semibold transition-colors duration-300 group-hover:text-violet">{t.name}</p>
                    <p className="text-small text-ink-soft">{t.role}</p>
                  </Link>
                </li>
              ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
