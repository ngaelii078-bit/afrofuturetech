import Image from "next/image";
import Link from "next/link";
import { nav, offices, site } from "@/content/site";
import SubscribeForm from "./SubscribeForm";

// Footer: a solid dark band (white logo, both offices, follow links), then a thin bottom bar with the page links.
export default function SiteFooter() {
  const socials = [
    { href: site.socials.linkedin, label: "LinkedIn" },
    { href: site.socials.x, label: "X (Twitter)" },
    { href: site.socials.facebook, label: "Facebook" },
  ];
  return (
    <footer className="mt-auto">
      <div className="bg-violet-night text-paper">
        <div className="mx-auto max-w-page px-5 pb-6 pt-10 md:px-10 md:pb-8 md:pt-14">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="col-span-2 lg:col-span-4 lg:pr-6">
              <Image src="/brand/lockup.png" alt="AfroFutureTech Global" width={1105} height={240} unoptimized className="h-8 w-auto brightness-0 invert sm:h-9" />
              <p className="mt-3 max-w-[38ch] text-[0.875rem] opacity-80 sm:text-small">{site.tagline}</p>
              <div className="mt-4 max-w-xs sm:mt-5">
                <SubscribeForm compact />
              </div>
            </div>

            {offices.map((o) => (
              <div key={o.key} className="min-w-0 text-[0.8125rem] sm:text-small lg:col-span-3">
                <p className="kicker text-magenta">{o.city}</p>
                <p className="mt-2 font-semibold">{o.entity}</p>
                <address className="mt-1 not-italic opacity-80">{o.address.join(", ")}</address>
                <p className="mt-2 flex flex-col gap-0.5">
                  <a href={o.phoneHref} className="link-ink w-fit whitespace-nowrap hover:!text-magenta">
                    {o.phone}
                  </a>
                  <a href={`mailto:${o.email}`} className="link-ink w-fit break-all hover:!text-magenta">
                    {o.email}
                  </a>
                </p>
              </div>
            ))}

            <div className="col-span-2 text-small lg:col-span-2">
              <p className="kicker opacity-70">Follow</p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 lg:block lg:space-y-1">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} rel="noopener" target="_blank" className="link-ink hover:!text-magenta">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 border-t border-paper/15 pt-4 text-[0.75rem] sm:mt-8 sm:pt-5 sm:text-[0.8125rem] md:flex-row md:items-center md:justify-between">
            <p className="opacity-70">
              © <span suppressHydrationWarning>2026</span> AfroFutureTech Global. Afro Future Global UK and AfroFuture Tech (Pty) Ltd.
            </p>
            <nav aria-label="Footer">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 opacity-85">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="link-ink hover:!text-magenta">
                      {n.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacy-policy" className="link-ink hover:!text-magenta">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="link-ink hover:!text-magenta">
                    Terms
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
