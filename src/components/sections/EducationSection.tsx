import React from "react";
import { GraduationCap, BookOpen, Award } from "lucide-react";
import type { EducationEntry } from "@/content/types";
import {
  Container,
  EditorialTag,
  Reveal,
  SectionHeader,
} from "@/components/ui/EditorialPrimitives";

export function EducationSection({ entries }: { entries: EducationEntry[] }) {
  const collegeEntries = entries.filter((e) => e.group === "college");
  const schoolEntries = entries.filter((e) => e.group === "school");

  return (
    <section
      id="education"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/55 py-12 md:py-16 scroll-mt-16"
    >
      <Container>
        <SectionHeader
          index="03"
          eyebrow="Academic Background"
          title="Education"
          description="Structured academic progression presented separately across undergraduate engineering and school education."
        />

        <div className="space-y-10">
          {/* ============================================================
              UNDERGRADUATE / COLLEGE EDUCATION
          ============================================================ */}
          <div>
            <div className="mb-5 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--color-accent-tint)] text-[var(--color-accent)]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-[var(--color-ink)]">
                  Undergraduate Education
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.11em] text-[var(--color-ink-muted)]">
                College
              </span>
            </div>

            <div className="relative pl-6 sm:pl-9 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--color-border-strong)] space-y-6">
              {collegeEntries.map((entry, idx) => (
                <Reveal key={entry.id} delay={idx * 0.04} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 sm:-left-9 top-7 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-surface)] shadow-[0_0_0_4px_var(--color-accent-tint)]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  </span>

                  <article className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-card-hover)]">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--color-border)] pb-5">
                      <div>
                        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-[var(--color-accent)]">
                          {entry.degreeOrStream}
                        </p>
                        <h4 className="mt-1.5 font-heading text-[clamp(1.25rem,2vw,1.55rem)] font-semibold tracking-[-0.025em] leading-[1.2] text-[var(--color-ink)]">
                          {entry.institution}
                        </h4>
                        {entry.department && (
                          <p className="mt-1 text-[0.94rem] text-[var(--color-ink-muted)]">
                            Department of {entry.department}
                          </p>
                        )}
                      </div>

                      {entry.period && (
                        <span className="shrink-0 self-start rounded-full border border-[var(--color-accent-border)] bg-[var(--color-accent-tint)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--color-accent)]">
                          {entry.period}
                        </span>
                      )}
                    </div>

                    <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {entry.specialization && (
                        <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                            Specialisation
                          </dt>
                          <dd className="mt-1 text-[0.94rem] font-semibold text-[var(--color-ink)]">
                            {entry.specialization}
                          </dd>
                        </div>
                      )}
                      {entry.honours && (
                        <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                            Honours
                          </dt>
                          <dd className="mt-1 text-[0.94rem] font-semibold text-[var(--color-accent)]">
                            {entry.honours}
                          </dd>
                        </div>
                      )}
                      {entry.scoreOrPerformance && (
                        <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                            Academic Performance
                          </dt>
                          <dd className="mt-1 text-[0.94rem] font-semibold text-[var(--color-ink)]">
                            {entry.scoreOrPerformance}
                          </dd>
                        </div>
                      )}
                    </dl>

                    {entry.highlights && entry.highlights.length > 0 && (
                      <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                        <p className="mb-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                          <Award className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                          <span>Academic Highlights</span>
                        </p>
                        <ul className="space-y-2 text-[0.91rem] leading-[1.62] text-[var(--color-ink-secondary)]">
                          {entry.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                                aria-hidden="true"
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {entry.coursework && entry.coursework.length > 0 && (
                      <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] mb-2.5">
                          Relevant Coursework
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {entry.coursework.map((course) => (
                            <EditorialTag key={course} muted>
                              {course}
                            </EditorialTag>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* ============================================================
              SCHOOL EDUCATION (Separate timeline under same school)
          ============================================================ */}
          <div>
            <div className="mb-5 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--color-accent-tint)] text-[var(--color-accent)]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-[var(--color-ink)]">
                  School Education
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.11em] text-[var(--color-ink-muted)]">
                CBSE
              </span>
            </div>

            {schoolEntries.map((school) => (
              <div
                key={school.id}
                className="rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7 shadow-[var(--shadow-subtle)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[var(--color-border)] pb-4 mb-5">
                  <div>
                    <h4 className="font-heading text-[clamp(1.2rem,1.9vw,1.45rem)] font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                      {school.institution}
                    </h4>
                    {school.board && (
                      <p className="mt-1 text-[0.9rem] text-[var(--color-ink-muted)]">
                        Board: {school.board}
                      </p>
                    )}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                    2 Academic Milestones
                  </span>
                </div>

                {school.milestones && school.milestones.length > 0 && (
                  <div className="relative pl-6 sm:pl-9 before:absolute before:left-[7px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--color-border-strong)] space-y-4">
                    {school.milestones.map((m, idx) => (
                      <Reveal key={m.id} delay={idx * 0.04} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -left-6 sm:-left-9 top-5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-surface)]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                        </span>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-4 transition-colors hover:border-[var(--color-border-strong)]">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h5 className="font-heading text-[1.08rem] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                                {m.qualification}
                              </h5>
                              <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
                                {m.levelLabel}
                              </span>
                            </div>

                            {m.stream && (
                              <p className="mt-1.5 text-[0.88rem] text-[var(--color-ink-secondary)]">
                                Stream:{" "}
                                <span className="font-medium text-[var(--color-ink)]">
                                  {m.stream}
                                </span>
                              </p>
                            )}

                            {m.board && (
                              <p className="mt-1 text-[0.82rem] text-[var(--color-ink-muted)]">
                                {m.board}
                              </p>
                            )}

                            {m.duration && (
                              <p className="mt-1 font-mono text-[11px] text-[var(--color-ink-muted)]">
                                Duration: {m.duration}
                              </p>
                            )}
                          </div>

                          {m.scoreValue && (
                            <div className="shrink-0 sm:text-right border-t sm:border-t-0 border-[var(--color-border)] pt-3 sm:pt-0">
                              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                                {m.scoreLabel ?? "Score"}
                              </p>
                              <p className="mt-1 font-heading text-[1.6rem] font-semibold tracking-[-0.03em] leading-none text-[var(--color-accent)]">
                                {m.scoreValue}
                              </p>
                            </div>
                          )}
                        </div>
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
