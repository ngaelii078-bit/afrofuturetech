import Image from "next/image";
import Link from "next/link";
import CityDesks from "@/components/CityDesks";
import { LogoRow } from "@/components/PartnerLogos";
import Reveal from "@/components/motion/Reveal";
import { Container, CtaBand } from "@/components/Section";
import { deskPhoto, desks, founderNote, servicesByDesk, story, team } from "@/content/site";

// Home page. Layout follows the classic professional-services pattern (KPMG UK, Nov 2026):
// a solid brand panel beside a real photo, a "what sets us apart" band with the partner logos,
// photo cards for the four service areas, the founder and team, both offices, then the asks.
// Photos in /public/photos are Unsplash (free licence); swap in the client's own event photos when we get them.

export const metadata = {
  title: { absolute: "AfroFutureTech Global | UK and Africa business, technology and innovation" },
  alternates: { canonical: "/" },
};

const btnWhite = "btn btn-white";
const btnOutline = "btn btn-ghost";
const btnViolet = "btn btn-violet";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 3.5 4.5 4.5L6 12.5" />
    </svg>
  );
}

export default function Home() {
  const founder = team[0];
  return (
    <>
      {/* 1. Hero: solid brand panel and a real photo */}
      <section aria-labelledby="hero-h" className="mt-3 grid lg:mt-4 lg:min-h-[36rem] lg:grid-cols-12">
        <div className="relative aspect-[16/10] lg:order-2 lg:col-span-7 lg:aspect-auto">
          <Image
            src="/photos/hero-boardroom.webp"
            alt="Three women in a business meeting around a boardroom table"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover object-[60%_40%]"
          />
        </div>
        <div className="flex flex-col justify-center bg-violet-deep px-5 py-10 text-white sm:px-8 md:px-10 md:py-14 lg:order-1 lg:col-span-5 lg:py-16 lg:pl-[max(2.5rem,calc((100vw_-_85rem)/2_+_2.5rem))] lg:pr-12">
          <p className="kicker text-white/75">UK and Africa business, technology and innovation</p>
          <h1 id="hero-h" className="mt-4 text-[clamp(2.3rem,3.9vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
            Connecting businesses in the UK and Africa
          </h1>
          <p className="mt-5 max-w-[44ch] text-lede text-white/85">
            Entrepreneur development, supplier diversity programmes, technology solutions and trade trips, delivered by one team with offices
            in London and Johannesburg.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/services" className={btnWhite}>
              Our services
              <Chevron />
            </Link>
            <Link href="/contact-us" className={btnOutline}>
              Contact us
            </Link>
          </div>
          <p className="mt-8 border-t border-white/20 pt-5 text-small text-white/75">
            Women Owned · B-BBEE Level 1 · Programmes with EY since 2019
          </p>
        </div>
      </section>

      {/* 2. What sets us apart, with the partners and certifications */}
      <section aria-labelledby="apart-h" className="relative pt-12 md:pt-20">
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-violet" />
        <Container className="relative">
          <Reveal className="bg-violet-night p-7 text-white sm:p-10 md:p-14">
            <div className="grid gap-8 md:grid-cols-2 md:gap-14">
              <div>
                <p className="kicker text-white/70">What sets us apart</p>
                <h2 id="apart-h" className="mt-4 text-headline font-semibold">
                  One team. Two offices. A proven record since 2019.
                </h2>
              </div>
              <div>
                <p className="text-white/85">{story.lead}</p>
                <p className="mt-4 text-white/85">
                  Our sister organisation in South Africa has delivered entrepreneurship and innovation programmes across Africa since 2019,
                  including a contract with Ernst &amp; Young (EY).
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link href="/about-us" className={btnWhite}>
                    About us
                    <Chevron />
                  </Link>
                  <Link href="/about-us#leadership" className={btnOutline}>
                    Meet the team
                  </Link>
                </div>
              </div>
            </div>
            <div className="mt-10 border-t border-white/15 pt-8 md:mt-14">
              <p className="kicker text-white/60">Partners and certifications</p>
              <div className="mt-6">
                <LogoRow />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. What we do: the four areas as photo cards */}
      <section aria-labelledby="services-h" className="bg-violet pb-16 pt-14 text-white md:pb-24 md:pt-20">
        <Container>
          <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="kicker text-white/70">What we do</p>
              <h2 id="services-h" className="mt-4 max-w-[22ch] text-headline font-semibold">
                Everything you need to start, run and grow a business
              </h2>
            </div>
            <Link href="/services" className={`${btnWhite} w-fit shrink-0`}>
              All services
              <Chevron />
            </Link>
          </Reveal>
          {/* phone: a swipe row that shows the next card; tablet up: a grid */}
          <Reveal
            stagger={0.08}
            className="-mx-5 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden [&>*]:w-[82%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto"
          >
            {desks.map((d) => {
              const photo = deskPhoto[d.key];
              return (
                <article key={d.key} className="flex flex-col bg-white text-ink">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1280px) 320px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="border-l-4 border-magenta pl-3 text-title font-semibold">{d.title}</h3>
                    <p className="mt-3 text-small text-ink-soft">{d.line}</p>
                    <ul className="mt-4 space-y-1.5 text-small">
                      {servicesByDesk(d.key).map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="link-ink">
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/services#${d.key}`} className="mt-auto inline-flex items-center gap-1 pt-6 text-small font-semibold text-violet hover:text-magenta-ink">
                      Find out more
                      <Chevron />
                    </Link>
                  </div>
                </article>
              );
            })}
          </Reveal>
        </Container>
      </section>

      {/* 4. Who we are: the founder, her words and the team */}
      <section aria-labelledby="who-h" className="py-16 md:py-24">
        <Container>
          <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="relative aspect-[5/4] overflow-hidden bg-paper-deep sm:aspect-[4/3] lg:aspect-[4/5]">
                <Image src={`/team/${founder.slug}.webp`} alt={founder.name} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_30%]" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="kicker text-violet">Who we are</p>
              <h2 id="who-h" className="mt-4 text-headline font-semibold">
                Led by our founder, {founder.name}
              </h2>
              <p className="mt-5 text-lede text-ink-soft">{story.paragraphs[0]}</p>
              <blockquote className="mt-8 border-l-4 border-magenta pl-5 text-title font-medium leading-snug">
                &ldquo;{founderNote.quote}&rdquo;
                <footer className="mt-3 text-small font-normal text-ink-soft">
                  {founderNote.by}, {founderNote.title}
                </footer>
              </blockquote>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-rule pt-6">
                <ul className="flex -space-x-3">
                  {team.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/team/${p.slug}`} title={`${p.name}, ${p.role}`}>
                        <Image src={`/team/${p.slug}.webp`} alt={p.name} width={56} height={56} className="size-12 rounded-full object-cover ring-2 ring-white md:size-14" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="text-small text-ink-soft">
                  <span className="font-semibold text-ink">{team.length} directors</span> across London and Johannesburg
                </p>
                <Link href="/about-us#leadership" className={`${btnViolet} sm:ml-auto`}>
                  Meet the team
                  <Chevron />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 5. Our offices */}
      <section aria-labelledby="offices-h" className="bg-paper py-16 md:py-24">
        <Container>
          <Reveal>
            <p className="kicker text-violet">Our offices</p>
            <h2 id="offices-h" className="mt-4 text-headline font-semibold">
              Talk to a person in London or Johannesburg
            </h2>
          </Reveal>
          <Reveal className="mt-10">
            <CityDesks />
          </Reveal>
        </Container>
      </section>

      {/* 6. The asks: join the network, start an enquiry */}
      <section aria-labelledby="join-h" className="grid md:grid-cols-2">
        <div className="relative min-h-72 md:min-h-[28rem]">
          <Image src="/photos/join-network.webp" alt="A woman in a purple shirt working on a tablet" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-top" />
        </div>
        <div className="flex flex-col justify-center bg-violet-night px-5 py-12 text-white sm:px-8 md:px-12 md:py-16 lg:pr-[max(2.5rem,calc((100vw_-_85rem)/2_+_2.5rem))]">
          <p className="kicker text-white/70">Join the network</p>
          <h2 id="join-h" className="mt-4 text-headline font-semibold">
            Wanted: IT expertise across Africa
          </h2>
          <p className="mt-4 max-w-[46ch] text-white/85">
            We need more IT specialists on the continent to help deliver the projects we partner on. Register your skills and availability.
          </p>
          <Link href="/join" className={`${btnWhite} mt-8 w-fit`}>
            Join the network
            <Chevron />
          </Link>
        </div>
      </section>

      <CtaBand className="" />
    </>
  );
}
