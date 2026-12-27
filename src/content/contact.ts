/**
 * ============================================================
 * CONTACT, SOCIAL & RESUME LINKS — SINGLE SOURCE OF TRUTH
 * Edit URLs, email, or resume PDF path here once to update the
 * Hero social bar, Header button, Resume section, Contact list,
 * and Footer automatically.
 * ============================================================
 */

import { ASSET_PATHS } from "@/data/assets";

export const LINKEDIN_URL: string =
  "https://www.linkedin.com/in/harithaa20/";

export const GITHUB_URL: string =
  "https://github.com/harithaaaa-n";

export const EMAIL_ADDRESS: string =
  "haritha5394@gmail.com";

export const RESUME_URL: string =
  ASSET_PATHS.resume.pdfUrl;

export const RESUME_CONFIG = {
  pdfPath: RESUME_URL,
  fileName: ASSET_PATHS.resume.fileName,
  recommendedPath: ASSET_PATHS.resume.recommendedPath,
  lastUpdatedLabel: "HARITHA RESUME.pdf",
};

export const CONTACT_CONTENT = {
  headline: "Let's Build Something Impactful.",

  description:
    "I'm interested in building intelligent, secure, and impactful technology solutions. Open to AI/ML internships, cybersecurity opportunities, research collaborations, hackathons, and meaningful engineering projects.",

  availabilityNote:
    "Open to AI/ML and cybersecurity internships, research opportunities, and technical collaborations.",

  email: EMAIL_ADDRESS,
  emailPlaceholder: EMAIL_ADDRESS,

  linkedinUrl: LINKEDIN_URL,
  linkedinLabel: "LinkedIn",

  githubUrl: GITHUB_URL,
  githubLabel: "GitHub",

  location: "Hosur, Tamil Nadu, India",
};