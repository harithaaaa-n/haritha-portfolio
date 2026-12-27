import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/EditorialPrimitives";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)]">
      <SiteHeader />
      <main id="main-content" className="flex-1 flex items-center py-24">
        <Container>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-accent)]">
            404 · Page Not Found
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.1] text-[var(--color-ink)]">
            The requested page could not be found.
          </h1>
          <p className="mt-4 max-w-[48ch] text-[0.98rem] leading-[1.65] text-[var(--color-ink-secondary)]">
            It may have been moved or does not exist. Return to the portfolio homepage to browse featured case studies and sections.
          </p>
          <Link
            href="/"
            className="btn-primary mt-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
