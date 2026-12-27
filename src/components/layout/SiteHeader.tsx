"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download } from "lucide-react";
import { NAVIGATION_LINKS, OBSERVED_SECTION_IDS } from "@/content/navigation";
import { RESUME_URL } from "@/content/contact";
import { SITE_PROFILE } from "@/content/profile";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section deterministically in DOM top-to-bottom order
  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const updateActive = () => {
      const scrollMarker = 160;
      let current = "";
      for (const id of OBSERVED_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= scrollMarker) {
          current = id;
        }
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = "contact";
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isNavActive = (href: string) => {
    if (href === "/#projects" && pathname.startsWith("/projects/")) return true;
    if (pathname !== "/") return false;
    const hashId = href.split("#")[1];
    return hashId === activeSection;
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-200 ${
        scrolled
          ? "border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-md"
          : "border-transparent bg-[var(--color-bg)]/80"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1260px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-[var(--color-ink)]"
          aria-label="Haritha N. Home"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--color-ink)] font-heading text-[11px] font-semibold tracking-[-0.04em] text-white transition-colors duration-200 group-hover:bg-[var(--color-accent)]">
            {SITE_PROFILE.initials}
            <span
              aria-hidden="true"
              className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full border-2 border-[var(--color-bg)] bg-[var(--color-accent)]"
            />
          </span>
          <span className="font-heading text-[0.98rem] font-semibold tracking-[-0.025em]">
            {SITE_PROFILE.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          <div className="flex items-center gap-0.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/80 p-1 shadow-[var(--shadow-subtle)]">
            {NAVIGATION_LINKS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-[0.82rem] font-medium transition-all duration-150 ${
                    active
                      ? "bg-[var(--color-accent-tint)] text-[var(--color-accent)]"
                      : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <a
            href={RESUME_URL}
            download={SITE_PROFILE.resume.fileName}
            className="ml-3 inline-flex h-9 items-center gap-1.5 rounded-[6px] bg-[var(--color-ink)] px-3.5 text-[0.8rem] font-medium text-white shadow-[var(--shadow-subtle)] transition-all duration-150 hover:bg-[var(--color-accent)] hover:-translate-y-0.5"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-subtle)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-4 shadow-[var(--shadow-card-hover)]"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAVIGATION_LINKS.map((item) => {
              const active = isNavActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "location" : undefined}
                  className={`py-3 border-b border-[var(--color-border)] text-[0.95rem] font-medium transition-colors flex items-center justify-between ${
                    active
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-ink)] hover:text-[var(--color-accent)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
            <a
              href={RESUME_URL}
              download={SITE_PROFILE.resume.fileName}
              onClick={() => setMenuOpen(false)}
              className="btn-primary mt-4 w-full"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
