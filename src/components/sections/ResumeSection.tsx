"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Download, ExternalLink, Eye, FileText } from "lucide-react";
import { RESUME_URL } from "@/content/contact";
import { SITE_PROFILE } from "@/content/profile";
import { Container } from "@/components/ui/EditorialPrimitives";
import {
  DocumentViewerModal,
  type DocumentModalTarget,
} from "@/components/ui/DocumentViewerModal";

const RESUME_PREVIEW_SRC = "/assets/resume/haritha-resume-preview.jpg";

export function ResumeSection() {
  const [viewerTarget, setViewerTarget] = useState<DocumentModalTarget | null>(null);

  const openPreview = () => {
    setViewerTarget({
      title: `${SITE_PROFILE.name} Resume (PDF)`,
      subtitle: `${SITE_PROFILE.degree} (${SITE_PROFILE.specialization}) · ${SITE_PROFILE.institution}`,
      src: RESUME_URL,
      previewSrc: RESUME_PREVIEW_SRC,
      fileType: "pdf",
      alt: `${SITE_PROFILE.name} resume PDF preview`,
      recommendedPath: "public/assets/resume/HARITHA_RESUME.pdf",
      metadata: [
        { label: "Document", value: SITE_PROFILE.resume.fileName },
        { label: "Format", value: "PDF (Preview & Download)" },
        { label: "Location", value: "public/assets/resume/" },
      ],
    });
  };

  return (
    <section
      id="resume"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/55 py-12 md:py-16 scroll-mt-16"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 lg:p-10 shadow-[var(--shadow-subtle)]">
          {/* Left summary & action buttons */}
          <div className="lg:col-span-6">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="inline-flex h-5 items-center rounded-[4px] bg-[var(--color-accent-tint)] px-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--color-accent)]">
                11
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                Curriculum Vitae
              </span>
            </div>
            <h2 className="heading-section">Resume Preview &amp; Download</h2>
            <p className="mt-3.5 max-w-[52ch] text-[0.95rem] leading-[1.68] text-[var(--color-ink-muted)]">
              Preview the PDF directly in-page or download a copy covering academic specialization, featured software and hardware projects, hackathon awards, and verified certifications.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1 font-mono text-[10px] text-[var(--color-ink-muted)]">
              <FileText className="h-3 w-3 text-[var(--color-accent)]" aria-hidden="true" />
              <span>{SITE_PROFILE.resume.lastUpdatedLabel}</span>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={RESUME_URL}
                download={SITE_PROFILE.resume.fileName}
                className="btn-primary"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF Resume
              </a>
              <button
                type="button"
                onClick={openPreview}
                className="btn-secondary"
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                Preview Resume
              </button>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Open PDF in New Tab
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right crisp framed document preview sheet */}
          <div className="lg:col-span-6">
            <div className="mx-auto max-w-[420px] lg:ml-auto lg:mr-0 overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-frame)]">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e2e2dd]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e2e2dd]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e2e2dd]" />
                </div>
                <span className="truncate px-2 font-mono text-[10px] text-[var(--color-ink-muted)]">
                  {SITE_PROFILE.resume.fileName}
                </span>
                <button
                  type="button"
                  onClick={openPreview}
                  className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent)] hover:underline"
                >
                  Expand
                </button>
              </div>
              <button
                type="button"
                onClick={openPreview}
                aria-label={`Open full preview of ${SITE_PROFILE.resume.fileName}`}
                className="group relative block aspect-[1/1.414] max-h-[420px] w-full overflow-hidden bg-white p-2 text-left"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={RESUME_PREVIEW_SRC}
                    alt={`${SITE_PROFILE.name} resume page 1 preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </div>
              </button>
            </div>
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
