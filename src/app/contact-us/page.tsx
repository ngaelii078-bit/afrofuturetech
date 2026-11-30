import type { Metadata } from "next";
import CityDesks from "@/components/CityDesks";
import EnquiryForm from "@/components/EnquiryForm";
import { Container, PageMasthead, SectionHead } from "@/components/Section";
import { offices, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact us in London or Johannesburg",
  description:
    "Contact AfroFutureTech Global. London: +44 7831 382113, jean@womenintech.africa. Johannesburg: 37 Bath Avenue, Rosebank, +27 10 593 4978, info@womenintech.africa.",
  alternates: { canonical: "/contact-us" },
};

export default function Contact() {
  return (
    <>
      <PageMasthead
        kicker="Contact us"
        title="Talk to a person in London or Johannesburg"
        lede="We are always ready to discuss cooperation. Write to either office, call, or use the form and the right person will reply."
        image={{ src: "/photos/page-contact.webp", alt: "A woman on a phone call at her desk with a laptop", position: "object-[70%_40%]" }}
      />

      <section aria-labelledby="offices-h" className="bg-paper py-14 md:py-20">
        <Container>
          <SectionHead kicker="Our offices" title={<span id="offices-h">Call, email or visit</span>} />
          <div className="mt-10">
            <CityDesks />
          </div>
        </Container>
      </section>

      <Container className="mb-20 mt-16 grid gap-14 md:mb-28 md:mt-20 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="text-headline font-semibold">Send an enquiry</h2>
          <p className="mt-3 max-w-[56ch] text-ink-soft">Tell us who you are and what you need. A named person in the right office will reply.</p>
          <div className="mt-8">
            <EnquiryForm kind="contact" fallbackEmail={site.email} />
          </div>
        </div>
        <aside className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
          {offices.map((o) => (
            <div key={o.key} className="mb-10 border-t border-rule-strong pt-4">
              <p className="kicker text-violet">{o.city}</p>
              <p className="mt-3 font-sans font-semibold">{o.entity}</p>
              <address className="mt-2 not-italic text-ink-soft">
                {o.address.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <p className="mt-3">
                <a href={o.phoneHref} className="link-ink tabular">
                  {o.phone}
                </a>
                <br />
                <a href={`mailto:${o.email}`} className="link-ink break-all">
                  {o.email}
                </a>
              </p>
            </div>
          ))}
        </aside>
      </Container>
    </>
  );
}
