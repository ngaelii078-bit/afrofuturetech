import { ReactNode } from "react";
import { Container, PageMasthead } from "./Section";

export default function LegalPage({ kicker, title, updated, children }: { kicker: string; title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageMasthead kicker={kicker} title={title} lede={`Last updated ${updated}.`} />
      <Container className="mb-20 mt-12 md:mb-28">
        <div className="max-w-[68ch] [&_h2]:mt-12 [&_h2]:border-t [&_h2]:border-rule-strong [&_h2]:pt-4 [&_h2]:text-title [&_h2]:font-semibold [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:link-ink">
          {children}
        </div>
      </Container>
    </>
  );
}
