"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Download, X } from "lucide-react";
import { MediaPlaceholder } from "@/components/projects/ProjectMediaPlaceholder";

export interface DocumentModalTarget {
  title: string;
  subtitle?: string;
  src?: string;
  /** Optional rendered image preview for instant display of PDF certificates */
  previewSrc?: string;
  fileType?: "image" | "pdf";
  alt: string;
  recommendedPath: string;
  metadata?: { label: string; value: string }[];
}

export function DocumentViewerModal({
  target,
  onClose,
}: {
  target: DocumentModalTarget | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!target) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [target, onClose]);

  if (!target) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${target.title} viewer`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0f1117]/80 backdrop-blur-xs p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden shadow-[var(--shadow-frame)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-accent)]">
              {target.fileType === "pdf" ? "Certificate PDF Viewer" : "Document Viewer"}
            </p>
            <h3 className="mt-1 font-heading text-[1.18rem] font-semibold tracking-[-0.02em] leading-tight text-[var(--color-ink)]">
              {target.title}
            </h3>
            {target.subtitle && (
              <p className="mt-0.5 text-[0.86rem] text-[var(--color-ink-muted)]">
                {target.subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {target.src && (
              <a
                href={target.src}
                download
                className="inline-flex h-9 items-center gap-1.5 rounded-[6px] bg-[var(--color-accent)] px-3.5 text-[0.8rem] font-medium text-white hover:bg-[var(--color-accent-hover)] transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close document viewer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-ink)] transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="bg-[#111318] p-4 sm:p-6 flex items-center justify-center min-h-[320px] max-h-[68vh]">
          {target.previewSrc ? (
            <div className="relative h-[62vh] w-full">
              <Image
                src={target.previewSrc}
                alt={target.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          ) : target.src && target.fileType === "pdf" ? (
            <div className="h-[62vh] w-full flex flex-col bg-white rounded-[8px] overflow-hidden">
              <iframe
                src={`${target.src}#view=FitH`}
                title={target.title}
                className="flex-1 w-full bg-white border-0"
              />
              <div className="border-t border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 text-center font-mono text-[10px] text-[var(--color-ink-muted)]">
                If the embedded preview doesn&apos;t display in your browser,{" "}
                <a
                  href={target.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent)] underline underline-offset-2"
                >
                  open PDF directly in a new tab
                </a>
                .
              </div>
            </div>
          ) : target.src ? (
            <div className="relative h-[58vh] w-full">
              <Image
                src={target.src}
                alt={target.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          ) : (
            <div className="w-full max-w-lg aspect-[4/3]">
              <MediaPlaceholder
                label={target.title}
                sublabel="Upload the verified certificate image or PDF to display it directly inside this viewer."
                recommendedPath={target.recommendedPath}
                variant={target.fileType === "pdf" ? "certificate" : "photo"}
              />
            </div>
          )}
        </div>

        {target.metadata && target.metadata.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-4">
            {target.metadata.map((item) => (
              <div key={item.label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                  {item.label}
                </p>
                <p className="mt-1 text-[0.88rem] font-medium text-[var(--color-ink)]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
