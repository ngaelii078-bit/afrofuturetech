import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: "Terms for using the AfroFutureTech Global website and registering with our specialist network.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage kicker="Terms" title="Terms and conditions" updated="29 November 2026">
      <p>
        These terms apply to your use of this website, run by AfroFutureTech Global through Afro Future Global UK (London, United Kingdom) and
        AfroFuture Tech (Pty) Ltd (37 Bath Avenue, Rosebank, Johannesburg, South Africa). By using the site you accept them.
      </p>

      <h2>Using this website</h2>
      <p>
        The content on this site is for general information about our services. We work to keep it accurate and current, but we do not promise
        that every detail is complete or up to date, and it is not professional advice for your specific situation.
      </p>

      <h2>Our content</h2>
      <p>
        Unless stated otherwise, the text, images, logos and design on this site belong to AfroFutureTech Global. You may view and share pages
        for your own non-commercial use. You may not republish, sell or reproduce our content without written permission.
      </p>

      <h2>Registering with our network</h2>
      <p>
        When you register as a specialist you confirm the information you give us is true and that you are entitled to share it. Registering does
        not guarantee work. We will contact you when a project matches your skills and availability. You can ask us to update or remove your
        details at any time, as set out in our <Link href="/privacy-policy">privacy policy</Link>.
      </p>

      <h2>Links to other websites</h2>
      <p>We may link to websites run by others. We are not responsible for their content or how they handle your information.</p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, we are not liable for any loss arising from use of this website. Nothing in these terms limits liability
        for death or personal injury caused by negligence, for fraud, or for anything else that cannot be limited by law.
      </p>

      <h2>Governing law</h2>
      <p>
        Dealings with Afro Future Global UK are governed by the laws of England and Wales. Dealings with AfroFuture Tech (Pty) Ltd are governed by
        the laws of the Republic of South Africa, including the Electronic Communications and Transactions Act.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms from time to time; the date at the top shows the latest version. Questions:{" "}
        <a href="mailto:info@womenintech.africa">info@womenintech.africa</a>.
      </p>
    </LegalPage>
  );
}
