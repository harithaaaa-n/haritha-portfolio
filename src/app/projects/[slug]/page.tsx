import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Code2,
  Play,
  AlertCircle,
} from "lucide-react";
import { FEATURED_PROJECTS } from "@/content/projects";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  Container,
  EditorialTag,
  StatusBadge,
} from "@/components/ui/EditorialPrimitives";
import { MediaPlaceholder } from "@/components/projects/ProjectMediaPlaceholder";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ProjectMediaStrip } from "@/components/projects/ProjectMediaStrip";
import { resolveProjectMedia } from "@/lib/mediaLoader";

const PROJECT_MEDIA_FOLDERS: Record<string, string> = {
  "ethical-attendance-system": "ethical-attendance",
  vigilstride: "vigilstride",
  "phishing-email-detector": "phishing-email-detector",
  "smart-parking-lot": "smart-parking",
  "cyberguard-ai": "cyberguard-ai",
};

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Case Study`,
    description: project.summary,
  };
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--color-bg)]">
      <SiteHeader />

      <main id="main-content" className="flex-1 py-8 md:py-10">
        <Suspense
          fallback={
            <Container>
              <div className="py-16 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                Loading case study...
              </div>
            </Container>
          }
        >
          <ProjectSlugLoader params={params} />
        </Suspense>
      </main>

      <SiteFooter />
    </div>
  );
}

async function ProjectSlugLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectCaseStudyContent slug={slug} />;
}

async function ProjectCaseStudyContent({ slug }: { slug: string }) {
  "use cache";
  const currentIdx = FEATURED_PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIdx === -1) notFound();

  const project = FEATURED_PROJECTS[currentIdx];
  const resolvedMedia = resolveProjectMedia(project.slug, project.media);
  const mediaFolder = PROJECT_MEDIA_FOLDERS[project.slug] ?? project.slug;
  const prevProject =
    FEATURED_PROJECTS[(currentIdx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length];
  const nextProject =
    FEATURED_PROJECTS[(currentIdx + 1) % FEATURED_PROJECTS.length];

  return (
        <Container>
          {/* Back breadcrumb */}
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3">
            <Link
              href="/#projects"
              className="editorial-link font-mono text-[11px] uppercase tracking-[0.11em] text-[var(--color-ink-secondary)] hover:text-[var(--color-accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Featured Projects
            </Link>
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
              <span>
                Project {project.index} / {String(FEATURED_PROJECTS.length).padStart(2, "0")}
              </span>
              <StatusBadge status={project.status} label={project.statusLabel} />
            </div>
          </div>

          {/* Case study hero */}
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pb-9 border-b border-[var(--color-border)]">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.13em] text-[var(--color-accent)]">
                {project.categories.join("  |  ")}
              </p>
              <h1 className="mt-4 heading-hero">
                {project.title}
              </h1>
              <p className="mt-3 text-[1.06rem] leading-[1.55] text-[var(--color-ink-secondary)]">
                {project.subtitle}
              </p>
              <p className="mt-5 max-w-[62ch] text-[0.96rem] leading-[1.7] text-[var(--color-ink-secondary)]">
                {project.overview}
              </p>

              {/* Key action links */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    GitHub Repository
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    className="inline-flex h-11 items-center gap-2 rounded-[4px] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-5 text-[0.84rem] font-medium text-[var(--color-ink-muted)]"
                  >
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                    Repository Coming Soon
                  </span>
                )}

                {project.demoVideoUrl ? (
                  <a
                    href={project.demoVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Video Demonstration
                  </a>
                ) : (
                  <a
                    href="#project-media-heading"
                    className="btn-secondary"
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Media &amp; Demos
                  </a>
                )}
              </div>

              {/* Technology stack tags */}
              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[var(--color-ink-muted)] mb-2.5">
                  Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <EditorialTag key={tech}>{tech}</EditorialTag>
                  ))}
                </div>
              </div>
            </div>

            {/* Project cover preserving natural orientation (zero cropping) */}
            <div className="lg:col-span-5">
              <div
                className={`relative aspect-square w-full max-w-[440px] lg:ml-auto rounded-[14px] border border-[var(--color-border)] shadow-[var(--shadow-frame)] overflow-hidden ${
                  project.cover.src ? "bg-[var(--color-surface)] p-3" : "bg-[var(--color-surface-subtle)]"
                }`}
              >
                {project.cover.src ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 440px"
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <MediaPlaceholder
                    index={project.index}
                    label={project.title}
                    sublabel={project.cover.slotLabel}
                    recommendedPath={project.cover.recommendedPath}
                    variant="photo"
                    className="border-0"
                  />
                )}
              </div>
            </div>
          </header>

          {/* Authenticity / editable status note */}
          {project.authenticityNote && (
            <div className="mt-8 flex items-start gap-3 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 text-[0.86rem] leading-[1.55] text-[var(--color-ink-secondary)] shadow-[var(--shadow-subtle)]">
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]"
                aria-hidden="true"
              />
              <p>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-accent)] mr-2">
                  Documentation Note
                </span>
                {project.authenticityNote}
              </p>
            </div>
          )}

          {/* Core case study body */}
          <div className="py-9 space-y-10">
            {/* Problem Statement & Existing Limitations */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1.5">
                  01 · Context
                </p>
                <h2 className="heading-subsection">
                  Problem &amp; Existing Limitations
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] mb-2">
                    Problem Statement
                  </h3>
                  <p className="text-[0.98rem] leading-[1.72] text-[var(--color-ink-secondary)] max-w-[65ch]">
                    {project.problemStatement}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] mb-3">
                    Existing Limitations
                  </h3>
                  <ul className="space-y-2.5 text-[0.94rem] leading-[1.65] text-[var(--color-ink-secondary)]">
                    {project.existingLimitations.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-border-strong)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Proposed Solution */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 border-t border-[var(--color-border)] pt-9">
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1.5">
                  02 · Engineering Approach
                </p>
                <h2 className="heading-subsection">
                  Proposed Solution
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-6">
                <p className="text-[0.98rem] leading-[1.72] text-[var(--color-ink-secondary)] max-w-[65ch]">
                  {project.proposedSolution}
                </p>

                {/* Optional dual-methodology breakdown (Phishing Email Detector) */}
                {project.methodologyTracks && project.methodologyTracks.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                    {project.methodologyTracks.map((track) => (
                      <div
                        key={track.title}
                        className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-subtle)]"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-[0.13em] text-[var(--color-accent)]">
                          {track.label}
                        </p>
                        <h3 className="mt-2 font-heading text-[1.15rem] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                          {track.title}
                        </h3>
                        <p className="mt-2 text-[0.88rem] leading-[1.6] text-[var(--color-ink-secondary)]">
                          {track.summary}
                        </p>
                        <ul className="mt-4 space-y-2 border-t border-[var(--color-border)] pt-4 text-[0.86rem] leading-[1.55] text-[var(--color-ink-secondary)]">
                          {track.points.map((pt) => (
                            <li key={pt} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-accent)]"
                                aria-hidden="true"
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Key Highlights */}
                <div>
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] mb-3">
                    Key System Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.highlights.map((hl) => (
                      <div
                        key={hl}
                        className="flex items-start gap-2.5 rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 text-[0.88rem] text-[var(--color-ink)] shadow-[var(--shadow-subtle)]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* System Architecture */}
            <section className="border-t border-[var(--color-border)] pt-9">
              <div className="mb-5 max-w-2xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1.5">
                  03 · Architecture
                </p>
                <h2 className="heading-subsection">
                  System Architecture
                </h2>
              </div>
              <ArchitectureDiagram
                summary={project.architectureSummary}
                nodes={project.architectureNodes}
              />
            </section>

            {/* Implementation Workflow */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 border-t border-[var(--color-border)] pt-9">
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1.5">
                  04 · Execution
                </p>
                <h2 className="heading-subsection">
                  Implementation Workflow
                </h2>
              </div>
              <div className="lg:col-span-8">
                <ol className="divide-y divide-[var(--color-border)] border-t border-b border-[var(--color-border)]">
                  {project.implementationWorkflow.map((step, i) => (
                    <li key={step} className="py-4 flex items-start gap-5">
                      <span className="font-mono text-[11px] font-medium text-[var(--color-accent)] pt-0.5 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[0.95rem] leading-[1.65] text-[var(--color-ink-secondary)]">
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Contribution, Challenges & Actual Outcomes */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-7 border-t border-[var(--color-border)] pt-9">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1.5">
                  05 · Ownership
                </p>
                <h2 className="font-heading text-[1.18rem] font-semibold tracking-[-0.015em] leading-[1.24] text-[var(--color-ink)] mb-3">
                  Individual Contribution
                </h2>
                <p className="text-[0.9rem] leading-[1.62] text-[var(--color-ink-secondary)]">
                  {project.individualContribution}
                </p>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1.5">
                  06 · Trade-offs
                </p>
                <h2 className="font-heading text-[1.18rem] font-semibold tracking-[-0.015em] leading-[1.24] text-[var(--color-ink)] mb-3">
                  Challenges Encountered
                </h2>
                <ul className="space-y-2.5 text-[0.9rem] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {project.challengesEncountered.map((ch) => (
                    <li key={ch} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-border-strong)]" aria-hidden="true" />
                      <span>{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent)] mb-1.5">
                  07 · Status &amp; Results
                </p>
                <h2 className="font-heading text-[1.18rem] font-semibold tracking-[-0.015em] leading-[1.24] text-[var(--color-ink)] mb-3">
                  Actual Outcomes
                </h2>
                <ul className="space-y-2.5 text-[0.9rem] leading-[1.6] text-[var(--color-ink-secondary)]">
                  {project.actualOutcomes.map((out) => (
                    <li key={out} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-accent)]" aria-hidden="true" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* REQUIRED: Project Media & Demonstrations horizontal strip */}
            <ProjectMediaStrip
              projectTitle={project.title}
              items={resolvedMedia}
              folderHint={`public/assets/projects/${mediaFolder}/ & public/assets/videos/${mediaFolder}/`}
            />
          </div>

          {/* Previous / Next Case Study navigation */}
          <nav
            aria-label="Project navigation"
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 border-t border-b border-[var(--color-border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-border)]"
          >
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group py-7 sm:pr-8 flex flex-col justify-between hover:bg-[var(--color-surface)]/70 transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] inline-flex items-center gap-1.5">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous Case Study
              </span>
              <span className="mt-2 font-heading text-[1.18rem] font-semibold tracking-[-0.015em] text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                {prevProject.index}. {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group py-7 sm:pl-8 flex flex-col items-start sm:items-end justify-between text-left sm:text-right hover:bg-[var(--color-surface)]/70 transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] inline-flex items-center gap-1.5">
                Next Case Study
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 font-heading text-[1.18rem] font-semibold tracking-[-0.015em] text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                {nextProject.index}. {nextProject.title}
              </span>
            </Link>
          </nav>
        </Container>
  );
}
