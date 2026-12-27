import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Download,
  GitBranch,
  Layers,
  Mail,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  ABOUT_CONTENT,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CONTACT_CONTENT,
  EDUCATION_ENTRIES,
  EVENTS_AND_PARTICIPATION,
  EXPERIENCE_ENTRIES,
  FEATURED_PROJECTS,
  RESUME_URL,
  SITE_PROFILE,
  TECHNICAL_EXPERTISE,
  TECHNICAL_EXPLORATION,
} from "@/content";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import {
  Container,
  EditorialTag,
  Reveal,
  SectionHeader,
} from "@/components/ui/EditorialPrimitives";
import {
  ContactSocialList,
  HeroSocialLinks,
} from "@/components/ui/SocialLinks";
import { MediaPlaceholder } from "@/components/projects/ProjectMediaPlaceholder";
import { ProjectGalleryCarousel } from "@/components/projects/ProjectGalleryCarousel";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { resolveEventAssetMap } from "@/lib/eventMediaResolver";

function getExpertiseIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes("program")) return Code2;
  if (lower.includes("ai") || lower.includes("ml")) return BrainCircuit;
  if (lower.includes("cyber") || lower.includes("security")) return ShieldCheck;
  if (lower.includes("database")) return Database;
  if (lower.includes("develop") || lower.includes("app") || lower.includes("web"))
    return Layers;
  if (lower.includes("tool") || lower.includes("git")) return GitBranch;
  if (lower.includes("iot") || lower.includes("hardware")) return Cpu;
  return Terminal;
}

