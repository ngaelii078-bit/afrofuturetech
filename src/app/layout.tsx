import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/motion/SmoothScroll";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FloatingActions from "@/components/FloatingActions";
import { JsonLd } from "@/components/Section";
import { offices, site, team } from "@/content/site";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AfroFutureTech Global | UK and Africa business, technology and innovation",
    template: "%s | AfroFutureTech Global",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_GB",
    title: "AfroFutureTech Global",
    description: site.tagline,
  },
  twitter: { card: "summary_large_image", site: "@AfrofutureTech" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const organisation = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  alternateName: ["AfroFuture Tech", "Afro Future Global UK", "Women In Tech"],
  url: site.url,
  logo: `${site.url}/brand/logo-stacked.png`,
  description: site.description,
  foundingDate: site.founded,
  founder: { "@type": "Person", name: team[0].name, url: `${site.url}/team/${team[0].slug}` },
  email: site.email,
  sameAs: Object.values(site.socials),
  areaServed: ["United Kingdom", "South Africa", "Africa"],
  address: offices.map((o) => ({
    "@type": "PostalAddress",
    streetAddress: o.key === "johannesburg" ? "37 Bath Avenue, Rosebank" : undefined,
    addressLocality: o.city,
    addressCountry: o.key === "london" ? "GB" : "ZA",
  })),
  contactPoint: offices.map((o) => ({
    "@type": "ContactPoint",
    telephone: o.phone,
    email: o.email,
    contactType: "customer service",
    areaServed: o.key === "london" ? "GB" : "ZA",
    availableLanguage: "English",
  })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={urbanist.variable}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={organisation} />
        <SmoothScroll>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </SmoothScroll>
        <FloatingActions />
      </body>
    </html>
  );
}
