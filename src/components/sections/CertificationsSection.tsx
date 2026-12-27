"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, FileCheck2 } from "lucide-react";
import type { CertificationItem } from "@/content/types";
import {
  Container,
  SectionHeader,
} from "@/components/ui/EditorialPrimitives";
import { MediaPlaceholder } from "@/components/projects/ProjectMediaPlaceholder";
import {
  DocumentViewerModal,
  type DocumentModalTarget,
} from "@/components/ui/DocumentViewerModal";

function CertificationCard({
  cert,
  index,
  onOpen,
}: {
  cert: CertificationItem;
  index: number;
  onOpen: (target: DocumentModalTarget) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  const visibleImageSrc =
    cert.certificate.previewSrc ??
    (cert.certificate.src && cert.certificate.fileType !== "pdf"
      ? cert.certificate.src
      : undefined);

  const openModal = () =>
    onOpen({
      title: cert.title,
      subtitle: `${cert.issuer}${cert.gradeOrScore ? ` · ${cert.gradeOrScore}` : ""}`,
      src: cert.certificate.src,
      previewSrc: cert.certificate.previewSrc,
      fileType: cert.certificate.fileType ?? "pdf",
      alt: cert.certificate.alt,
      recommendedPath: cert.certificate.recommendedPath,
      metadata: [
        { label: "Issuing Organization", value: cert.issuer },
        { label: "Grade / Score", value: cert.gradeOrScore ?? "Pending" },
        { label: "Completion Year", value: cert.year },
      ],
    });

  return (
    <article className="group flex flex-col overflow-hidden rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--color-accent-border)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5">
      <button
        type="button"
        onClick={openModal}
        className={`relative aspect-[1.42/1] w-full overflow-hidden border-b border-[var(--color-border)] text-left ${
          visibleImageSrc ? "bg-white p-3" : "bg-[var(--color-surface-subtle)]"
        }`}
        aria-label={`View certificate for ${cert.title}`}
      >
        {visibleImageSrc ? (
          <div className="relative h-full w-full">
            <Image
              src={visibleImageSrc}
              alt={cert.certificate.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              className="object-contain transition-transform duration-300 group-hover:scale-[1.025]"
            />
          </div>
        ) : cert.certificate.src && cert.certificate.fileType === "pdf" ? (
          <div className="flex h-full w-full flex-col justify-between bg-[var(--color-accent)] p-4 text-white">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.12em] text-white/75">
              <span>CERT {String(index + 1).padStart(2, "0")}</span>
              <span className="rounded-full border border-white/30 px-2 py-0.5 text-[8px] text-white">
                PDF Verified
              </span>
            </div>
            <div className="my-auto flex flex-col items-center text-center">
              <FileCheck2 className="mb-2 h-7 w-7 text-white/95" aria-hidden="true" />
              <p className="line-clamp-2 font-heading text-[0.8rem] font-semibold leading-snug text-white">
                {cert.issuer}
              </p>
            </div>
          </div>
        ) : (
          <MediaPlaceholder
            index={String(index + 1).padStart(2, "0")}
            label={cert.issuer}
            variant="certificate"
            compact
            className="border-0"
          />
        )}
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
          <span className="leading-snug text-[var(--color-ink-secondary)] line-clamp-2">
            {cert.issuer}
          </span>
          <span className="shrink-0 whitespace-nowrap">{cert.year}</span>
        </div>

        <h4 className="mt-2.5 font-heading text-[1.03rem] font-semibold leading-[1.3] tracking-[-0.02em] text-[var(--color-ink)]">
          {cert.title}
        </h4>

        {cert.gradeOrScore && (
          <p className="mt-3 inline-flex self-start rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--color-accent)]">
            {cert.gradeOrScore}
          </p>
        )}

        {/* Expandable credential metadata keeps grid crisp and balanced */}
        {cert.notes && (
          <div className="mt-2.5">
            {expanded && (
              <p className="mb-2 rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-[0.78rem] leading-[1.5] text-[var(--color-ink-secondary)]">
                {cert.notes}
              </p>
            )}
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
            >
              <span>{expanded ? "Hide Details" : "Details"}</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform duration-150 ${expanded ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-[var(--color-border)]/70 flex items-center justify-between">
          <button
            type="button"
            onClick={openModal}
            className="editorial-link text-[0.82rem] font-medium text-[var(--color-accent)]"
          >
            View Certificate
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
            {cert.certificate.fileType === "pdf" ? "PDF" : "Image"}
          </span>
        </div>
      </div>
    </article>
  );
}

export function CertificationsSection({
  certifications,
}: {
  certifications: CertificationItem[];
}) {
  const [viewerTarget, setViewerTarget] = useState<DocumentModalTarget | null>(null);

  const nptelCerts = certifications.filter((c) => c.group === "nptel");
  const additionalCerts = certifications.filter((c) => c.group === "additional");

  return (
    <section
      id="certifications"
      className="border-t border-[var(--color-border)] py-12 md:py-16 scroll-mt-16"
    >
      <Container>
        <SectionHeader
          index="08"
          eyebrow="Verified Learning"
          title="Certifications"
          description="Five NPTEL course certifications alongside nine cybersecurity, networking, Linux, database, and AI credentials."
        />

        {/* NPTEL grid */}
        <div className="mb-11">
          <div className="mb-5 flex items-baseline justify-between border-b border-[var(--color-border)] pb-2.5">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-[var(--color-ink)]">
              NPTEL Certifications
            </h3>
            <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
              {nptelCerts.length} Individual Entries
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {nptelCerts.map((cert, idx) => (
              <CertificationCard
                key={cert.id}
                cert={cert}
                index={idx}
                onOpen={setViewerTarget}
              />
            ))}
          </div>
        </div>

        {/* Additional Cybersecurity & Technical Credentials */}
        <div>
          <div className="mb-5 flex items-baseline justify-between border-b border-[var(--color-border)] pb-2.5">
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-[var(--color-ink)]">
              Cybersecurity &amp; Technical Credentials
            </h3>
            <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
              {additionalCerts.length} Entries
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {additionalCerts.map((cert, idx) => (
              <CertificationCard
                key={cert.id}
                cert={cert}
                index={idx + nptelCerts.length}
                onOpen={setViewerTarget}
              />
            ))}
          </div>
        </div>
      </Container>

      <DocumentViewerModal
        target={viewerTarget}
        onClose={() => setViewerTarget(null)}
      />
    </section>
  );
}
