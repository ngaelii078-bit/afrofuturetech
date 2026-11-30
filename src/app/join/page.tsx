import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import { Container, PageMasthead } from "@/components/Section";
import { join, programmes, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Join the network: IT specialists across Africa",
  description:
    "Register your IT expertise with AfroFutureTech Global. We are looking for software, cloud, security, data, project management and training specialists across Africa to help deliver our partner projects.",
  alternates: { canonical: "/join" },
};

export default function Join() {
  return (
    <>
      <PageMasthead
        kicker="Join the network"
        title="Wanted: IT expertise across Africa"
        lede={join.intro}
        image={{ src: "/photos/join-network.webp", alt: "A woman in a purple shirt working on a tablet", position: "object-[50%_25%]" }}
      />

      <Container className="mb-20 mt-12 grid gap-14 md:mb-28 md:mt-16 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2 className="text-headline font-semibold">Register your skills</h2>
          <p className="mt-3 mb-8 max-w-[56ch] text-ink-soft">
            {join.how}{" "}
            <a href={`mailto:${site.email}`} className="link-ink text-ink">
              {site.email}
            </a>
            .
          </p>
          <EnquiryForm kind="join" fallbackEmail={site.email} />
        </div>

        <aside className="lg:col-span-4 lg:border-l lg:border-rule lg:pl-8">
          <p className="kicker border-t border-rule-strong pt-4 text-ink-soft">The kind of work</p>
          <ul className="mt-3">
            {programmes.map((p) => (
              <li key={p} className="border-b border-rule py-3 text-small">
                {p}
              </li>
            ))}
          </ul>
          <p className="kicker mt-10 border-t border-rule-strong pt-4 text-ink-soft">What happens next</p>
          <ol className="mt-3 space-y-3 text-small">
            <li>
              <span className="font-sans font-semibold">1.</span> We add your details to our specialist register.
            </li>
            <li>
              <span className="font-sans font-semibold">2.</span> When a project fits your skills and availability, we contact you.
            </li>
            <li>
              <span className="font-sans font-semibold">3.</span> You can ask us to update or delete your details at any time.
            </li>
          </ol>
        </aside>
      </Container>
    </>
  );
}
