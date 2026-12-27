"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Award, FileText, ImageIcon } from "lucide-react";
import type { AchievementItem, EventMediaItem } from "@/content/types";
import {
  Container,
  SectionHeader,
  Reveal,
} from "@/components/ui/EditorialPrimitives";
import { MediaPlaceholder } from "@/components/projects/ProjectMediaPlaceholder";
import {
  DocumentViewerModal,
  type DocumentModalTarget,
} from "@/components/ui/DocumentViewerModal";
import { EventMediaGallery } from "@/components/events/EventMediaGallery";

export function AchievementsSection({
  achievements,
}: {
  achievements: AchievementItem[];
}) {
  const [viewerTarget, setViewerTarget] = useState<DocumentModalTarget | null>(null);

  const assetMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const item of achievements) {
      if (item.media) {
        for (const m of item.media) {
          if (m.src) {
            map[m.recommendedPath] = m.src;
          }
        }
      }
    }
    return map;
  }, [achievements]);

  return (
    <section
      id="achievements"
      className="border-t border-[var(--color-border)] py-12 md:py-16 scroll-mt-16"
    >
      <Container>
        <SectionHeader
          index="06"
          eyebrow="Recognition"
          title="Achievements and Awards"
          description="Competitive hackathon victories, ethical AI track recognition, and academic honours."
        />

        <div className="space-y-5">
          {achievements.map((item, idx) => {
            const isMajorWin = Boolean(item.prize);
            const galleryMedia: EventMediaItem[] = (item.media ?? []).map((m) => ({
              id: m.id,
              type: m.type ?? "image",
              src: m.src,
              poster: m.poster,
              alt: m.alt,
              caption: m.caption,
              slotLabel: m.slotLabel,
              recommendedPath: m.recommendedPath,
              mediaCategory: m.mediaCategory,
            }));

            return (
              <Reveal key={item.id} delay={idx * 0.04}>
                <article
                  className={`rounded-[12px] border bg-[var(--color-surface)] p-6 sm:p-7 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:shadow-[var(--shadow-card-hover)] ${
                    isMajorWin
                      ? "border-[var(--color-accent-border)]/80 hover:border-[var(--color-accent)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-border-strong)]"
                  }`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left award highlight column */}
                    <div className="lg:col-span-3 lg:border-r lg:border-[var(--color-border)] lg:pr-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                        Award {String(idx + 1).padStart(2, "0")} · {item.date}
                      </p>
                      <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-3 py-1 text-[var(--color-accent)]">
                        <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="font-sans text-[0.78rem] font-semibold leading-tight">
                          {item.recognition}
                        </span>
                      </div>
                      {item.prize && (
                        <p className="mt-4 font-heading text-[2.15rem] font-semibold tracking-[-0.035em] leading-none text-[var(--color-ink)]">
                          {item.prize}
                        </p>
                      )}
                      {item.track && (
                        <p className="mt-3 text-[0.83rem] leading-[1.45] text-[var(--color-ink-muted)]">
                          Track:{" "}
                          <span className="font-medium text-[var(--color-ink)]">
                            {item.track}
                          </span>
                        </p>
                      )}
                    </div>

                    {/* Center narrative */}
                    <div className="lg:col-span-5">
                      <h3 className="font-heading text-[1.42rem] font-semibold leading-[1.22] tracking-[-0.025em] text-[var(--color-ink)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--color-ink-muted)]">
                        {item.organization}
                      </p>
                      <p className="mt-3.5 text-[0.94rem] leading-[1.66] text-[var(--color-ink-secondary)] max-w-[54ch]">
                        {item.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2.5">
                        {item.certificate.src && (
                          <button
                            type="button"
                            onClick={() =>
                              setViewerTarget({
                                title: `${item.title} Certificate`,
                                subtitle: `${item.recognition}${item.prize ? ` · ${item.prize}` : ""}`,
                                src: item.certificate.src,
                                fileType: item.certificate.fileType ?? "image",
                                alt: item.certificate.alt,
                                recommendedPath: item.certificate.recommendedPath,
                                metadata: [
                                  { label: "Recognition", value: item.recognition },
                                  { label: "Organization", value: item.organization },
                                  { label: "Date", value: item.date },
                                ],
                              })
                            }
                            className="inline-flex h-9 items-center gap-2 rounded-[6px] bg-[var(--color-accent)] px-3.5 text-[0.8rem] font-medium text-white shadow-[var(--shadow-subtle)] transition-all hover:bg-[var(--color-accent-hover)]"
                          >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            View Certificate
                          </button>
                        )}

                        {item.photo.src && (
                          <button
                            type="button"
                            onClick={() =>
                              setViewerTarget({
                                title: `${item.title} Award Photograph`,
                                subtitle: item.organization,
                                src: item.photo.src,
                                fileType: "image",
                                alt: item.photo.alt,
                                recommendedPath: item.photo.recommendedPath,
                                metadata: [
                                  { label: "Event", value: item.title },
                                  { label: "Outcome", value: item.recognition },
                                  { label: "Prize", value: item.prize ?? "Academic Recognition" },
                                ],
                              })
                            }
                            className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3.5 text-[0.8rem] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
                          >
                            <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                            Award Photo
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Right uncropped visual previews */}
                    <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                      {item.certificate.src || !item.photo.src ? (
                        <button
                          type="button"
                          onClick={() =>
                            setViewerTarget({
                              title: `${item.title} Certificate`,
                              subtitle: item.recognition,
                              src: item.certificate.src,
                              fileType: item.certificate.fileType ?? "image",
                              alt: item.certificate.alt,
                              recommendedPath: item.certificate.recommendedPath,
                            })
                          }
                          className={`group relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-[var(--color-border)] shadow-[var(--shadow-subtle)] transition-all hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-card-hover)] ${
                            item.certificate.src
                              ? "bg-[#f8f8f6] p-2"
                              : "bg-[var(--color-surface-subtle)]"
                          }`}
                          aria-label={`Inspect certificate for ${item.title}`}
                        >
                          {item.certificate.src ? (
                            <div className="relative h-full w-full">
                              <Image
                                src={item.certificate.src}
                                alt={item.certificate.alt}
                                fill
                                sizes="(max-width: 1024px) 42vw, 220px"
                                className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                            </div>
                          ) : (
                            <MediaPlaceholder
                              label="Certificate"
                              variant="certificate"
                              compact
                              className="border-0"
                            />
                          )}
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={() =>
                          setViewerTarget({
                            title: `${item.title} Award Photograph`,
                            subtitle: item.organization,
                            src: item.photo.src,
                            fileType: "image",
                            alt: item.photo.alt,
                            recommendedPath: item.photo.recommendedPath,
                          })
                        }
                        className={`group relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-[var(--color-border)] shadow-[var(--shadow-subtle)] transition-all hover:border-[var(--color-accent)] hover:shadow-[var(--shadow-card-hover)] ${
                          !item.certificate.src && item.photo.src ? "col-span-2" : ""
                        } ${
                          item.photo.src
                            ? "bg-[#f8f8f6] p-2"
                            : "bg-[var(--color-surface-subtle)]"
                        }`}
                        aria-label={`Inspect award photo for ${item.title}`}
                      >
                        {item.photo.src ? (
                          <div className="relative h-full w-full">
                            <Image
                              src={item.photo.src}
                              alt={item.photo.alt}
                              fill
                              sizes="(max-width: 1024px) 42vw, 220px"
                              className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </div>
                        ) : (
                          <MediaPlaceholder
                            label="Award Photo"
                            variant="photo"
                            compact
                            className="border-0"
                          />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Uncropped horizontal gallery for extra achievement photos & videos */}
                  {galleryMedia.length > 0 && (
                    <EventMediaGallery
                      eventId={item.id}
                      eventName={item.title}
                      media={galleryMedia}
                      assetMap={assetMap}
                    />
                  )}
                </article>
              </Reveal>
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
