/**
 * ============================================================
 * ACHIEVEMENTS & AWARDS
 * Add unlimited awards below. Each entry supports a certificate,
 * award photo, and an optional `media` array for extra photos/videos.
 * ============================================================
 */

import type { AchievementItem } from "./types";

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ai-ignition-2026",
    title: "AI Ignition Hackathon 2026",
    recognition: "First Prize",
    prize: "₹7,000",
    organization: "Shasun Jain College for Women, Chennai",
    date: "20 August 2026",
    description:
      "Secured First Prize (₹7,000) at AI Ignition Hackathon 2026 with Team Solution Syndicates for developing VigilStride, an AI-driven predictive personal safety solution. Selected among the top 10 teams before winning the competition.",
    certificate: {
      src: "/assets/achievements/ai-ignition-merit-certificate.jpg",
      alt: "AI Ignition Hackathon 2026 First Prize Certificate of Merit awarded to Haritha N.",
      recommendedPath: "public/assets/achievements/ai-ignition-merit-certificate.jpg",
      fileType: "image",
    },
    photo: {
      src: "/assets/events/ai_ignition_prize.jpeg",
      alt: "Team Solution Syndicates receiving First Prize certificates on stage at AI Ignition Hackathon 2026",
      recommendedPath: "public/assets/events/ai_ignition_prize.jpeg",
    },
    media: [
      {
        id: "ai-ign-1",
        type: "image",
        src: "/assets/events/ai_ignition_prize.jpeg",
        alt: "AI Ignition Hackathon 2026 award ceremony on stage",
        caption: "Award ceremony on stage with Team Solution Syndicates holding First Prize certificates.",
        slotLabel: "Award Ceremony",
        recommendedPath: "/assets/events/ai_ignition_prize.jpeg",
      },
      {
        id: "ai-ign-2",
        type: "image",
        src: "/assets/events/ai_ignition_round.jpeg",
        alt: "Team Solution Syndicates with judge at AI Ignition Hackathon 2026",
        caption: "Recognition moment on stage with the judging panel.",
        slotLabel: "Stage Recognition",
        recommendedPath: "/assets/events/ai_ignition_round.jpeg",
      },
      {
        id: "ai-ign-3",
        type: "image",
        src: "/assets/achievements/ai-ignition-appreciation-certificate.jpg",
        alt: "AI Ignition Hackathon 2026 Certificate of Appreciation awarded to Haritha N.",
        caption: "Certificate of Appreciation from IQAC & School of Computational Sciences, Shasun Jain College.",
        slotLabel: "Appreciation Cert",
        recommendedPath: "/assets/achievements/ai-ignition-appreciation-certificate.jpg",
      },
      {
        id: "ai-ign-4",
        type: "image",
        src: "/assets/events/aiignition.jpeg",
        alt: "Team presenting VigilStride concept to hackathon judge",
        caption: "Presenting the VigilStride predictive safety architecture during evaluation.",
        slotLabel: "Evaluation Pitch",
        recommendedPath: "/assets/events/aiignition.jpeg",
      },
      {
        id: "ai-ign-5",
        type: "image",
        src: "/assets/events/ai_ignition_explanation.jpeg",
        alt: "Explaining VigilStride wearable safety features to judge",
        caption: "Walking through VigilStride features and safety workflow with the evaluator.",
        slotLabel: "Project Explanation",
        recommendedPath: "/assets/events/ai_ignition_explanation.jpeg",
      },
      {
        id: "ai-ign-6",
        type: "image",
        src: "/assets/events/explnatiom.jpeg",
        alt: "Team Solution Syndicates Q&A session at AI Ignition Hackathon 2026",
        caption: "Interactive Q&A and technical defense with the judging panel.",
        slotLabel: "Judging Q&A",
        recommendedPath: "/assets/events/explnatiom.jpeg",
      },
    ],
  },

  {
    id: "codher-26",
    title: "CODHER'26",
    recognition: "Best Track Award / Track Winner",
    track: "Solutions for AI Ethicality",
    prize: "₹2,000",
    organization: "ACM-CEG",
    date: "11–12 April 2026",
    description:
      "Recognized as Track Winner (Best Track Award, ₹2,000) under the track 'Solutions for AI Ethicality' at CODHER'26 with Team Solution Syndicates (Haritha N, Joshikaa R, and Anusha).",
    certificate: {
      src: "/assets/achievements/codher-2026-certificate.jpg",
      alt: "CODHER'26 Certificate of Merit awarding Haritha N Track Winner (Solutions for AI Ethicality)",
      recommendedPath: "public/assets/achievements/codher-2026-certificate.jpg",
      fileType: "image",
    },
    photo: {
      src: "/assets/events/codher.png",
      alt: "CODHER'26 Track Winner banner featuring Haritha N, Joshikaa R, and Anusha",
      recommendedPath: "public/assets/events/codher.png",
    },
    media: [],
  },

  {
    id: "academic-excellence",
    title: "Academic Excellence Award",
    recognition: "First Topper · Academic Recognition",
    organization: "Adhiyamaan College of Engineering (Autonomous)",
    date: "II Semester · 2024–2028",
    description:
      "Awarded First Topper recognition (9.81 GPA, II Semester) in B.E. Computer Science and Engineering (Cybersecurity) at Adhiyamaan College of Engineering (Autonomous).",
    certificate: {
      alt: "Academic Excellence Award certificate",
      recommendedPath: "public/assets/achievements/academic-excellence-certificate.jpg",
      fileType: "image",
    },
    photo: {
      src: "/assets/events/academic_excellence.jpeg",
      alt: "Haritha N. receiving the Academic Excellence Award trophy at Adhiyamaan College of Engineering",
      recommendedPath: "public/assets/events/academic_excellence.jpeg",
    },
    media: [
      {
        id: "acad-0",
        type: "image",
        src: "/assets/events/award.jpeg",
        alt: "First Topper trophy for Haritha N. (9.81 GPA, II Semester, Department of CSE Cyber Security)",
        caption: "First Topper award trophy (9.81 GPA, II Semester, 2024–2028) from Adhiyamaan College of Engineering (Autonomous).",
        slotLabel: "First Topper Trophy",
        recommendedPath: "/assets/events/award.jpeg",
      },
      {
        id: "acad-1",
        type: "image",
        src: "/assets/events/academic_excellence.jpeg",
        alt: "Haritha N. receiving the Academic Excellence Award trophy on stage",
        caption: "Receiving the Academic Excellence Award from faculty at Adhiyamaan College of Engineering.",
        slotLabel: "Award Photo",
        recommendedPath: "/assets/events/academic_excellence.jpeg",
      },
      {
        id: "acad-2",
        type: "video",
        src: "/assets/events/academic_excellence.mp4",
        alt: "Academic Excellence Award ceremony video",
        caption: "Award ceremony video clip from the Department of Cyber Security recognition event.",
        slotLabel: "Ceremony Video",
        recommendedPath: "/assets/events/academic_excellence.mp4",
      },
    ],
  },
];
