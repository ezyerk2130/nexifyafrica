export type PrincipleIconId =
  | "check-circle"
  | "people"
  | "eye"
  | "layers"
  | "book"
  | "pen";

export const HOME_PRINCIPLES_HEADING = {
  before: "We help teams ",
  highlight: "move with intent",
  after:
    ", build for scale, and design digital products that survive contact with reality.",
} as const;

export type HomePrinciple = {
  id: string;
  icon: PrincipleIconId;
  title: string;
  description: string;
  accentColor: string;
  imageSrc: string;
  imageAlt: string;
};

export const HOME_PRINCIPLES: readonly HomePrinciple[] = [
  {
    id: "practical-first",
    icon: "check-circle",
    title: "Practical first",
    description:
      "We build for everyday operations and real users,\nnot presentations that never ship.",
    accentColor: "#003B8C",
    imageSrc: "/images/home/principles/shared-strip.png",
    imageAlt: "Modern building exterior with charts and data visualization overlay",
  },
  {
    id: "people-over-process",
    icon: "people",
    title: "People over process",
    description:
      "Systems should support your team doing their best work,\nnever the other way around.",
    accentColor: "#003B8C",
    imageSrc: "/images/home/principles/shared-strip.png",
    imageAlt: "Modern building exterior with charts and data visualization overlay",
  },
  {
    id: "clarity-beats-complexity",
    icon: "eye",
    title: "Clarity beats complexity",
    description:
      "If something needs constant explanation,\nit is probably too complicated.",
    accentColor: "#003B8C",
    imageSrc: "/images/home/principles/shared-strip.png",
    imageAlt: "Modern building exterior with charts and data visualization overlay",
  },
  {
    id: "built-to-scale",
    icon: "layers",
    title: "Built to scale",
    description:
      "What we design at ten people\nshould still work at a hundred.",
    accentColor: "#003B8C",
    imageSrc: "/images/home/principles/shared-strip.png",
    imageAlt: "Modern building exterior with charts and data visualization overlay",
  },
  {
    id: "senior-involvement",
    icon: "book",
    title: "Senior involvement",
    description:
      "You work directly with experienced people,\nfrom strategy through launch.",
    accentColor: "#003B8C",
    imageSrc: "/images/home/principles/shared-strip.png",
    imageAlt: "Modern building exterior with charts and data visualization overlay",
  },
  {
    id: "designed-not-copied",
    icon: "pen",
    title: "Designed, not copied",
    description:
      "We do not reuse frameworks,\nwe design systems around your goals.",
    accentColor: "#003B8C",
    imageSrc: "/images/home/principles/shared-strip.png",
    imageAlt: "Modern building exterior with charts and data visualization overlay",
  },
] as const;

/** Visual metadata for marquee cards when content comes from Sanity (matched by list index). */
export function getPrincipleCardVisuals(index: number): {
  accentColor: string;
  imageSrc: string;
  imageAlt: string;
} {
  const fallback = HOME_PRINCIPLES[0];
  const entry = HOME_PRINCIPLES[index] ?? fallback;
  return {
    accentColor: entry.accentColor,
    imageSrc: entry.imageSrc,
    imageAlt: entry.imageAlt,
  };
}