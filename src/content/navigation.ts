/**
 * ============================================================
 * SITE NAVIGATION LINKS
 * Header active-section tracking automatically reads sectionId.
 * ============================================================
 */

import type { NavigationLink } from "./types";

export const NAVIGATION_LINKS: NavigationLink[] = [
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Achievements", href: "/#achievements", sectionId: "achievements" },
  { label: "Certifications", href: "/#certifications", sectionId: "certifications" },
  { label: "Education", href: "/#education", sectionId: "education" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const OBSERVED_SECTION_IDS: string[] = [
  "about",
  "education",
  "projects",
  "achievements",
  "certifications",
  "contact",
];
