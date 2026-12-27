"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Calendar, FileText, ImageIcon, MapPin, Users } from "lucide-react";
import type { EventItem } from "@/content/types";
import { Container, SectionHeader } from "@/components/ui/EditorialPrimitives";
import {
  DocumentViewerModal,
  type DocumentModalTarget,
} from "@/components/ui/DocumentViewerModal";
import { EventMediaGallery } from "@/components/events/EventMediaGallery";

export function EventsSection({
  events,
  assetMap = {},
}: {
  events: EventItem[];
  /** Server-resolved map of recommendedPath -> public URL (prevents 404 console errors) */
  assetMap?: Record<string, string>;
}) {
  const filterTabs = useMemo(() => {
    const unique = Array.from(new Set(events.map((e) => e.category)));
    return ["All", ...unique];
  }, [events]);

  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [viewerTarget, setViewerTarget] = useState<DocumentModalTarget | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    if (activeFilter === "All") return events;
    return events.filter((e) => e.category === activeFilter);
  }, [activeFilter, events]);

  const getAssetUrl = (asset?: { src?: string; recommendedPath: string }) => {
    if (!asset) return undefined;
    if (asset.src) return asset.src;
    return assetMap[asset.recommendedPath];
  };

  return (
    <section
      id="events"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/55 py-12 md:py-16 scroll-mt-16"
    >
      <Container>
        <SectionHeader
          index="07"
          eyebrow="Community & Learning"
          title="Events and Participation"
          description="Project expos, ideathons, hackathons, and hands-on workshops, clearly documenting participation, team leadership, and project milestones."
        />

        {/* Sleek pill category filter bar */}
        <div className="mb-7 flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter events by category"
          >
            {filterTabs.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-full px-3.5 py-1.5 font-sans text-[0.8rem] font-medium transition-all ${
                    active
                      ? "bg-[var(--color-ink)] text-white shadow-[var(--shadow-subtle)]"
                      : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-[10px] uppercase tracking-[0.11em] text-[var(--color-ink-muted)]">
            {filtered.length} {filtered.length === 1 ? "Entry" : "Entries"}
          </p>
        </div>

        {/* Clean editorial event cards */}
        <div className="space-y-5">
          {filtered.map((evt) => {
            const mainPhotoUrl = !failedPhotos[evt.id] ? getAssetUrl(evt.photo) : undefined;
            const certificateUrl = getAssetUrl(evt.certificate);
            const showCertAsVisual = Boolean(
              !evt.photo && certificateUrl && evt.certificate?.fileType !== "pdf"
            );
            const hasLeftVisual = Boolean(evt.photo || showCertAsVisual);
            const hasGallery = Boolean(evt.media && evt.media.length > 0);

            return (
              <article
                key={evt.id}
                className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-start">
                  {evt.photo && (
                    <div className="lg:col-span-4">
                      <button
                        type="button"
                        onClick={() =>
                          setViewerTarget({
                            title: `${evt.eventName} Photograph`,
                            subtitle: `${evt.category} · ${evt.organizer}`,
                            src: mainPhotoUrl,
                            fileType: "image",
                            alt: evt.photo?.alt ?? evt.eventName,
                            recommendedPath: evt.photo?.recommendedPath ?? "",
                          })
                        }
                        aria-label={`View main photograph for ${evt.eventName}`}
                        className={`group relative block aspect-[16/10] w-full overflow-hidden rounded-[8px] border border-[var(--color-border)] text-left transition-all duration-200 hover:border-[var(--color-accent)] ${
                          mainPhotoUrl ? "bg-[#f8f8f6] p-1.5" : "bg-[var(--color-surface-subtle)]"
                        }`}
                      >
                        {mainPhotoUrl ? (
                          <div className="relative h-full w-full">
                            <Image
                              src={mainPhotoUrl}
                              alt={evt.photo.alt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 380px"
                              onError={() =>
                                setFailedPhotos((prev) => ({ ...prev, [evt.id]: true }))
                              }
                              className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                            />
                          </div>
                        ) : (
                          <div className="editorial-grid-pattern flex h-full w-full flex-col items-center justify-center p-4 text-center">
                            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-accent)]">
                              <ImageIcon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <p className="text-[0.8rem] font-medium text-[var(--color-ink)]">
                              Main Event Photograph
                            </p>
                          </div>
                        )}
                      </button>
                    </div>
                  )}

                  {showCertAsVisual && evt.certificate && certificateUrl && (
                    <div className="lg:col-span-4">
                      <button
                        type="button"
                        onClick={() =>
                          setViewerTarget({
                            title: `${evt.eventName} Certificate`,
                            subtitle: evt.outcomeNote,
                            src: certificateUrl,
                            fileType: evt.certificate?.fileType ?? "image",
                            alt: evt.certificate?.alt ?? evt.eventName,
                            recommendedPath: evt.certificate?.recommendedPath ?? "",
                          })
                        }
                        aria-label={`Enlarge certificate for ${evt.eventName}`}
                        className="group relative block aspect-[1.42/1] w-full overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[#f8f8f6] p-1.5 text-left transition-all duration-200 hover:border-[var(--color-accent)]"
                      >
                        <div className="relative h-full w-full">
                          <Image
                            src={certificateUrl}
                            alt={evt.certificate.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 380px"
                            className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                        </div>
                      </button>
                    </div>
                  )}

                  <div className={hasLeftVisual ? "lg:col-span-8 min-w-0" : "lg:col-span-12 min-w-0"}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent)]">
                          {evt.category}
                        </span>
                        <span className="inline-block rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-secondary)]">
                          {evt.outcomeType}
                        </span>
                      </div>
                      <span className="font-mono text-[10.5px] text-[var(--color-ink-muted)]">
                        {evt.outcomeNote}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-[clamp(1.16rem,1.8vw,1.38rem)] font-semibold tracking-[-0.025em] leading-[1.24] text-[var(--color-ink)]">
                      {evt.eventName}
                    </h3>

                    <p className="mt-1 text-[0.88rem] font-medium text-[var(--color-ink-secondary)]">
                      {evt.organizer}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.82rem] text-[var(--color-ink-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                        <span>{evt.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                        <span>{evt.location}</span>
                      </span>
                    </div>

                    <p className="mt-3.5 text-[0.92rem] leading-[1.66] text-[var(--color-ink-secondary)]">
                      {evt.participationDetails}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      {evt.teamOrProject ? (
                        <div className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-[0.82rem] text-[var(--color-ink)]">
                          <Users className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
                          <span className="font-medium">{evt.teamOrProject}</span>
                        </div>
                      ) : (
                        <span />
                      )}

                      {evt.certificate && (
                        <button
                          type="button"
                          onClick={() =>
                            setViewerTarget({
                              title: `${evt.eventName} Certificate`,
                              subtitle: evt.outcomeNote,
                              src: certificateUrl,
                              fileType: evt.certificate?.fileType ?? "image",
                              alt: evt.certificate?.alt ?? evt.eventName,
                              recommendedPath: evt.certificate?.recommendedPath ?? "",
                            })
                          }
                          className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)]/60 px-3.5 text-[0.8rem] font-medium text-[var(--color-accent)] transition-colors hover:bg-[var(--color-accent)] hover:text-white"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          View Certificate
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {hasGallery && evt.media && (
                  <EventMediaGallery
                    eventId={evt.id}
                    eventName={evt.eventName}
                    media={evt.media}
                    assetMap={assetMap}
                  />
                )}
              </article>
            );
          })}
        </div>
      </Container>

      <DocumentViewerModal
        target={viewerTarget}
        onClose={() => setViewerTarget(null)}
      />
    </section>
  );
}
