"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  ImageIcon,
  Film,
} from "lucide-react";
import type { MediaItem } from "@/content/types";
import { MediaPlaceholder } from "@/components/projects/ProjectMediaPlaceholder";

export function ProjectMediaStrip({
  projectTitle,
  items,
  sectionId = "project-media-heading",
  eyebrow = "Visual Documentation",
  title = "Project Media & Demonstrations",
  description = "Select any thumbnail to inspect images in full view or play demonstration videos. Supports any number of photos and videos.",
  folderHint,
  showTopBorder = true,
}: {
  projectTitle: string;
  items: MediaItem[];
  sectionId?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  folderHint?: string;
  showTopBorder?: boolean;
}) {
  const stripRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedItem = selectedIndex !== null ? items[selectedIndex] : null;

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % items.length;
    });
  }, [items.length]);

  // Keyboard navigation when lightbox/player is open
  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const scrollStrip = (dir: -1 | 1) => {
    stripRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby={sectionId}
      className={showTopBorder ? "border-t border-[var(--color-border)] pt-9" : ""}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-2">
            {eyebrow}
          </p>
          <h2
            id={sectionId}
            className="heading-section"
          >
            {title}
          </h2>
          <p className="mt-1.5 max-w-[60ch] text-[0.88rem] leading-[1.6] text-[var(--color-ink-muted)]">
            {description}
          </p>
          {folderHint && items.every((item) => !item.src && !item.poster) && (
            <p className="mt-2 font-mono text-[10px] text-[var(--color-ink-muted)]">
              Add photos or videos in{" "}
              <code className="text-[var(--color-accent)]">{folderHint}</code>
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollStrip(-1)}
            aria-label="Scroll media thumbnails left"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-subtle)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollStrip(1)}
            aria-label="Scroll media thumbnails right"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-subtle)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal row preserving each image & video's natural orientation */}
      <div
        ref={stripRef}
        className="editorial-scroll flex items-start gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
        role="list"
        aria-label={`${projectTitle} media gallery`}
      >
        {items.map((item, idx) => {
          const hasRealMedia = Boolean(item.src || item.poster);

          return (
            <div
              key={item.id}
              role="listitem"
              className={`shrink-0 snap-start ${hasRealMedia ? "w-auto max-w-[360px]" : "w-44 sm:w-48"}`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group relative block overflow-hidden rounded-[6px] border border-[var(--color-border)] text-left shadow-[var(--shadow-subtle)] transition-all hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-card-hover)] focus-visible:border-[var(--color-accent)] ${
                  hasRealMedia
                    ? `h-48 sm:h-56 w-auto ${
                        item.type === "video" ? "bg-[#121620]" : "bg-[var(--color-surface)]"
                      }`
                    : "aspect-square w-full bg-[var(--color-surface-subtle)]"
                }`}
                aria-label={`Open ${item.type === "video" ? "video" : "image"}: ${item.slotLabel}`}
              >
                {item.type === "image" && item.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-auto max-w-[360px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : item.type === "video" && item.poster ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.poster}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-auto max-w-[360px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#18181b]/30">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-[var(--color-accent)]/90 text-white">
                        <Play className="h-4 w-4 ml-0.5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  </>
                ) : item.type === "video" && item.src ? (
                  <>
                    <video
                      src={`${item.src}#t=0.5`}
                      preload="metadata"
                      muted
                      playsInline
                      className="h-full w-auto max-w-[360px] object-contain bg-[#121620]"
                    />
                    <span className="absolute inset-0 flex flex-col items-center justify-center bg-[#121927]/30 transition-colors group-hover:bg-[#121927]/42">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-[var(--color-accent)]/90 text-white shadow-[var(--shadow-subtle)]">
                        <Play className="h-4 w-4 ml-0.5 fill-current" aria-hidden="true" />
                      </span>
                      <span className="mt-2 rounded-[2px] bg-[#121927]/75 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-white">
                        Play Video
                      </span>
                    </span>
                  </>
                ) : (
                  <MediaPlaceholder
                    label={item.slotLabel}
                    variant={item.type === "video" ? "video" : "photo"}
                    compact
                    index={String(idx + 1).padStart(2, "0")}
                    className="border-0"
                  />
                )}
              </button>

              <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-muted)] max-w-[300px]">
                {item.type === "video" ? (
                  <Film className="h-3 w-3 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                ) : (
                  <ImageIcon className="h-3 w-3 shrink-0" aria-hidden="true" />
                )}
                <span className="truncate">{item.slotLabel}</span>
              </p>
              <p className="mt-0.5 text-[11px] leading-[1.35] text-[var(--color-ink-secondary)] line-clamp-2 max-w-[260px]">
                {item.caption}
              </p>
            </div>
          );
        })}
      </div>

      {/* Lightbox & Video Player Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.slotLabel} viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f1117]/84 backdrop-blur-xs p-4 sm:p-8"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-5xl rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-frame)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] px-5 py-3.5 bg-[var(--color-bg)]">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-accent)]">
                  {selectedItem.mediaCategory} · {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </p>
                <p className="truncate text-[0.95rem] font-medium text-[var(--color-ink)]">
                  {selectedItem.slotLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close media viewer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Viewer stage (strictly preserves natural aspect ratios) */}
            <div className="flex min-h-[320px] max-h-[68vh] items-center justify-center bg-[#141416] p-4 sm:p-6">
              {selectedItem.type === "video" ? (
                selectedItem.src ? (
                  <video
                    key={selectedItem.src}
                    src={selectedItem.src}
                    poster={selectedItem.poster}
                    controls
                    playsInline
                    className="max-h-[60vh] w-auto max-w-full object-contain bg-black"
                  >
                    Your browser does not support embedded video playback.
                  </video>
                ) : (
                  <div className="w-full max-w-xl aspect-video">
                    <MediaPlaceholder
                      label={`${selectedItem.slotLabel} Video Slot`}
                      sublabel="Original video aspect ratio will be preserved automatically during playback."
                      recommendedPath={selectedItem.recommendedPath}
                      variant="video"
                      index={String(selectedIndex + 1).padStart(2, "0")}
                    />
                  </div>
                )
              ) : selectedItem.src ? (
                <div className="relative h-[58vh] w-full">
                  <Image
                    src={selectedItem.src}
                    alt={selectedItem.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="w-full max-w-md aspect-square">
                  <MediaPlaceholder
                    label={`${selectedItem.slotLabel} Image Slot`}
                    sublabel="Place the real project image at the path below and set its src in src/data/portfolio.ts."
                    recommendedPath={selectedItem.recommendedPath}
                    variant="photo"
                    index={String(selectedIndex + 1).padStart(2, "0")}
                  />
                </div>
              )}
            </div>

            {/* Caption & Previous/Next navigation */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--color-border)] px-5 py-4 bg-[var(--color-bg)]">
              <div className="max-w-2xl">
                <p className="text-[0.9rem] leading-[1.55] text-[var(--color-ink-secondary)]">
                  {selectedItem.caption}
                </p>
                {!selectedItem.src && (
                  <p className="mt-1 font-mono text-[10px] text-[var(--color-ink-muted)]">
                    Editable path: {selectedItem.recommendedPath}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous media item"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[6px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 text-[0.8rem] font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next media item"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[6px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 text-[0.8rem] font-medium text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                >
                  Next
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
