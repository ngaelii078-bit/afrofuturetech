"use client";
// Standard entrance reveal (td-site-kit core): y 32 to 0, fade, 0.6s power3.out, once at "top 80%".
// stagger > 0 animates direct children instead of the wrapper.
import { ElementType, ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: ReactNode;
  stagger?: number;
  delay?: number;
  className?: string;
  as?: ElementType;
  id?: string;
};

export default function Reveal({ children, stagger = 0, delay = 0, className, as: Tag = "div", id }: Props) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger > 0 ? Array.from(el.children) : el;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(targets, {
          y: 32,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          delay,
          stagger,
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.from(targets, { opacity: 0, duration: 0.3, scrollTrigger: { trigger: el, start: "top 80%", once: true } });
      });
    },
    { scope: ref }
  );
  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
