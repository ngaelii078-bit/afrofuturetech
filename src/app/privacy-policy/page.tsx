import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How AfroFutureTech Global collects, uses and protects personal information under UK GDPR and South Africa's POPIA.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Privacy() {
  return (
    <LegalPage kicker="Privacy" title="Privacy policy" updated="29 November 2026">
      <p>
        This policy explains how AfroFutureTech Global handles personal information collected through this website. We operate through two
        businesses: Afro Future Global UK, in London, and AfroFuture Tech (Pty) Ltd, at 37 Bath Avenue, Rosebank, Johannesburg. We follow the UK
        General Data Protection Regulation and the Data Protection Act 2018 in the UK, and the Protection of Personal Information Act (POPIA) in
        South Africa.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>Enquiries: your name, email, phone number, organisation and message.</li>
        <li>Network registrations: your name, contact details, country, expertise, experience, availability and any CV or LinkedIn link you share.</li>
        <li>Mailing list: your email address.</li>
        <li>
          AI assistant: the questions you type into the website assistant. Common questions are answered by the website itself; others are sent
          to Anthropic, our AI provider, only to write the reply. This website does not save the conversation, and it is gone when you close
          the page. Please do not type sensitive personal details into it.
        </li>
        <li>
          WhatsApp: if you message us using the WhatsApp button, that conversation happens on WhatsApp, run by Meta, under WhatsApp&apos;s own
          privacy policy. We see your name, number and messages, and use them only to reply.
        </li>
        <li>Basic technical information our hosting provider records when any website is visited, such as IP address and browser type.</li>
      </ul>
      <p>This website does not use advertising or tracking cookies.</p>

      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your enquiry and discuss working together.</li>
        <li>To keep a register of specialists we can contact about suitable projects, with your consent.</li>
        <li>To send occasional news about programmes, trips and events, with your consent. You can unsubscribe at any time.</li>
      </ul>

      <h2>Who sees it</h2>
      <p>
        Your information is seen by our team in London and Johannesburg and by the service providers that host this website, deliver our
        email and run the AI assistant (Anthropic). We do not sell personal information. Because we work across the UK and South Africa, your information may be transferred between
        the two countries. When it is, we protect it to the standard both laws require.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Enquiries: up to two years after our last contact.</li>
        <li>Specialist register: until you ask us to remove you, or three years without contact.</li>
        <li>Mailing list: until you unsubscribe.</li>
      </ul>

      <h2>Your rights</h2>
      <p>
        You can ask to see the information we hold about you, correct it, delete it, object to how we use it, or withdraw your consent. Email{" "}
        <a href="mailto:info@womenintech.africa">info@womenintech.africa</a> and we will respond within one month.
      </p>
      <p>
        If you are unhappy with how we have handled your information you can complain to the Information Commissioner&apos;s Office in the UK
        (ico.org.uk) or the Information Regulator in South Africa (inforegulator.org.za).
      </p>

      <h2>Contact</h2>
      <p>
        UK: <a href="mailto:jean@womenintech.africa">jean@womenintech.africa</a>, +44 7831 382113.
        <br />
        South Africa: <a href="mailto:info@womenintech.africa">info@womenintech.africa</a>, +27 10 593 4978, 37 Bath Avenue, Rosebank,
        Johannesburg.
      </p>
    </LegalPage>
  );
}
