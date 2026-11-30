import type { NextConfig } from "next";
import { services } from "./src/content/site";

// Every real URL from both old sites lands on its new home (301/308), so Google keeps
// the history and old links in emails and LinkedIn posts still work.
const legacy: { source: string; destination: string }[] = [
  // afrofutureglobal.tech
  { source: "/directors", destination: "/about-us#leadership" },
  { source: "/2026/01/14/hello-world", destination: "/" },
  { source: "/2026/01/21/page-no-title", destination: "/" },
  { source: "/2026/01/18/home", destination: "/" },
  // womenintech.africa
  { source: "/whatwedo", destination: "/services" },
  { source: "/our-services", destination: "/services" },
  { source: "/service-plus", destination: "/services" },
  { source: "/services/working-place", destination: "/about-us" },
  { source: "/services/collaborate", destination: "/about-us" },
  { source: "/services/create", destination: "/about-us" },
  { source: "/our-offices", destination: "/contact-us" },
  { source: "/contacts", destination: "/contact-us" },
  { source: "/register", destination: "/join" },
  { source: "/subscription-plan", destination: "/join" },
  { source: "/member-login", destination: "/join" },
  { source: "/lost-password", destination: "/join" },
  { source: "/thank-you-page", destination: "/join" },
  { source: "/member-tos-page", destination: "/terms" },
  { source: "/category/projects", destination: "/about-us#programmes" },
  { source: "/home-1", destination: "/" },
  { source: "/home-2", destination: "/" },
  // old service and project URLs, generated from the content file
  ...services.flatMap((s) => (s.legacy ?? []).map((source) => ({ source, destination: `/services/${s.slug}` }))),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    // never emit a redirect that points at itself (would loop)
    return legacy.filter((r) => r.source !== r.destination).map((r) => ({ ...r, permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
