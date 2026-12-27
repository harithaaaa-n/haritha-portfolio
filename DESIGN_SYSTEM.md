# Editorial Engineering Portfolio — Design System

Owner: **Haritha N.**  
Direction: **Minimalist Editorial Engineering Monograph**  
Theme: **Warm Light Theme — Archival Paper, Charcoal Ink, Deep Navy Accent**

---

## 1. Philosophy & Visual Guardrails

This design system intentionally avoids synthetic, template-driven "AI portfolio" aesthetics. Every decision prioritizes typographic discipline, structural clarity, and authentic engineering documentation.

### Embraced Principles
- **Warm editorial ground**: Unbleached archival paper tones instead of sterile `#FFFFFF` glare or dark-mode neon tropes.
- **High-contrast ink hierarchy**: Charcoal primary text with carefully stepped muted neutrals meeting WCAG AA (`>= 4.5:1`) contrast.
- **Single restrained accent**: Deep maritime navy (`#162A4A`) reserved strictly for interactive cues, active states, focus rings, key editorial markers, and the sole `IN PROGRESS` indicator.
- **Swiss-editorial grid & hairlines**: Asymmetric 12-column layouts structured by crisp `1px` horizontal rules rather than stacked drop-shadow cards.
- **Sharp architectural geometry**: Square `0px–2px` corners on photographs, media thumbnails, and buttons. No pill-bloat or excessive rounding.
- **Purposeful motion**: Subtle, low-amplitude entrance transitions and crisp hover underlines via Framer Motion (`prefers-reduced-motion` respected).
- **Honest media presentation**: Never substitute stock photos for engineering work. Unpopulated media slots render clean, blueprint-gridded editable frames indicating exact asset paths.

### Explicit Anti-Patterns
- Purple, violet, or neon gradients
- Glassmorphism, frosted blurs, or glowing shadows
- Floating particles, canvas backgrounds, or animated blobs
- Fake terminal/CLI windows or typing cursors
- Arbitrary skill percentage bars or star ratings
- Generic stock photography standing in for real hardware/software
- Fabricated metrics, dates, testimonials, or employment history

---

## 2. Color Tokens

| Token | CSS Variable | Hex | Role |
|---|---|---|---|
| Ground | `--color-bg` | `#F8F7F4` | Primary page canvas (warm archival white) |
| Surface | `--color-surface` | `#FFFFFF` | Elevated sheets, modals, active viewer backdrops |
| Surface Subtle | `--color-surface-subtle` | `#F1EFE9` | Placeholder frames, diagram fields, table headers |
| Border | `--color-border` | `#DFDCD4` | Hairline dividers, structural rules, subtle frames |
| Border Strong | `--color-border-strong` | `#C5C0B5` | Active input borders, hovered outlines |
| Ink Primary | `--color-ink` | `#18181B` | Headings, body lead, primary labels |
| Ink Secondary | `--color-ink-secondary` | `#4A4945` | Body copy, descriptions, technical notes |
| Ink Muted | `--color-ink-muted` | `#6F6D66` | Index numbers, captions, metadata, timestamps |
| Accent Navy | `--color-accent` | `#162A4A` | Links, primary CTAs, active nav, status dot |
| Accent Hover | `--color-accent-hover` | `#0F1E36` | Hover/pressed state for primary actions |
| Accent Tint | `--color-accent-tint` | `#EBF0F6` | Subtle navy wash for highlights and tags |
| Status Progress | `--color-progress` | `#162A4A` | Exclusively for `IN PROGRESS` badge (CyberGuard AI) |
| Status Complete | `--color-complete` | `#2E4A3E` | Subtle muted forest text for completed/implemented work |
| Status Complete Bg | `--color-complete-bg` | `#EDF2EF` | Background wash for implemented status |

---

## 3. Typography System

Loaded via `next/font/google` with `display: "swap"`.

| Role | Family | Variable | Usage |
|---|---|---|---|
| Editorial Display / Serif | `Newsreader` | `--font-serif` | Hero headline, section display titles, pull quotes, case study titles |
| Interface / Body Sans | `Inter` | `--font-sans` | Navigation, body paragraphs, descriptions, tables, forms |
| Technical Monospace | `IBM Plex Mono` | `--font-mono` | Index numbers (`01`–`12`), dates, tags, file paths, metadata |

