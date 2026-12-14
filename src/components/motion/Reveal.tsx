"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Animate direct children one after another */
  stagger?: boolean;
  as?: "div" | "section" | "ul";
};

/**
 * Gentle fade-up when a block scrolls into view (600ms, power2.out).
 * Content is visible by default: if JS is off, or the user prefers reduced motion,
 * nothing is hidden. Only blocks still below the fold at load are animated.
 */
export function Reveal({ children, className, stagger = false, as: Tag = "div" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already visible: don't hide it
      const targets = stagger ? Array.from(el.children) : [el];
      gsap.set(targets, { autoAlpha: 0, y: 16 });
      ScrollTrigger.batch(targets, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.08, overwrite: true }),
      });
    });
    return () => mm.revert();
  }, [stagger]);
  return <Tag ref={ref as React.Ref<never>} className={className}>{children}</Tag>;
}
