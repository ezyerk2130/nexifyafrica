import NotFoundIllustration from "@/components/NotFoundIllustration";
import { SiteButton } from "@/components/SiteButton";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <NotFoundIllustration />
      <p className="not-found-code">404</p>
      <h1 className="not-found-message">
        Nothing here, but that&apos;s okay
      </h1>
      <SiteButton href="/" className="mt-10">
        Back to homepage
      </SiteButton>
    </main>
  );
}
