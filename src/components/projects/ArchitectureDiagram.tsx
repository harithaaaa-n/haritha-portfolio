import React from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import type { ArchitectureNode } from "@/content/types";

export function ArchitectureDiagram({
  summary,
  nodes,
}: {
  summary: string;
  nodes: ArchitectureNode[];
}) {
  return (
    <div className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-[var(--shadow-subtle)]">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--color-border)] pb-4">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.13em] text-[var(--color-accent)]">
          System Architecture Flow
        </span>
        <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
          {nodes.length} Core Layers
        </span>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-stretch gap-3">
        {nodes.map((node, index) => (
          <React.Fragment key={node.id}>
            <div className="flex-1 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-bg)] p-4 flex flex-col justify-between transition-colors hover:border-[var(--color-accent-border)]">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                  <span className="text-[var(--color-accent)] font-semibold">
                    {String(index + 1).padStart(2, "0")}
                  </span>{" "}
                  · {node.layer}
                </p>
                <h4 className="mt-2 font-heading text-[0.95rem] font-semibold leading-snug text-[var(--color-ink)]">
                  {node.title}
                </h4>
              </div>
              <p className="mt-2.5 text-[0.82rem] leading-[1.52] text-[var(--color-ink-muted)]">
                {node.detail}
              </p>
            </div>
            {index < nodes.length - 1 && (
              <div
                className="flex items-center justify-center text-[var(--color-accent)]/70 shrink-0 py-0.5 lg:py-0"
                aria-hidden="true"
              >
                <ArrowRight className="hidden lg:block h-4 w-4" />
                <ArrowDown className="lg:hidden h-4 w-4" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <p className="mt-6 border-t border-[var(--color-border)] pt-4 text-[0.9rem] leading-[1.64] text-[var(--color-ink-secondary)]">
        {summary}
      </p>
    </div>
  );
}
