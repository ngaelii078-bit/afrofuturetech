import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";

// Shared page furniture: container, section heading, the page header used at the top of every
// inner page (the home page's purple panel beside a photo), the enquiry band, breadcrumb and JSON-LD.

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-page px-5 md:px-10 ${className}`}>{children}</div>;
}

export function SectionHead({
  kicker,
  title,
  children,
  as: Tag = "h2",
  className = "",
  light,
}: {
  kicker: string;
  title: ReactNode;
  children?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={className}>
      <p className={`kicker ${light ? "text-white/70" : "text-violet"}`}>{kicker}</p>
      <Tag className="mt-4 max-w-[22ch] text-headline font-semibold">{title}</Tag>
      {children && <div className={`mt-4 max-w-[58ch] text-lede ${light ? "text-white/85" : "text-ink-soft"}`}>{children}</div>}
    </div>
  );
}

// Left edge of the panel text lines up with the page container at every width.
const panelPad = "px-5 sm:px-8 md:px-10 lg:pl-[max(2.5rem,calc((100vw_-_85rem)/2_+_2.5rem))] lg:pr-12";

export function PageMasthead({
  kicker,
  title,
  lede,
  children,
  image,
  portrait,
}: {
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  /** photo beside the panel (right on desktop, on top on phones) */
  image?: { src: string; alt: string; position?: string };
  /** a portrait photo of a person: narrower photo column */
  portrait?: boolean;
}) {
  const panel = (
    <div className={`flex flex-col justify-center bg-violet-deep py-10 text-white md:py-14 lg:py-16 ${panelPad} ${image ? (portrait ? "lg:order-1 lg:col-span-8" : "lg:order-1 lg:col-span-6") : ""}`}>
      <p className="kicker text-white/75">{kicker}</p>
      <h1 className="mt-4 max-w-[20ch] text-display font-semibold">{title}</h1>
      {lede && <div className="mt-5 max-w-[56ch] text-lede text-white/85">{lede}</div>}
      {children}
    </div>
  );
  if (!image) return <section className="mt-3 lg:mt-4">{panel}</section>;
  return (
    <section className="mt-3 grid lg:mt-4 lg:min-h-[26rem] lg:grid-cols-12">
      <div
        className={`relative lg:order-2 lg:aspect-auto ${portrait ? "aspect-[4/3] sm:aspect-[16/10] lg:col-span-4" : "aspect-[16/9] lg:col-span-6"}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes={portrait ? "(min-width: 1024px) 34vw, 100vw" : "(min-width: 1024px) 50vw, 100vw"}
          className={`object-cover ${image.position ?? (portrait ? "object-[50%_25%]" : "object-center")}`}
        />
      </div>
      {panel}
    </section>
  );
}

// The enquiry band at the foot of most pages, as on the home page.
export function CtaBand({
  title = "Ready to work with us?",
  text = "Corporates, founders and partners: tell us what you need and a named person will reply.",
  className = "mt-16 md:mt-24",
}: {
  title?: string;
  text?: string;
  /** spacing above the band; pass "" when it follows a coloured section */
  className?: string;
}) {
  return (
    <section aria-label="Start an enquiry" className={`bg-violet py-12 text-white md:py-16 ${className}`}>
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-headline font-semibold">{title}</h2>
          <p className="mt-2 max-w-[56ch] text-white/85">{text}</p>
        </div>
        <Link href="/contact-us" className="btn btn-white w-fit shrink-0">
          Start an enquiry
          <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 3.5 4.5 4.5L6 12.5" />
          </svg>
        </Link>
      </Container>
    </section>
  );
}

export function Breadcrumb({ items, light }: { items: { href?: string; label: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`text-small ${light ? "text-white/80 [&_[aria-current]]:text-white" : "text-ink-soft"}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {it.href ? (
              <a href={it.href} className="link-ink">
                {it.label}
              </a>
            ) : (
              <span aria-current="page" className={light ? "" : "text-ink"}>
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
