/**
 * ============================================================
 * PROFILE & HERO CONTENT
 * Edit your name, headline, positioning, or portrait photo here.
 * Contact/social/resume links come from src/content/contact.ts.
 * ============================================================
 */

import { ASSET_PATHS } from "@/data/assets";
import { CONTACT_CONTENT, RESUME_CONFIG } from "./contact";

export const SITE_PROFILE = {
  name: "Haritha N.",
  initials: "HN",
  degree: "B.E. Computer Science and Engineering",
  specialization: "Cybersecurity",
  honours: "Artificial Intelligence and Data Science",
  institution: "Adhiyamaan College of Engineering (Autonomous)",
  studyPeriod: "2024–2028",

  positioning:
    "Cybersecurity Undergraduate | AI/ML Developer | Intelligent Systems Enthusiast",

  heroHeadline:
    "Engineering Intelligent Solutions for a Smarter and Safer World.",

  heroDescription:
    "I'm a Computer Science and Engineering undergraduate specializing in Cybersecurity, with an honours focus in Artificial Intelligence and Data Science. I build practical technology solutions by exploring Artificial Intelligence, Machine Learning, intelligent automation, and cybersecurity. I enjoy turning complex ideas into meaningful, real-world applications through continuous learning and hands-on development.",

  portrait: {
    src: ASSET_PATHS.profile.portrait.src,
    alt: "Portrait photograph of Haritha N.",
    recommendedPath: ASSET_PATHS.profile.portrait.recommendedPath,
  },

  resume: RESUME_CONFIG,
  contact: CONTACT_CONTENT,
};
