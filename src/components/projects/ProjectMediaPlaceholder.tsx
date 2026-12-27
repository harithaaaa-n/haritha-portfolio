import React from "react";
import { ImageIcon, Play, FileText, Upload } from "lucide-react";

interface PlaceholderProps {
  label: string;
  sublabel?: string;
  recommendedPath?: string;
  variant?: "photo" | "video" | "certificate" | "portrait";
  compact?: boolean;
  index?: string;
  className?: string;
}

export function MediaPlaceholder({
  label,
  sublabel,
  recommendedPath,
  variant = "photo",
  compact = false,
  index,
  className = "",
}: PlaceholderProps) {
  const Icon =
    variant === "video"
      ? Play
      : variant === "certificate"
        ? FileText
        : variant === "portrait"
          ? Upload
          : ImageIcon;

  return (
    <div
      className={`editorial-grid-pattern relative flex h-full w-full flex-col justify-between overflow-hidden border border-[var(--color-border)] ${
        compact ? "p-3" : "p-5 sm:p-6"
      } ${className}`}
    >
      {/* Subtle archival corner registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-[var(--color-accent)]/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-[var(--color-accent)]/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[var(--color-accent)]/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[var(--color-accent)]/35"
      />

      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
          {index ? `FIG. ${index}` : variant === "video" ? "VIDEO" : variant === "certificate" ? "CERT" : "MEDIA"}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-[var(--color-accent)]/70">
          {compact ? "Editable" : "Awaiting Asset"}
        </span>
      </div>

      <div className="flex flex-col items-center justify-center text-center my-auto py-2">
        <div
          className={`flex items-center justify-center border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)] shadow-[var(--shadow-subtle)] ${
            variant === "video" ? "rounded-full" : "rounded-[6px]"
          } ${compact ? "h-9 w-9 mb-2" : "h-12 w-12 mb-3.5"}`}
        >
          <Icon
            className={`${compact ? "h-4 w-4" : "h-5 w-5"} ${
              variant === "video" ? "ml-0.5 fill-current" : ""
            }`}
            aria-hidden="true"
          />
        </div>
        <p
          className={`font-heading font-semibold text-[var(--color-ink)] leading-snug tracking-[-0.01em] ${
            compact ? "text-[11px] line-clamp-2" : "text-[0.94rem]"
          }`}
        >
          {label}
        </p>
        {!compact && sublabel && (
          <p className="mt-1 max-w-[28ch] text-[0.78rem] leading-[1.45] text-[var(--color-ink-muted)]">
            {sublabel}
          </p>
        )}
      </div>

      <div className="border-t border-[var(--color-border)]/80 pt-2">
        {recommendedPath && !compact ? (
          <p className="truncate font-mono text-[10px] text-[var(--color-ink-muted)]" title={recommendedPath}>
            {recommendedPath}
          </p>
        ) : (
          <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[var(--color-ink-muted)] text-center">
            {variant === "video" ? "Play Slot" : "Replaceable Slot"}
          </p>
        )}
      </div>
    </div>
  );
}
