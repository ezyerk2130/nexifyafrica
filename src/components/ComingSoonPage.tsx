"use client";

import Footer from "@/components/Footer";
import { SiteButton } from "@/components/SiteButton";
import PinnedHero from "@/components/PinnedHero";

type Cta = { label: string; href: string };

type ComingSoonPageProps = {
  title: string;
  description?: string;
  revealLines?: string | readonly string[];
  kicker?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
};

export default function ComingSoonPage({
  title,
  description = "We're building this section. Check back shortly.",
  revealLines,
  kicker = "Coming soon",
  primaryCta = { label: "Back to home", href: "/" },
  secondaryCta = { label: "View case studies", href: "/case-studies" },
}: ComingSoonPageProps) {
  const heroReveal = revealLines ?? description;

  return (
    <>
      <PinnedHero lines={title} revealLines={heroReveal} />

      <section className="bg-[#F4F6F8] text-neutral-900">
        <div className="mx-auto flex min-h-[50vh] max-w-[1400px] flex-col items-center justify-center px-6 py-24 text-center sm:px-8 lg:px-12 lg:py-32">
          <p className="mb-3 text-sm tracking-[0.2em] text-neutral-500 uppercase">
            {kicker}
          </p>
          <h2 className="max-w-2xl text-3xl leading-tight tracking-[-0.03em] text-neutral-900 md:text-4xl">
            {description}
          </h2>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {primaryCta ? (
              <SiteButton href={primaryCta.href} variant="primary-on-light">
                {primaryCta.label}
              </SiteButton>
            ) : null}
            {secondaryCta ? (
              <SiteButton href={secondaryCta.href} variant="primary-on-light">
                {secondaryCta.label}
              </SiteButton>
            ) : null}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
