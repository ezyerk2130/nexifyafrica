"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef } from "react";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import Footer from "@/components/Footer";
import ManifestoHero from "@/components/ManifestoHero";
import { ManifestoReadingProgress } from "@/components/ManifestoReadingProgress";
import { ManifestoTableOfContents } from "@/components/ManifestoTableOfContents";
import { MANIFESTO_HERO } from "@/data/manifesto";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  extractManifestoToc,
  manifestoSectionIdMap,
} from "@/lib/manifesto-sections";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { isSafeHref } from "@/lib/url";
import { imageUrl } from "@/sanity/lib/image";
import type { ManifestoPTBlock } from "@/sanity/lib/queries";

const LAYOUT_INNER =
  "mx-auto w-full max-w-[1400px] px-6 sm:px-8 lg:px-12";

const MANIFESTO_IMAGE_FRAME =
  "manifesto-image-placeholder relative aspect-[21/9] w-full min-h-[220px] overflow-hidden sm:min-h-[300px] lg:min-h-[360px]";

function ManifestoImage({
  label,
  src,
  alt,
  fit = "cover",
}: {
  label: string;
  src?: string;
  alt?: string;
  fit?: "cover" | "contain";
}) {
  const isContain = fit === "contain";
  return (
    <figure className="manifesto-figure">
      <div
        className={`${MANIFESTO_IMAGE_FRAME} ${
          isContain ? "bg-neutral-100" : "bg-neutral-200"
        }`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt ?? label}
            fill
            className={isContain ? "object-contain" : "object-cover object-center"}
            sizes="100vw"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-neutral-200"
            aria-hidden="true"
          >
            <span className="text-sm tracking-[0.12em] text-neutral-500 uppercase">
              Image placeholder
            </span>
          </div>
        )}
      </div>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}

function ManifestoAccentLine() {
  return <div className="manifesto-accent-line" aria-hidden="true" />;
}

function ManifestoClosing() {
  return (
    <footer className="manifesto-closing">
      <p className="manifesto-closing-line">
        Africa&apos;s next chapter deserves software built for the scale of its
        ambition.
      </p>
      <div className="manifesto-closing-actions">
        <Link href="/case-studies" className="manifesto-closing-primary">
          Explore case studies
        </Link>
        <Link href="/contact" className="manifesto-closing-secondary">
          Start a conversation
        </Link>
      </div>
    </footer>
  );
}

type TextSegment = { type: "text"; blocks: ManifestoPTBlock[] };
type ImageSegment = {
  type: "image";
  block: ManifestoPTBlock;
};
type Segment = TextSegment | ImageSegment;

function splitAtImages(body: ManifestoPTBlock[]): Segment[] {
  const segments: Segment[] = [];
  let text: ManifestoPTBlock[] = [];

  for (const block of body) {
    if (block._type === "image") {
      if (text.length > 0) {
        segments.push({ type: "text", blocks: text });
        text = [];
      }
      segments.push({ type: "image", block });
    } else {
      text.push(block);
    }
  }
  if (text.length > 0) segments.push({ type: "text", blocks: text });

  return segments;
}

