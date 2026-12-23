"use client";

import "./globals.css";
import { SiteButton } from "@/components/SiteButton";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#003B8C] font-sans text-white antialiased">
        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <h1 className="text-3xl tracking-[-0.03em]">Something went wrong</h1>
          <p className="mt-4 max-w-md text-sm text-white/80">
            A critical error occurred. Please refresh the page.
          </p>
          <SiteButton type="button" className="mt-8" onClick={reset}>
            Try again
          </SiteButton>
        </main>
      </body>
    </html>
  );
}
