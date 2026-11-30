import Link from "next/link";
import { Container } from "@/components/Section";
import { nav } from "@/content/site";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Container className="mb-24 mt-16 md:mt-24">
      <p className="kicker text-violet">Page not found</p>
      <h1 className="mt-5 max-w-[18ch] text-display font-semibold">Sorry, we could not find that page.</h1>
      <p className="mt-6 max-w-[52ch] text-lede text-ink-soft">
        Our two old websites have been brought together into this one, so some addresses have changed. Try one of these:
      </p>
      <ul className="mt-10 max-w-xl border-t border-rule-strong">
        <li className="border-b border-rule py-4">
          <Link href="/" className="link-ink text-title">
            Home page
          </Link>
        </li>
        {nav.map((n) => (
          <li key={n.href} className="border-b border-rule py-4">
            <Link href={n.href} className="link-ink text-title">
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
