import Image from "next/image";

// Team photos: one 4:5 frame with square corners (as on the home page), gentle zoom on hover.
type Props = {
  slug: string;
  name: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  hero?: boolean;
  /** kept for older call sites; every size shows the real photo */
  fine?: boolean;
  rounded?: string;
};

export default function Portrait({ slug, name, sizes, priority, className = "", rounded = "" }: Props) {
  return (
    <div className={`group/portrait relative aspect-[4/5] overflow-hidden ${rounded} bg-paper-deep ${className}`}>
      <Image
        src={`/team/${slug}.webp`}
        alt={name}
        fill
        sizes={sizes}
        loading={priority ? "eager" : undefined}
        className="object-cover object-[50%_25%] transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover/portrait:scale-[1.03]"
      />
    </div>
  );
}
