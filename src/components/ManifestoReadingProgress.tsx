"use client";

import { useRef, type RefObject } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

type Props = {
  articleRef: RefObject<HTMLElement | null>;
};

export function ManifestoReadingProgress({ articleRef }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useGSAP(
    () => {
      const article = articleRef.current;
      const bar = barRef.current;
      if (!article || !bar) return;

      const setProgress = (progress: number) => {
        const clamped = Math.min(Math.max(progress, 0), 1);
        bar.style.transform = `scaleX(${clamped})`;
      };

      const syncFromScroll = () => {
        const rect = article.getBoundingClientRect();
        const scrollRange = article.offsetHeight - window.innerHeight;
        if (scrollRange <= 0) {
          setProgress(1);
          return;
        }
        const scrolled = Math.min(Math.max(-rect.top, 0), scrollRange);
        setProgress(scrolled / scrollRange);
      };

      if (prefersReducedMotion) {
        syncFromScroll();
        window.addEventListener("scroll", syncFromScroll, { passive: true });
        window.addEventListener("resize", syncFromScroll);

        return () => {
          window.removeEventListener("scroll", syncFromScroll);
          window.removeEventListener("resize", syncFromScroll);
        };
      }

      bar.style.transition = "transform 0.12s linear";

      const trigger = ScrollTrigger.create({
        trigger: article,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => setProgress(self.progress),
      });

      return () => {
        bar.style.transition = "";
        trigger.kill();
      };
    },
    {
      scope: trackRef,
      dependencies: [articleRef, prefersReducedMotion],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={trackRef}
      className="manifesto-reading-progress"
      aria-hidden="true"
    >
      <div ref={barRef} className="manifesto-reading-progress-bar" />
    </div>
  );
}