function createPortableTextComponents(
  sectionIds: Map<string, string>,
): PortableTextComponents {
  return {
    block: {
      normal: ({ children }) => <p className="manifesto-body">{children}</p>,
      h2: ({ children, value }) => {
        const key =
          typeof value._key === "string" ? value._key : undefined;
        const id = key ? sectionIds.get(key) : undefined;

        return (
          <>
            <ManifestoAccentLine />
            <h2
              id={id}
              className="manifesto-section-label manifesto-section-label-reveal"
            >
              {children}
            </h2>
          </>
        );
      },
      h3: ({ children }) => (
        <h3 className="manifesto-subsection-label">{children}</h3>
      ),
      blockquote: ({ children }) => (
        <blockquote className="manifesto-pullquote font-sans">
          <p>{children}</p>
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => (
        <ul className="manifesto-body manifesto-list">{children}</ul>
      ),
      number: ({ children }) => (
        <ol className="manifesto-body manifesto-ordered-list">{children}</ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => <li>{children}</li>,
      number: ({ children }) => <li>{children}</li>,
    },
    marks: {
      link: ({ value, children }) => {
        const href = value?.href as string | undefined;
        if (!isSafeHref(href)) {
          return <>{children}</>;
        }
        const isExternal = /^https?:\/\//i.test(href!.trim());
        return (
          <a
            href={href}
            {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {children}
          </a>
        );
      },
    },
  };
}

type Props = {
  heroLines?: string | readonly string[];
  heroRevealLines?: string | readonly string[];
  kicker?: string;
  lead?: string;
  body?: ManifestoPTBlock[];
};

export default function ManifestoPage({
  heroLines,
  heroRevealLines,
  kicker,
  lead,
  body,
}: Props = {}) {
  const articleRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const displayKicker = kicker ?? MANIFESTO_HERO.kicker;
  const displayLead = lead ?? MANIFESTO_HERO.lead;
  const segments = body && body.length > 0 ? splitAtImages(body) : [];

  const tocItems = useMemo(() => extractManifestoToc(body), [body]);
  const sectionIds = useMemo(
    () => manifestoSectionIdMap(tocItems),
    [tocItems],
  );
  const portableTextComponents = useMemo(
    () => createPortableTextComponents(sectionIds),
    [sectionIds],
  );

  useGSAP(
    () => {
      const article = articleRef.current;
      if (!article || prefersReducedMotion) return;

      const labels = gsap.utils.toArray<HTMLElement>(
        ".manifesto-section-label-reveal",
        article,
      );
      if (!labels.length) return;

      gsap.set(labels, { opacity: 0.45 });

      ScrollTrigger.batch(labels, {
        start: "top 86%",
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            duration: 0.6,
            stagger: 0.05,
            ease: "power2.out",
            overwrite: true,
          });
        },
      });

      const refreshFrame = window.requestAnimationFrame(() =>
        ScrollTrigger.refresh(),
      );

      return () => {
        window.cancelAnimationFrame(refreshFrame);
      };
    },
    {
      scope: articleRef,
      dependencies: [prefersReducedMotion, body],
      revertOnUpdate: true,
    },
  );

  return (
    <>
      <ManifestoHero lines={heroLines} revealLines={heroRevealLines} />
      <ManifestoReadingProgress articleRef={articleRef} />

      <article
        ref={articleRef}
        className="manifesto-page text-neutral-900"
      >
        <ManifestoImage
          label="Manifesto hero image"
          src="/images/manifesto/hero-collaboration.png"
          alt="Team members collaborating around a tablet in a modern office"
        />

        <div className={`manifesto-article-layout ${LAYOUT_INNER}`}>
          <div className="manifesto-article-main">
            <header className="manifesto-content">
              <p className="manifesto-kicker">{displayKicker}</p>
              <p className="manifesto-lead">{displayLead}</p>
              <ManifestoTableOfContents items={tocItems} variant="mobile" />
            </header>

            {segments.map((segment, i) => {
              if (segment.type === "image") {
                const { block } = segment;
                const src =
                  imageUrl(block as Parameters<typeof imageUrl>[0], 1400) ??
                  undefined;
                return (
                  <div
                    key={(block._key as string) ?? i}
                    className="manifesto-figure-bleed"
                  >
                    <ManifestoImage
                      label={
                        (block.caption as string) ??
                        (block.alt as string) ??
                        "Manifesto image"
                      }
                      src={src}
                      alt={block.alt as string | undefined}
                    />
                  </div>
                );
              }

              return (
                <div key={i} className="manifesto-section-body">
                  <PortableText
                    value={segment.blocks}
                    components={portableTextComponents}
                  />
                </div>
              );
            })}

            {segments.length > 0 ? <ManifestoClosing /> : null}
          </div>

          <ManifestoTableOfContents items={tocItems} variant="desktop" />
        </div>
      </article>

      <Footer />
    </>
  );
}