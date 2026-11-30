import Image from "next/image";

// The client's partners and certifications, as the logos appeared on womenintech.africa.
// White artwork, so it always sits on the dark band, as on the home page. Served as the original PNGs.
export const partnerLogos = [
  { src: "/partners/oracle.png", alt: "Oracle", w: 302, h: 42, cls: "h-5 md:h-6" },
  { src: "/partners/ey.png", alt: "EY (Ernst & Young)", w: 154, h: 128, cls: "h-9 md:h-11" },
  { src: "/partners/johnson-and-johnson.png", alt: "Johnson & Johnson", w: 370, h: 68, cls: "h-6 md:h-7" },
  { src: "/partners/women-owned.png", alt: "Certified Women Owned by WBENC and WEConnect International", w: 258, h: 172, cls: "h-11 md:h-14" },
  { src: "/partners/bbbee-level-1.png", alt: "B-BBEE Level 1 Contributor", w: 200, h: 280, cls: "h-12 md:h-16" },
];

export function LogoRow() {
  return (
    <ul className="grid grid-cols-2 items-center justify-items-center gap-x-6 gap-y-8 sm:grid-cols-3 lg:flex lg:justify-between">
      {partnerLogos.map((l) => (
        <li key={l.src} className="flex items-center last:col-span-2 sm:last:col-span-1">
          <Image src={l.src} alt={l.alt} width={l.w} height={l.h} unoptimized className={`w-auto ${l.cls}`} />
        </li>
      ))}
    </ul>
  );
}

export default function PartnerLogos({ title = "Partners and certifications", className = "" }: { title?: string; className?: string }) {
  return (
    <div className={`bg-violet-night px-6 py-8 text-white sm:px-10 md:py-10 ${className}`}>
      <p className="kicker text-white/60">{title}</p>
      <div className="mt-6">
        <LogoRow />
      </div>
    </div>
  );
}
