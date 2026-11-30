import Image from "next/image";
import Link from "next/link";
import { getPerson, offices } from "@/content/site";
import { Clock } from "./LocalTime";

const officePhoto: Record<string, { src: string; alt: string }> = {
  london: { src: "/photos/office-london.webp", alt: "Tower Bridge and the City of London" },
  johannesburg: { src: "/photos/office-johannesburg.webp", alt: "The Johannesburg skyline at golden hour" },
};

// London and Johannesburg side by side: a city photo with the live local time, the company in
// that city, and the person who answers there. Used on Home, Contact and UK and Africa.
export default function CityDesks() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {offices.map((o) => {
        const person = getPerson(o.contactSlug)!;
        const photo = officePhoto[o.key];
        return (
          <article key={o.key} aria-label={`${o.city} office`} className="card flex flex-col">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <p className="absolute left-0 top-0 bg-violet-deep px-4 py-2 text-small font-semibold text-white">
                {o.city} <Clock timeZone={o.timeZone} zoneLabel={o.zoneLabel} className="ml-1 font-normal text-white/80" />
              </p>
            </div>
            <div className="grid gap-5 p-6 sm:grid-cols-2 md:p-8">
              <div>
                <h3 className="text-title font-semibold">{o.entity}</h3>
                <address className="mt-2 text-small not-italic text-ink-soft">{o.address.join(", ")}</address>
              </div>
              <div className="text-small">
                <p className="text-ink-soft">
                  Contact:{" "}
                  <Link href={`/team/${person.slug}`} className="link-ink font-semibold text-ink">
                    {person.name}
                  </Link>
                </p>
                <p className="mt-1">
                  <a href={o.phoneHref} className="link-ink tabular">
                    {o.phone}
                  </a>
                </p>
                <p className="mt-1">
                  <a href={`mailto:${o.email}`} className="link-ink break-all">
                    {o.email}
                  </a>
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
