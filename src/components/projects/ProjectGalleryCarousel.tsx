"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/content/types";
import { StatusBadge } from "@/components/ui/EditorialPrimitives";
import { MediaPlaceholder } from "@/components/projects/ProjectMediaPlaceholder";

export function ProjectGalleryCarousel({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(maxScroll > 8 && el.scrollLeft < maxScroll - 8);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1);

    const firstCard = el.querySelector<HTMLElement>("[data-project-card]");
    if (firstCard) {
      const cardWidth = firstCard.offsetWidth + 24;
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(projects.length - 1, idx)));
    }
  }, [projects.length]);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    const onResize = () => updateScrollState();
    window.addEventListener("resize", onResize);
    el.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      el.removeEventListener("scroll", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-project-card]");
    const step = firstCard ? firstCard.offsetWidth + 24 : 460;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div>
      {/* Carousel controls bar */}
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3.5">
        <div className="flex items-center gap-3.5">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.13em] text-[var(--color-ink-muted)]">
            Gallery Index
          </span>
          <span className="inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--color-ink)]">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline mr-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-ink-muted)]">
            Scroll or swipe
          </span>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Scroll to previous project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-subtle)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:border-[var(--color-border)] disabled:hover:text-[var(--color-ink)]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Scroll to next project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-subtle)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:border-[var(--color-border)] disabled:hover:text-[var(--color-ink)]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal editorial showcase track */}
      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory -mx-6 px-6 sm:-mx-10 sm:px-10 lg:-mx-14 lg:px-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        role="region"
        aria-label="Featured projects horizontal gallery"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            scrollByCard(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            scrollByCard(-1);
          }
        }}
      >
        {projects.map((project) => (
          <article
            key={project.slug}
            data-project-card
            className="group flex w-[86vw] sm:w-[430px] lg:w-[464px] shrink-0 snap-start flex-col rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-subtle)] transition-all duration-250 hover:border-[var(--color-accent-border)] hover:shadow-[var(--shadow-card-hover)]"
          >
            {/* Large matte-framed project preview (natural aspect ratio preserved) */}
            <Link
              href={`/projects/${project.slug}`}
              className={`relative block aspect-square w-full overflow-hidden rounded-[10px] border border-[var(--color-border)]/80 ${
                project.cover.src
                  ? "bg-[#f8f8f6] p-3"
                  : "bg-[var(--color-surface-subtle)]"
              }`}
            >
              {project.cover.src ? (
                <div className="relative h-full w-full">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(max-width: 640px) 86vw, (max-width: 1024px) 430px, 464px"
                    className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              ) : (
                <MediaPlaceholder
                  index={project.index}
                  label={project.title}
                  sublabel={project.cover.slotLabel}
                  recommendedPath={project.cover.recommendedPath}
                  variant="photo"
                  className="border-0"
                />
              )}
            </Link>

            {/* Card details */}
            <div className="flex flex-1 flex-col px-1 pt-5 pb-1">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.11em] text-[var(--color-ink-muted)]">
                  <span className="text-[var(--color-accent)] font-semibold mr-1.5">
                    {project.index}
                  </span>
                  <span>{project.categories.join(" · ")}</span>
                </div>
                <StatusBadge status={project.status} label={project.statusLabel} />
              </div>

              <h3 className="mt-3 font-heading text-[1.36rem] font-semibold leading-[1.22] tracking-[-0.025em] text-[var(--color-ink)]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-[var(--color-accent)] transition-colors"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="mt-2 text-[0.91rem] leading-[1.62] text-[var(--color-ink-muted)] line-clamp-3">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[5px] border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 5 && (
                  <span className="rounded-[5px] border border-[var(--color-border)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-ink-muted)]">
                    +{project.technologies.length - 5}
                  </span>
                )}
              </div>

              <div className="mt-auto pt-5 border-t border-[var(--color-border)]/80 flex items-center justify-between">
                <Link
                  href={`/projects/${project.slug}`}
                  className="editorial-link text-[0.86rem] font-medium text-[var(--color-accent)]"
                >
                  View Project
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--color-ink-muted)]">
                  Case Study
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Subtle scroll progress bar */}
      <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-[var(--color-border)]" aria-hidden="true">
        <div
          className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-150 ease-out"
          style={{ width: `${Math.max(25, Math.round(scrollProgress * 100))}%` }}
        />
      </div>
    </div>
  );
}
