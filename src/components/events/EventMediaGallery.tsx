"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  ImageIcon,
  Play,
  X,
} from "lucide-react";
import type { EventMediaItem } from "@/content/types";

interface EventMediaGalleryProps {
  eventId: string;
  eventName: string;
  media: EventMediaItem[];
  /** Server-verified map of recommendedPath -> public URL to avoid 404 console errors */
  assetMap: Record<string, string>;
}

/**
 * Reusable, responsive, horizontally scrollable media gallery supporting
 * images and videos with drag-to-scroll, scroll snapping, progress bar,
 * keyboard-accessible lightbox image viewer, and resource-safe video player.
 */
export function EventMediaGallery({
  eventId,
  eventName,
  media,
  assetMap,
}: EventMediaGalleryProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(media.length > 1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedKeys, setFailedKeys] = useState<Record<string, boolean>>({});

  const imageCount = useMemo(
    () => media.filter((item) => item.type === "image").length,
    [media]
  );
  const videoCount = useMemo(
    () => media.filter((item) => item.type === "video").length,
    [media]
  );

  const resolveSrc = useCallback(
    (item: EventMediaItem) => {
      if (item.src) return item.src;
      return assetMap[item.recommendedPath];
    },
    [assetMap]
  );

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(maxScroll > 4 && el.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 1);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;
    window.addEventListener("resize", updateScrollState);
    el.addEventListener("scroll", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("resize", updateScrollState);
      el.removeEventListener("scroll", updateScrollState);
    };
  }, [updateScrollState, media.length]);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-event-media-card]");
    const step = card ? card.offsetWidth + 12 : 240;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  // Pointer drag-to-scroll for mouse users
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const el = trackRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDown) return;
    const el = trackRef.current;
    if (!el) return;
    const deltaX = e.clientX - dragStateRef.current.startX;
    if (Math.abs(deltaX) > 6) {
      dragStateRef.current.moved = true;
    }
    el.scrollLeft = dragStateRef.current.startScrollLeft - deltaX;
  };

  const endDrag = () => {
    dragStateRef.current.isDown = false;
    setIsDragging(false);
    // Reset moved flag on next tick so click handler can suppress drag-releases
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  // Release active video resources cleanly whenever modal closes or changes
  const releaseVideo = useCallback(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.removeAttribute("src");
      vid.load();
    }
  }, []);

  const closeModal = useCallback(() => {
    releaseVideo();
    setSelectedIndex(null);
  }, [releaseVideo]);

  const showPrev = useCallback(() => {
    releaseVideo();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + media.length) % media.length
    );
  }, [media.length, releaseVideo]);

  const showNext = useCallback(() => {
    releaseVideo();
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % media.length
    );
  }, [media.length, releaseVideo]);

  // Keyboard navigation + scroll lock when modal is open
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

  // Ensure video stops & unloads on component unmount
  useEffect(() => {
    return () => releaseVideo();
  }, [releaseVideo]);

  const markFailed = (key: string) => {
    setFailedKeys((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  const selectedItem = selectedIndex !== null ? media[selectedIndex] : null;
  const selectedKey =
    selectedItem && selectedIndex !== null
      ? `${eventId}-${selectedIndex}-${selectedItem.recommendedPath}`
      : "";
  const selectedSrc =
    selectedItem && !failedKeys[selectedKey] ? resolveSrc(selectedItem) : undefined;

  if (media.length === 0) return null;

  return (
    <div className="mt-4 pt-4 border-t border-[var(--color-border)]">
      {/* Gallery header bar */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-ink)]">
            Event Media Gallery
          </span>
          <span className="rounded-[4px] border border-[var(--color-border)] bg-[var(--color-bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-ink-muted)]">
            {imageCount} {imageCount === 1 ? "Photo" : "Photos"}
            {videoCount > 0 ? ` · ${videoCount} ${videoCount === 1 ? "Video" : "Videos"}` : ""}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            disabled={!canPrev}
            aria-label={`Scroll ${eventName} media gallery left`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-subtle)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            disabled={!canNext}
            aria-label={`Scroll ${eventName} media gallery right`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-[var(--shadow-subtle)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:opacity-35 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Horizontally scrollable snap track */}
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        role="list"
        aria-label={`${eventName} media gallery`}
        className={`flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {media.map((item, idx) => {
          const itemKey = `${eventId}-${idx}-${item.recommendedPath}`;
          const src = !failedKeys[itemKey] ? resolveSrc(item) : undefined;
          const isVideo = item.type === "video";
          const displayLabel = item.slotLabel ?? item.alt;

          return (
            <div
              key={itemKey}
              role="listitem"
              data-event-media-card
              className={`shrink-0 snap-start ${src ? "w-auto max-w-[320px]" : "w-[180px] sm:w-[205px] lg:w-[215px]"}`}
            >
              <button
                type="button"
                onClick={() => {
                  if (dragStateRef.current.moved) return;
                  setSelectedIndex(idx);
                }}
                aria-label={`Open ${isVideo ? "video" : "image"} ${idx + 1} of ${media.length}: ${item.alt}`}
                className={`group relative block overflow-hidden rounded-[6px] border border-[var(--color-border)] text-left shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-card-hover)] focus-visible:border-[var(--color-accent)] ${
                  src
                    ? `h-40 sm:h-44 w-auto ${isVideo ? "bg-[#131d2f]" : "bg-[var(--color-surface)]"}`
                    : "aspect-[4/3] w-full bg-[var(--color-surface-subtle)]"
                }`}
              >
                {src && !isVideo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={src}
                    alt={item.alt}
                    loading="lazy"
                    draggable={false}
                    onError={() => markFailed(itemKey)}
                    className="h-full w-auto max-w-[320px] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                ) : src && isVideo ? (
                  <>
                    <video
                      src={`${src}#t=0.5`}
                      poster={item.poster}
                      preload="metadata"
                      muted
                      playsInline
                      onError={() => markFailed(itemKey)}
                      className="h-full w-auto max-w-[320px] object-contain bg-[#131d2f]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-[#121927]/35 transition-colors group-hover:bg-[#121927]/45">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/85 bg-[var(--color-accent)]/90 text-white shadow-[var(--shadow-subtle)] transition-transform duration-200 group-hover:scale-105">
                        <Play className="h-4 w-4 ml-0.5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  </>
                ) : (
                  <div className="editorial-grid-pattern relative flex h-full w-full flex-col items-center justify-center p-3 text-center">
                    <span className="absolute top-2 left-2 rounded-[3px] bg-[var(--color-surface)]/90 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--color-ink-muted)] border border-[var(--color-border)]">
                      {isVideo ? "VIDEO" : String(idx + 1).padStart(2, "0")}
                    </span>
                    <div
                      className={`mb-2 flex items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)] shadow-[var(--shadow-subtle)] transition-transform duration-200 group-hover:scale-105 ${
                        isVideo ? "h-10 w-10 rounded-full" : "h-9 w-9 rounded-[6px]"
                      }`}
                    >
                      {isVideo ? (
                        <Play className="h-4 w-4 ml-0.5 fill-current" aria-hidden="true" />
                      ) : (
                        <ImageIcon className="h-4 w-4" aria-hidden="true" />
                      )}
                    </div>
                    <span className="line-clamp-2 max-w-[18ch] text-[11px] font-medium leading-snug text-[var(--color-ink)]">
                      {displayLabel}
                    </span>
                  </div>
                )}

                {/* Subtle media-type corner badge when real media is rendered */}
                {src && (
                  <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-[3px] bg-[#141b29]/75 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-white">
                    {isVideo ? (
                      <>
                        <Film className="h-2.5 w-2.5" aria-hidden="true" />
                        Video
                      </>
                    ) : (
                      <span>{String(idx + 1).padStart(2, "0")}</span>
                    )}
                  </span>
                )}
              </button>

              <p className="mt-1.5 flex items-center gap-1.5 text-[11px] leading-snug text-[var(--color-ink-secondary)]">
                {isVideo ? (
                  <Film className="h-3 w-3 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                ) : (
                  <ImageIcon className="h-3 w-3 shrink-0 text-[var(--color-ink-muted)]" aria-hidden="true" />
                )}
                <span className="truncate" title={item.alt}>
                  {item.caption ?? item.alt}
                </span>
              </p>
            </div>
          );
        })}
      </div>

      {/* Subtle scroll progress bar */}
      <div className="mt-2 flex items-center gap-3">
        <div
          className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-[var(--color-border)]"
          aria-hidden="true"
        >
          <div
            className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-150 ease-out"
            style={{
              width: `${Math.max(18, Math.round(scrollProgress * 100))}%`,
            }}
          />
        </div>
        <span className="shrink-0 font-mono text-[10px] text-[var(--color-ink-muted)]">
          {media.length} items
        </span>
      </div>

      {/* Full-screen Image & Video Lightbox Modal */}
      {selectedItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${eventName} media viewer: ${selectedItem.alt}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f131c]/88 p-3 sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative flex w-full max-w-5xl max-h-[92vh] flex-col overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-frame)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-center justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 sm:px-5 py-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-accent)]">
                  {selectedItem.type === "video" ? "Video Player" : "Image Viewer"} ·{" "}
                  {selectedIndex + 1} / {media.length}
                </p>
                <p className="truncate font-heading text-[0.95rem] font-semibold text-[var(--color-ink)]">
                  {eventName}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close media viewer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Viewer stage (preserves natural aspect ratio for both images and videos) */}
            <div className="relative flex min-h-[280px] sm:min-h-[380px] max-h-[68vh] flex-1 items-center justify-center bg-[#12151c] p-3 sm:p-5">
              {selectedItem.type === "video" ? (
                selectedSrc ? (
                  <video
                    ref={videoRef}
                    key={selectedSrc}
                    src={selectedSrc}
                    poster={selectedItem.poster}
                    controls
                    playsInline
                    preload="metadata"
                    onError={() => markFailed(selectedKey)}
                    className="max-h-[62vh] w-auto max-w-full rounded-[4px] bg-black object-contain"
                  >
                    Your browser does not support HTML5 video playback.
                  </video>
                ) : (
                  <div className="editorial-grid-pattern flex aspect-video w-full max-w-xl flex-col items-center justify-center rounded-[6px] border border-[var(--color-border)] p-6 text-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)]">
                      <Play className="h-5 w-5 ml-0.5 fill-current" aria-hidden="true" />
                    </div>
                    <p className="font-heading text-[1rem] font-semibold text-[var(--color-ink)]">
                      {selectedItem.alt}
                    </p>
                    <p className="mt-1.5 max-w-[40ch] text-[0.84rem] text-[var(--color-ink-secondary)]">
                      Video file not yet uploaded. Once added, full playback controls (play, pause, volume, fullscreen, and seeking) will appear here preserving the original aspect ratio.
                    </p>
                    <p className="mt-3 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--color-ink-muted)]">
                      public{selectedItem.recommendedPath.startsWith("/") ? "" : "/"}
                      {selectedItem.recommendedPath}
                    </p>
                  </div>
                )
              ) : selectedSrc ? (
                <div className="relative h-[58vh] sm:h-[62vh] w-full">
                  <Image
                    src={selectedSrc}
                    alt={selectedItem.alt}
                    fill
                    sizes="92vw"
                    onError={() => markFailed(selectedKey)}
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="editorial-grid-pattern flex aspect-[4/3] w-full max-w-md flex-col items-center justify-center rounded-[6px] border border-[var(--color-border)] p-6 text-center">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-[6px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)]">
                    <ImageIcon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-heading text-[1rem] font-semibold text-[var(--color-ink)]">
                    {selectedItem.alt}
                  </p>
                  <p className="mt-1.5 max-w-[36ch] text-[0.84rem] text-[var(--color-ink-secondary)]">
                    Image file not yet uploaded at the configured path below.
                  </p>
                  <p className="mt-3 rounded-[4px] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--color-ink-muted)]">
                    public{selectedItem.recommendedPath.startsWith("/") ? "" : "/"}
                    {selectedItem.recommendedPath}
                  </p>
                </div>
              )}

              {/* Floating side nav buttons for desktop convenience */}
              {media.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous media item"
                    className="hidden sm:inline-flex absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#121927]/70 text-white transition-colors hover:bg-[var(--color-accent)]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next media item"
                    className="hidden sm:inline-flex absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#121927]/70 text-white transition-colors hover:bg-[var(--color-accent)]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Modal footer with caption & navigation */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[var(--color-border)] bg-[var(--color-bg)] px-4 sm:px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-[0.88rem] leading-[1.5] text-[var(--color-ink-secondary)]">
                  {selectedItem.caption ?? selectedItem.alt}
                </p>
                {selectedSrc && (
                  <p className="mt-0.5 truncate font-mono text-[10px] text-[var(--color-ink-muted)]">
                    {selectedIndex + 1} / {media.length} · Use arrow keys to navigate or Esc to close
                  </p>
                )}
              </div>

              {media.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 text-[0.78rem] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 text-[0.78rem] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
