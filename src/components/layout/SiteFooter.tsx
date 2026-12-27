import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { FEATURED_PROJECTS } from "@/content/projects";
import { SITE_PROFILE } from "@/content/profile";
import { Container } from "@/components/ui/EditorialPrimitives";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-10 md:py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[var(--color-border)]">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[var(--color-ink)] font-heading text-[10px] font-semibold tracking-[-0.03em] text-white">
                {SITE_PROFILE.initials}
              </span>
              <p className="font-heading text-[1.15rem] font-semibold tracking-[-0.025em] text-[var(--color-ink)]">
                {SITE_PROFILE.name}
              </p>
            </div>
            <p className="mt-3 max-w-[40ch] text-[0.9rem] leading-[1.6] text-[var(--color-ink-muted)]">
              {SITE_PROFILE.degree} ({SITE_PROFILE.specialization}) · Honours in{" "}
              {SITE_PROFILE.honours}.
            </p>
            <p className="mt-3 font-mono text-[11px] text-[var(--color-ink-muted)]">
              {SITE_PROFILE.institution} · {SITE_PROFILE.studyPeriod}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)] mb-3.5">
              Sections
            </p>
            <ul className="space-y-2.5 text-[0.88rem] text-[var(--color-ink-secondary)]">
              <li><Link href="/#about" className="hover:text-[var(--color-accent)] transition-colors">About</Link></li>
              <li><Link href="/#education" className="hover:text-[var(--color-accent)] transition-colors">Education</Link></li>
              <li><Link href="/#expertise" className="hover:text-[var(--color-accent)] transition-colors">Technical Expertise</Link></li>
              <li><Link href="/#achievements" className="hover:text-[var(--color-accent)] transition-colors">Achievements</Link></li>
              <li><Link href="/#certifications" className="hover:text-[var(--color-accent)] transition-colors">Certifications</Link></li>
              <li><Link href="/#contact" className="hover:text-[var(--color-accent)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)] mb-3.5">
              Case Studies
            </p>
            <ul className="space-y-2.5 text-[0.88rem] text-[var(--color-ink-secondary)]">
              {FEATURED_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-[var(--color-accent)] transition-colors inline-flex items-baseline gap-2.5"
                  >
                    <span className="font-mono text-[10px] text-[var(--color-accent)]">
                      {project.index}
                    </span>
                    <span>{project.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-[var(--color-ink-muted)]">
            © 2026 {SITE_PROFILE.name} · Engineering Portfolio
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 font-mono text-[11px] text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