export default function HomePage() {
  const eventAssetMap = resolveEventAssetMap(EVENTS_AND_PARTICIPATION);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--color-bg)]">
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* ============================================================
            01. HOME / HERO
        ============================================================ */}
        <section
          aria-label="Introduction"
          className="hero-canvas relative overflow-hidden pt-7 pb-10 md:pt-10 md:pb-12 lg:pt-11 lg:pb-14"
        >
          {/* Subtle masked dot-grid texture */}
          <div
            aria-hidden="true"
            className="hero-dot-grid pointer-events-none absolute inset-0"
          />

          <Container className="relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left typographic anchor */}
              <div className="lg:col-span-7">
                <div className="mb-4 inline-flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2.5 gap-y-0.5 rounded-[10px] sm:rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-3.5 py-2 sm:py-1.5 shadow-[var(--shadow-subtle)]">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--color-ink)]">
                      {SITE_PROFILE.name}
                    </span>
                  </div>
                  <span className="hidden sm:inline text-[var(--color-border-strong)]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.04em] text-[var(--color-ink-muted)] pl-3.5 sm:pl-0">
                    {SITE_PROFILE.institution} ({SITE_PROFILE.studyPeriod})
                  </span>
                </div>

                <p className="mb-3.5 text-[0.92rem] font-medium tracking-[-0.01em] text-[var(--color-accent)]">
                  {SITE_PROFILE.positioning}
                </p>

                <h1 className="heading-hero max-w-[15ch]">
                  {SITE_PROFILE.heroHeadline}
                </h1>

                <p className="mt-5 max-w-[56ch] text-[1rem] md:text-[1.06rem] leading-[1.66] text-[var(--color-ink-muted)]">
                  {SITE_PROFILE.heroDescription}
                </p>

                {/* Primary standardized 44px CTA row */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link href="#projects" className="btn-primary">
                    Explore My Projects
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={RESUME_URL}
                    download={SITE_PROFILE.resume.fileName}
                    className="btn-secondary"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                  <Link href="#contact" className="btn-ghost">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Contact Me
                  </Link>
                </div>

                {/* Professional social links bar */}
                <div className="mt-6 border-t border-[var(--color-border)] pt-5">
                  <HeroSocialLinks />
                </div>

                {/* Grounded credential facts strip */}
                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-3.5 py-3 shadow-[var(--shadow-subtle)]">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.11em] text-[var(--color-ink-muted)]">
                      Specialization
                    </dt>
                    <dd className="mt-1 text-[0.86rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)]">
                      {SITE_PROFILE.specialization}
                    </dd>
                  </div>
                  <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-3.5 py-3 shadow-[var(--shadow-subtle)]">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.11em] text-[var(--color-ink-muted)]">
                      Honours
                    </dt>
                    <dd className="mt-1 text-[0.86rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)]">
                      AI &amp; Data Science
                    </dd>
                  </div>
                  <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-3.5 py-3 shadow-[var(--shadow-subtle)]">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.11em] text-[var(--color-ink-muted)]">
                      Case Studies
                    </dt>
                    <dd className="mt-1 text-[0.86rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)]">
                      {String(FEATURED_PROJECTS.length).padStart(2, "0")} Projects
                    </dd>
                  </div>
                  <div className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-surface)]/80 px-3.5 py-3 shadow-[var(--shadow-subtle)]">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.11em] text-[var(--color-ink-muted)]">
                      Recognition
                    </dt>
                    <dd className="mt-1 text-[0.86rem] font-semibold tracking-[-0.01em] text-[var(--color-ink)]">
                      2 Hackathon Awards
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right matte gallery portrait frame */}
              <div className="lg:col-span-5">
                <div className="mx-auto w-full max-w-[410px] lg:ml-auto lg:mr-0">
                  <div className="rounded-[16px] border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 shadow-[var(--shadow-frame)]">
                    <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-white">
                      {SITE_PROFILE.portrait.src ? (
                        <Image
                          src={SITE_PROFILE.portrait.src}
                          alt={SITE_PROFILE.portrait.alt}
                          fill
                          priority
                          sizes="(max-width: 1024px) 410px, 410px"
                          className="object-cover object-center"
                        />
                      ) : (
                        <MediaPlaceholder
                          label={`${SITE_PROFILE.name} Portrait`}
                          sublabel="Place your real portrait photograph at the path below and update SITE_PROFILE.portrait.src."
                          recommendedPath={SITE_PROFILE.portrait.recommendedPath}
                          variant="portrait"
                          className="border-0"
                        />
                      )}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between px-1 pb-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--color-ink-muted)]">
                      <span className="text-[var(--color-ink-secondary)] font-medium">
                        {SITE_PROFILE.name} · B.E. CSE (Cybersecurity)
                      </span>
                      <span>2024–2028</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================
            02. ABOUT ME
        ============================================================ */}
        <section
          id="about"
          className="border-t border-[var(--color-border)] py-12 md:py-16 scroll-mt-16"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <div className="mb-2.5 flex items-center gap-2.5">
                  <span className="inline-flex h-5 items-center rounded-[4px] bg-[var(--color-accent-tint)] px-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--color-accent)]">
                    02
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                    About Me
                  </span>
                </div>
                <h2 className="heading-section">
                  Engineering with curiosity and discipline.
                </h2>
              </div>

              <div className="lg:col-span-8">
                <Reveal>
                  <p className="font-editorial text-[clamp(1.3rem,2.1vw,1.65rem)] leading-[1.4] text-[var(--color-ink)]">
                    {ABOUT_CONTENT.lead}
                  </p>

                  <div className="mt-5 space-y-4 text-[0.97rem] leading-[1.7] text-[var(--color-ink-secondary)] max-w-[65ch]">
                    {ABOUT_CONTENT.paragraphs.map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>

                  <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {ABOUT_CONTENT.quickFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-[var(--shadow-subtle)] transition-colors hover:border-[var(--color-border-strong)]"
                      >
                        <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                          {fact.label}
                        </dt>
                        <dd className="mt-1.5 text-[0.94rem] font-medium text-[var(--color-ink)]">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================
            03. EDUCATION (Academic Timeline)
        ============================================================ */}
        <EducationSection entries={EDUCATION_ENTRIES} />

        {/* ============================================================
            04. TECHNICAL EXPERTISE (NO percentage bars)
        ============================================================ */}
        <section
          id="expertise"
          className="border-t border-[var(--color-border)] py-12 md:py-16 scroll-mt-16"
        >
          <Container>
            <SectionHeader
              index="04"
              eyebrow="Core Capabilities"
              title="Technical Expertise"
              description="Languages, frameworks, security utilities, databases, and embedded hardware applied directly across coursework and engineering prototypes."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TECHNICAL_EXPERTISE.map((group, idx) => {
                const Icon = getExpertiseIcon(group.category);
                const isOrphanLast =
                  idx === TECHNICAL_EXPERTISE.length - 1 &&
                  TECHNICAL_EXPERTISE.length % 3 === 1;
                return (
                  <Reveal
                    key={group.index}
                    delay={idx * 0.03}
                    className={isOrphanLast ? "md:col-span-2 lg:col-span-3" : ""}
                  >
                    <article
                      className={`group flex h-full flex-col rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--color-accent-border)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-0.5 ${
                        isOrphanLast ? "lg:flex-row lg:items-center lg:justify-between lg:gap-8" : ""
                      }`}
                    >
                      <div className={isOrphanLast ? "lg:max-w-[44ch]" : ""}>
                        <div className="flex items-center justify-between lg:justify-start lg:gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-ink-secondary)] transition-colors duration-200 group-hover:border-[var(--color-accent-border)] group-hover:bg-[var(--color-accent-tint)] group-hover:text-[var(--color-accent)]">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                            {group.index}
                          </span>
                        </div>
                        <h3 className="mt-4 font-heading text-[1.12rem] font-semibold tracking-[-0.02em] leading-[1.28] text-[var(--color-ink)]">
                          {group.category}
                        </h3>
                        <p className="mt-1.5 text-[0.87rem] leading-[1.58] text-[var(--color-ink-muted)]">
                          {group.summary}
                        </p>
                      </div>
                      <ul
                        className={`flex flex-wrap gap-1.5 ${
                          isOrphanLast ? "mt-5 lg:mt-0 lg:justify-end" : "mt-auto pt-5"
                        }`}
                      >
                        {group.items.map((item) => (
                          <li key={item}>
                            <EditorialTag muted>{item}</EditorialTag>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ============================================================
            05. FEATURED PROJECTS (Horizontal Gallery)
        ============================================================ */}
        <section
          id="projects"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/60 py-12 md:py-16 scroll-mt-16 overflow-hidden"
        >
          <Container>
            <SectionHeader
              index="05"
              eyebrow="Selected Engineering Work"
              title="Featured Projects"
              description="Four engineering projects spanning computer vision, wearable predictive safety, email security, and IoT smart parking automation."
            />

            <ProjectGalleryCarousel projects={FEATURED_PROJECTS} />
          </Container>
        </section>

        {/* ============================================================
            06. ACHIEVEMENTS AND AWARDS
        ============================================================ */}
        <AchievementsSection achievements={ACHIEVEMENTS} />

        {/* ============================================================
            07. EVENTS AND PARTICIPATION
        ============================================================ */}
        <EventsSection
          events={EVENTS_AND_PARTICIPATION}
          assetMap={eventAssetMap}
        />

        {/* ============================================================
            08. CERTIFICATIONS
        ============================================================ */}
        <CertificationsSection certifications={CERTIFICATIONS} />

        {/* ============================================================
            09. TECHNICAL EXPLORATION
        ============================================================ */}
        <section
          id="exploration"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)]/55 py-12 md:py-16 scroll-mt-16"
        >
          <Container>
            <SectionHeader
              index="09"
              eyebrow="Research Interests"
              title="Technical Exploration"
              description="Domains actively studied across artificial intelligence, defensive security, and the overlap between autonomous systems and responsible engineering."
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pb-9 border-b border-[var(--color-border)]">
              <div className="lg:col-span-6 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-subtle)]">
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
                  Artificial Intelligence
                </p>
                <div className="flex flex-wrap gap-2">
                  {TECHNICAL_EXPLORATION.artificialIntelligence.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-[0.86rem] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-tint)]/55 hover:text-[var(--color-accent)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-subtle)]">
                <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[var(--color-accent)] mb-4">
                  Cybersecurity
                </p>
                <div className="flex flex-wrap gap-2">
                  {TECHNICAL_EXPLORATION.cybersecurity.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-[6px] border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-[0.86rem] font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent-border)] hover:bg-[var(--color-accent-tint)]/55 hover:text-[var(--color-accent)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Currently Exploring subsection */}
            <div className="pt-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)] mb-5">
                Currently Exploring
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {TECHNICAL_EXPLORATION.currentlyExploring.map((item, idx) => (
                  <div
                    key={item.topic}
                    className="rounded-[10px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-subtle)] transition-colors hover:border-[var(--color-accent-border)]"
                  >
                    <p className="inline-flex items-center rounded-[4px] bg-[var(--color-accent-tint)] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-accent)]">
                      Focus 0{idx + 1}
                    </p>
                    <h3 className="mt-3 font-heading text-[1.1rem] font-semibold tracking-[-0.02em] leading-[1.3] text-[var(--color-ink)]">
                      {item.topic}
                    </h3>
                    <p className="mt-2 text-[0.88rem] leading-[1.62] text-[var(--color-ink-muted)]">
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================
            10. EXPERIENCE
        ============================================================ */}
        <section
          id="experience"
          className="border-t border-[var(--color-border)] py-12 md:py-16 scroll-mt-16"
        >
          <Container>
            <SectionHeader
              index="10"
              eyebrow="Professional Path"
              title="Experience"
              description="Verified internships, research roles, and technical positions."
            />

            <div className="space-y-4">
              {EXPERIENCE_ENTRIES.map((exp) => (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-7 rounded-[12px] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-subtle)] transition-all duration-200 hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="lg:col-span-4 lg:border-r lg:border-[var(--color-border)] lg:pr-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-complete-border)] bg-[var(--color-complete-bg)] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[var(--color-complete)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-complete)]" aria-hidden="true" />
                      {exp.isEditablePlaceholder ? "Editable Template Entry" : "Verified Role"}
                    </span>
                    <h3 className="mt-3.5 font-heading text-[1.24rem] font-semibold tracking-[-0.02em] leading-[1.25] text-[var(--color-ink)]">
                      {exp.position}
                    </h3>
                    <p className="mt-1.5 text-[0.94rem] font-medium text-[var(--color-accent)]">
                      {exp.organization}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {exp.duration}
                    </p>
                  </div>

                  <div className="lg:col-span-8 space-y-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] mb-2.5">
                        Responsibilities
                      </p>
                      <ul className="space-y-2 text-[0.91rem] leading-[1.62] text-[var(--color-ink-secondary)]">
                        {exp.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-border-strong)]"
                              aria-hidden="true"
                            />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)] mb-2.5">
                        Contributions
                      </p>
                      <ul className="space-y-2 text-[0.91rem] leading-[1.62] text-[var(--color-ink-secondary)]">
                        {exp.contributions.map((c) => (
                          <li key={c} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
                              aria-hidden="true"
                            />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.technologies.map((t) => (
                        <EditorialTag key={t} muted>
                          {t}
                        </EditorialTag>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        {/* ============================================================
            11. RESUME (Preview & Download)
        ============================================================ */}
        <ResumeSection />

        {/* ============================================================
            12. CONTACT
        ============================================================ */}
        <section
          id="contact"
          className="border-t border-[var(--color-border)] py-12 md:py-16 scroll-mt-16"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="mb-2.5 flex items-center gap-2.5">
                  <span className="inline-flex h-5 items-center rounded-[4px] bg-[var(--color-accent-tint)] px-1.5 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--color-accent)]">
                    12
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
                    Contact
                  </span>
                </div>
                <h2 className="heading-hero max-w-[13ch]">
                  {SITE_PROFILE.contact.headline}
                </h2>
                <p className="mt-5 max-w-[46ch] text-[0.98rem] leading-[1.68] text-[var(--color-ink-muted)]">
                  {SITE_PROFILE.contact.description}
                </p>
                <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--color-ink-muted)] shadow-[var(--shadow-subtle)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-complete)]" aria-hidden="true" />
                  {CONTACT_CONTENT.availabilityNote}
                </p>
              </div>

              <div className="lg:col-span-7">
                <ContactSocialList />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
