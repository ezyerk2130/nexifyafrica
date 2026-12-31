"use client";

import { useRef } from "react";
import SiteNav from "@/components/SiteNav";
import {
  MANIFESTO_HERO_LINES,
  MANIFESTO_HERO_REVEAL_LINES,
} from "@/data/manifesto";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  lines?: string | readonly string[];
  revealLines?: string | readonly string[];
};

function toHeroText(
  value: string | readonly string[] | undefined | null,
): string {
  if (Array.isArray(value)) return value.join(" ");
  return ((value as string | undefined | null) ?? "").toString();
}

export default function ManifestoHero({ lines, revealLines }: Props) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const kicker = toHeroText(lines ?? MANIFESTO_HERO_LINES);
  const title = toHeroText(revealLines ?? MANIFESTO_HERO_REVEAL_LINES);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion) return;

      const items = section.querySelectorAll<HTMLElement>(
        ".manifesto-editorial-hero-reveal",
      );
      if (!items.length) return;

      gsap.fromTo(
        items,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.05,
        },
      );
    },
    {
      scope: sectionRef,
      dependencies: [prefersReducedMotion, kicker, title],
      revertOnUpdate: true,
    },
  );

  return (
    <section
      ref={sectionRef}
      className="manifesto-editorial-hero"
      aria-labelledby="manifesto-hero-heading"
    >
      <SiteNav variant="dark" className="manifesto-editorial-hero-nav" />

      <div className="manifesto-editorial-hero-inner">
        {kicker.trim() ? (
          <p className="manifesto-editorial-hero-kicker manifesto-editorial-hero-reveal">
            {kicker}
          </p>
        ) : null}
        {title.trim() ? (
          <h1
            id="manifesto-hero-heading"
            className="manifesto-editorial-hero-title manifesto-editorial-hero-reveal"
          >
            {title}
          </h1>
        ) : null}
      </div>
    </section>
  );
}