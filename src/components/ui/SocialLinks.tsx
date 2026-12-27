import React from "react";
import { Mail, FileDown, ArrowUpRight } from "lucide-react";
import {
  EMAIL_ADDRESS,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_URL,
} from "@/content/contact";
import { SITE_PROFILE } from "@/content/profile";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

/**
 * Refined horizontal row of professional links used in the Hero.
 */
export function HeroSocialLinks() {
  const linkBase =
    "group inline-flex h-9 items-center gap-2 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface)] px-3 text-[0.8rem] font-medium text-[var(--color-ink-secondary)] shadow-[var(--shadow-subtle)] transition-all duration-150 hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-tint)]/55 hover:text-[var(--color-accent)]";
  const pendingBase =
    "inline-flex h-9 items-center gap-2 rounded-[6px] border border-[var(--color-border)] bg-transparent px-3 text-[0.8rem] font-medium text-[var(--color-ink-muted)]";

  return (
    <div
      aria-label="Professional profiles and links"
      className="flex flex-wrap items-center gap-2"
    >
      {LINKEDIN_URL ? (
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={linkBase}
        >
          <LinkedInIcon className="h-3.5 w-3.5 shrink-0" />
          <span>LinkedIn</span>
          <ArrowUpRight
            className="h-3 w-3 opacity-50 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            aria-hidden="true"
          />
        </a>
      ) : (
        <a href="#contact" className={pendingBase}>
          <LinkedInIcon className="h-3.5 w-3.5 shrink-0 opacity-70" />
          <span>LinkedIn</span>
        </a>
      )}

      {GITHUB_URL ? (
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={linkBase}
        >
          <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
          <span>GitHub</span>
          <ArrowUpRight
            className="h-3 w-3 opacity-50 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            aria-hidden="true"
          />
        </a>
      ) : (
        <a href="#contact" className={pendingBase}>
          <GitHubIcon className="h-3.5 w-3.5 shrink-0 opacity-70" />
          <span>GitHub</span>
        </a>
      )}

      {EMAIL_ADDRESS ? (
        <a href={`mailto:${EMAIL_ADDRESS}`} className={linkBase}>
          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Email</span>
        </a>
      ) : (
        <a href="#contact" className={pendingBase}>
          <Mail className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
          <span>Email</span>
        </a>
      )}

      <a
        href={RESUME_URL}
        download={SITE_PROFILE.resume.fileName}
        className={linkBase}
      >
        <FileDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Resume PDF</span>
      </a>
    </div>
  );
}

/**
 * Refined contact cards grid used in Section 12 (Contact).
 */
export function ContactSocialList() {
  const rows = [
    {
      label: "LinkedIn",
      href: LINKEDIN_URL || "",
      displayValue: LINKEDIN_URL
        ? LINKEDIN_URL.replace(/^https?:\/\/(www\.)?/, "")
        : "LINKEDIN_URL placeholder",
      icon: <LinkedInIcon className="h-4 w-4 shrink-0" />,
      external: true,
      download: false,
    },
    {
      label: "GitHub",
      href: GITHUB_URL || "",
      displayValue: GITHUB_URL
        ? GITHUB_URL.replace(/^https?:\/\/(www\.)?/, "")
        : "GITHUB_URL placeholder",
      icon: <GitHubIcon className="h-4 w-4 shrink-0" />,
      external: true,
      download: false,
    },
    {
      label: "Professional Email",
      href: EMAIL_ADDRESS ? `mailto:${EMAIL_ADDRESS}` : "",
      displayValue: EMAIL_ADDRESS || "EMAIL_ADDRESS placeholder",
      icon: <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />,
      external: false,
      download: false,
    },
    {
      label: "Resume PDF",
      href: RESUME_URL,
      displayValue: SITE_PROFILE.resume.fileName,
      icon: <FileDown className="h-4 w-4 shrink-0" aria-hidden="true" />,
      external: false,
      download: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      {rows.map((row) => {
        const inner = (
          <>
            <div className="flex items-start justify-between gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-ink-secondary)] transition-colors duration-150 group-hover:border-[var(--color-accent-border)] group-hover:bg-[var(--color-accent-tint)] group-hover:text-[var(--color-accent)]">
                {row.icon}
              </div>
              {row.href && (
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--color-ink-muted)] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-accent)]"
                  aria-hidden="true"
                />
              )}
            </div>
            <div className="mt-5 min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                {row.label}
              </p>
              <p className="mt-1 truncate text-[0.92rem] font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                {row.displayValue}
              </p>
            </div>
          </>
        );

        return row.href ? (
          <a
            key={row.label}
            href={row.href}
            target={row.external ? "_blank" : undefined}
            rel={row.external ? "noopener noreferrer" : undefined}
            download={row.download ? SITE_PROFILE.resume.fileName : undefined}
            className="group flex flex-col justify-between rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--color-accent-border)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5"
          >
            {inner}
          </a>
        ) : (
          <div
            key={row.label}
            className="flex flex-col justify-between rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 opacity-75"
          >
            {inner}
          </div>
        );
      })}
    </div>
  );
}
