"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { nav } from "@/content/site";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(href + "/");

// scrolled state from the window, without setState in an effect
const subscribeScroll = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};
const useScrolled = () =>
  useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 24,
    () => false
  );

const items = [{ href: "/", label: "Home" }, ...nav.slice(0, 4)];

// Active state needs the pathname (URL data), so the path-aware version renders inside
// Suspense and the fallback is the same links without it (Partial Prefetching).
function DesktopLinks({ pathname }: { pathname: string }) {
  return (
    <>
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`inline-block rounded-full border px-4 py-2 transition-colors duration-300 ${
                active ? "border-ink/25 bg-white/40 text-ink" : "border-transparent text-ink/75 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );
}

function MobileLinks({ pathname, onNavigate }: { pathname: string; onNavigate: () => void }) {
  return (
    <>
      {[...items, nav[4]].map((item) => {
        const active = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex items-center justify-between rounded-lg px-4 py-3 text-title transition-colors ${
                active ? "bg-violet-wash font-medium text-violet" : "text-ink hover:bg-violet-wash/60"
              }`}
            >
              {item.label}
              <svg aria-hidden viewBox="0 0 16 16" className="size-4 text-violet/60" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="m6 4 4 4-4 4" />
              </svg>
            </Link>
          </li>
        );
      })}
    </>
  );
}

function WithPath<P extends { pathname: string }>({ Comp, props }: { Comp: React.ComponentType<P>; props: Omit<P, "pathname"> }) {
  const pathname = usePathname();
  return <Comp {...(props as P)} pathname={pathname} />;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const close = () => setOpen(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="kicker sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:p-3">
        Skip to content
      </a>

      {/* a plain white bar, as on corporate sites; a hairline and soft shadow once the page scrolls */}
      <header
        className={`sticky top-0 z-40 border-b bg-white transition-shadow duration-300 ${
          open || scrolled ? "border-rule shadow-[0_8px_24px_-16px_rgb(35_18_58_/_0.35)]" : "border-transparent"
        }`}
      >
        <div className="relative mx-auto flex h-[4.75rem] max-w-page items-center justify-between gap-6 bg-white px-5 md:px-10">
          {/* the client's logo as the real transparent PNG file (unoptimized: no WebP conversion) */}
          <Link href="/" aria-label="AfroFutureTech Global, home" className="shrink-0" onClick={close}>
            <Image src="/brand/lockup.png" alt="AfroFutureTech Global" width={1105} height={240} priority unoptimized className="h-9 w-auto md:h-11" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 text-[0.95rem] font-medium">
              <Suspense fallback={<DesktopLinks pathname="" />}>
                <WithPath Comp={DesktopLinks} props={{}} />
              </Suspense>
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact-us" className="btn btn-line hidden !px-5 !py-3 text-[0.95rem] sm:inline-flex">
              Contact us
            </Link>
            <button
              type="button"
              className="btn btn-line !px-4 !py-3 text-[0.95rem] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {open && (
          <>
            {/* dims the page behind the menu; tap it to close */}
            <div aria-hidden onClick={close} className="fixed inset-0 -z-10 bg-violet-night/45 lg:hidden" />
            <div
              id="mobile-menu"
              data-lenis-prevent
              className="absolute inset-x-0 top-full z-40 max-h-[80dvh] overflow-y-auto border-y border-rule bg-white px-3 pb-4 pt-2 shadow-[0_24px_40px_-24px_rgb(35_18_58_/_0.45)] lg:hidden"
            >
            <nav aria-label="Mobile">
              <ul className="space-y-0.5">
                <Suspense fallback={<MobileLinks pathname="" onNavigate={close} />}>
                  <WithPath Comp={MobileLinks} props={{ onNavigate: close }} />
                </Suspense>
              </ul>
              <Link href="/contact-us" onClick={close} className="btn btn-violet mt-3 w-full justify-center">
                Work with us
              </Link>
            </nav>
            </div>
          </>
        )}
      </header>
    </>
  );
}