### Type Scale
- **Hero Headline**: `clamp(2.5rem, 5vw, 4.5rem)` · Serif · Regular (400) · `leading-[1.06]` · `tracking-[-0.025em]`
- **Section Heading (H2)**: `clamp(1.875rem, 3.2vw, 2.75rem)` · Serif · Regular (400) · `leading-[1.12]` · `tracking-[-0.02em]`
- **Card / Subsection Title (H3)**: `1.375rem`–`1.625rem` · Serif or Sans Semibold · `leading-[1.2]`
- **Lead Copy**: `1.125rem`–`1.25rem` · Sans · Regular (400) · `leading-[1.6]`
- **Body Copy**: `0.9375rem`–`1rem` · Sans · Regular (400) · `leading-[1.68]` · `max-w-[65ch]`
- **Metadata / Label**: `0.6875rem`–`0.75rem` · Mono · Medium (500) · `uppercase` · `tracking-[0.08em]`

---

## 4. Layout, Grid & Spacing

- **Maximum container width**: `1280px` (`max-w-7xl`), with generous horizontal padding (`px-6 sm:px-10 lg:px-14`).
- **Editorial column system**: 12-column desktop grid (`lg:grid-cols-12`), typically split `3 / 9` or `4 / 8` (left rail index/title, right rail structured content).
- **Section rhythm**: Generous vertical breathing room (`py-20 md:py-28 lg:py-32`) separated by `border-t border-[var(--color-border)]`.
- **Corner radius**:
  - Images, project covers, media thumbnails, architecture frames: `0px` (`rounded-none`)
  - Buttons, inputs, tags, badges: `2px` (`rounded-[2px]`)
  - Modals/lightboxes: `2px` (`rounded-[2px]`) with flat hairline border rather than heavy drop shadow.

---

## 5. Core Component Specifications

1. **SectionHeader**: Index number (`01`), monospace eyebrow category, Newsreader serif H2, optional lead statement. Aligned on asymmetric left rail or full-width hairline rule.
2. **StatusBadge**: Minimal hairline badge.
   - `IN PROGRESS`: Exclusively assigned to **CyberGuard AI** (deep navy tint + pulsing-free static indicator dot).
   - `IMPLEMENTED` / `COMPLETED`: Muted forest-slate neutral hairline badge for the other four projects.
3. **Horizontal Project Gallery**:
   - Full-bleed-feeling scroll track with CSS scroll-snap (`snap-x snap-mandatory`), mouse drag/wheel friendly, touch swipeable.
   - Large `1:1` square cover frames (`aspect-square`).
   - Dedicated accessible Previous / Next arrow controls and scroll position indicator (`01 / 05`).
   - Subtle hover state: image slight scale (`1.02` on real photos) and navy underline reveal on `View Case Study →`.
4. **Project Media & Demonstrations Strip**:
   - Present on every `/projects/[slug]` page under the exact heading `Project Media & Demonstrations`.
   - Horizontally scrollable row of compact `1:1` square thumbnails (`w-36 h-36 sm:w-44 sm:h-44`).
   - Image items open a full keyboard-accessible lightbox (`ArrowLeft`, `ArrowRight`, `Escape`, Prev/Next buttons, descriptive caption).
   - Video items display a clear centered play button overlay and open an embedded aspect-ratio-preserving video player (`object-contain`, never stretched).
   - Missing assets render clean editable placeholder tiles with slot filename guidance.
5. **Architecture Diagrams**:
   - Bespoke clean SVG schematic diagrams rendered from each project's real hardware/software components — thin navy/charcoal strokes, monospace labels, archival paper ground.
6. **Certificate Viewer Modal**:
   - Opens enlarged certificate image or embedded PDF iframe when available, or clean verification-slot metadata sheet with replacement path instructions when pending upload.

---

## 6. Asset Replacement Convention

All replaceable local media lives inside `public/`:
- `public/profile/haritha-portrait.jpg` — Professional portrait photo
- `public/projects/<slug>/cover.jpg` — 1:1 square project cover
- `public/projects/<slug>/media/*` — Additional images (`.jpg`, `.png`, `.webp`) and videos (`.mp4`, `.webm`)
- `public/achievements/*` — Award and certificate photographs
- `public/events/*` — Event photographs and participation certificates
- `public/certificates/*` — NPTEL, Cisco, HackEdge certificates (`.jpg`, `.png`, or `.pdf`)
- `public/resume/Haritha_N_Resume.pdf` — Downloadable PDF resume

Update the corresponding entry in `src/data/portfolio.ts` once a real asset is placed in `public/`.
