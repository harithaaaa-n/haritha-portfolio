"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectStatus } from "@/content/types";

export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1260px] px-6 sm:px-10 lg:px-14 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "split",
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "split" | "stack";
}) {
  if (align === "stack") {
    return (
      <div className="mb-7 max-w-2xl">
        <div className="mb-2.5 flex items-center gap-2.5">
          <span className="inline-flex h-5 items-center rounded-[4px] bg-[var(--color-accent-tint)] px-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--color-accent)]">
            {index}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
            {eyebrow}
          </span>
        </div>
        <h2 className="heading-section">{title}</h2>
        {description && (
          <p className="mt-2.5 max-w-[60ch] text-[0.95rem] leading-[1.6] text-[var(--color-ink-muted)]">
            {description}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-7 lg:mb-9 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-end">
      <div className="lg:col-span-7">
        <div className="mb-2.5 flex items-center gap-2.5">
          <span className="inline-flex h-5 items-center rounded-[4px] bg-[var(--color-accent-tint)] px-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--color-accent)]">
            {index}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
            {eyebrow}
          </span>
        </div>
        <h2 className="heading-section">{title}</h2>
      </div>
      {description && (
        <div className="lg:col-span-5 lg:pb-1">
          <p className="max-w-[54ch] text-[0.94rem] leading-[1.6] text-[var(--color-ink-muted)]">
            {description}
          </p>
        </div>
      )}
    </div>
  );
}

export function StatusBadge({
  status,
  label,
}: {
  status: ProjectStatus;
  label: string;
}) {
  if (status === "in-progress") {
    return (
      <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent)]">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
          aria-hidden="true"
        />
        {label}
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-[var(--color-complete-border)] bg-[var(--color-complete-bg)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-complete)]">
      <span
        className="h-1.5 w-1.5 rounded-full bg-[var(--color-complete)]"
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export function EditorialTag({
  children,
  muted = false,
}: {
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <span
      className={`inline-block rounded-[5px] border px-2.5 py-1 font-mono text-[11px] leading-none tracking-[0.01em] transition-colors ${
        muted
          ? "border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-ink-muted)]"
          : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)]"
      }`}
    >
      {children}
    </span>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
