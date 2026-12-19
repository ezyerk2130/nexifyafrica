"use client";

import { useCallback } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { isSafeHref, safeHref } from "@/lib/url";
import type { ManifestoTocItem } from "@/lib/manifesto-sections";

type Props = {
  items: ManifestoTocItem[];
  variant: "mobile" | "desktop";
};

function tocHref(id: string): string {
  return safeHref(`#${id}`);
}

export function ManifestoTableOfContents({ items, variant }: Props) {
  const prefersReducedMotion = usePrefersReducedMotion();

  const onAnchorClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      const href = `#${id}`;
      if (!isSafeHref(href)) {
        event.preventDefault();
        return;
      }

      event.preventDefault();
      const target = document.getElementById(id);
      if (!target) return;

      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });

      if (typeof window !== "undefined" && window.history?.replaceState) {
        window.history.replaceState(null, "", href);
      }
    },
    [prefersReducedMotion],
  );

  if (items.length < 2) return null;

  if (variant === "mobile") {
    return (
      <div className="manifesto-toc-mobile">
        <details className="manifesto-toc-mobile-details">
          <summary className="manifesto-toc-mobile-summary">
            On this page
          </summary>
          <nav aria-label="On this page" className="manifesto-toc-mobile-nav">
            <ul>
              {items.map((item) => (
                <li key={item.key}>
                  <a
                    href={tocHref(item.id)}
                    onClick={(event) => onAnchorClick(event, item.id)}
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </details>

        <div
          className="manifesto-toc-chips"
          aria-label="Jump to section"
          role="navigation"
        >
          {items.map((item) => (
            <a
              key={`chip-${item.key}`}
              className="manifesto-toc-chip"
              href={tocHref(item.id)}
              onClick={(event) => onAnchorClick(event, item.id)}
            >
              {item.title}
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <aside className="manifesto-toc-rail" aria-label="Table of contents">
      <div className="manifesto-toc-rail-card">
        <p className="manifesto-toc-rail-label">On this page</p>
        <nav>
          <ul>
            {items.map((item) => (
              <li key={item.key}>
                <a
                  href={tocHref(item.id)}
                  onClick={(event) => onAnchorClick(event, item.id)}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}