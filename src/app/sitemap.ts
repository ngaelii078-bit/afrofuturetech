import type { MetadataRoute } from "next";
import { services, site, team } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${site.url}${p}`;
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/about-us", priority: 0.9 },
    { path: "/services", priority: 0.9 },
    { path: "/uk-and-africa", priority: 0.8 },
    { path: "/contact-us", priority: 0.8 },
    { path: "/join", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];
  return [
    ...pages.map((p) => ({ url: u(p.path), priority: p.priority })),
    ...services.map((s) => ({ url: u(`/services/${s.slug}`), priority: 0.7 })),
    ...team.map((t) => ({ url: u(`/team/${t.slug}`), priority: 0.5 })),
  ];
}
