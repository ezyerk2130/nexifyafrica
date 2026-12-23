export const mediaQueries = {
  desktop: "(min-width: 1024px)",
  touch: "(max-width: 1023px)",
} as const;

export const motion = {
  wordReveal: {
    duration: 1.2,
    stagger: 0.05,
    ease: "power4.out",
  },
  batchReveal: {
    duration: 0.85,
    stagger: 0.08,
    ease: "power4.out",
    start: "top 88%",
  },
  refreshDebounceMs: 250,
} as const;

/** Lenis tuning — lower lerp / wheelMultiplier = lazier inertial page scroll (desktop). */
export const smoothScroll = {
  lerp: 0.06,
  wheelMultiplier: 0.85,
  touchMultiplier: 1,
} as const;
