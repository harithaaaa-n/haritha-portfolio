/**
 * ============================================================
 * CERTIFICATIONS
 * Add unlimited NPTEL or additional technical certifications below.
 * Keep fileType: "pdf" for PDFs and fileType: "image" for images.
 * ============================================================
 */

import { ASSET_PATHS } from "@/data/assets";
import type { CertificationItem } from "./types";

export const CERTIFICATIONS: CertificationItem[] = [
  // Five individual NPTEL cards (all verified PDFs wired)
  {
    id: "nptel-1",
    group: "nptel",
    title: "Practical Cyber Security for Cyber Security Practitioners",
    issuer: "NPTEL · IIT Kanpur",
    gradeOrScore: "Elite + Silver · 85%",
    year: "Jul–Oct 2025",
    notes:
      "Roll No: NPTEL25CS120S561500142 · 12 Weeks · Assignments: 23.75/25 · Proctored Exam: 61.5/75",
    certificate: {
      src: "/certificates/practical_cybersecurity.pdf",
      previewSrc: "/assets/certificates/nptel/practical-cybersecurity-preview.jpg",
      alt: "NPTEL Practical Cyber Security for Cyber Security Practitioners certificate",
      recommendedPath: ASSET_PATHS.certificates.nptel.practicalCyberSecurity,
      fileType: "pdf",
    },
  },
  {
    id: "nptel-2",
    group: "nptel",
    title: "Programming in Java",
    issuer: "NPTEL · IIT Kharagpur",
    gradeOrScore: "Elite + Silver · 81%",
    year: "Jul–Oct 2025",
    notes:
      "Roll No: NPTEL25CS110S361500063 · 12 Weeks · Assignments: 24.88/25 · Proctored Exam: 56.25/75",
    certificate: {
      src: "/certificates/programming_in_java.pdf",
      previewSrc: "/assets/certificates/nptel/programming-in-java-preview.jpg",
      alt: "NPTEL Programming in Java certificate",
      recommendedPath: ASSET_PATHS.certificates.nptel.programmingInJava,
      fileType: "pdf",
    },
  },
  {
    id: "nptel-3",
    group: "nptel",
    title: "Data Science for Engineers",
    issuer: "NPTEL · IIT Madras",
    gradeOrScore: "58% · 8 Weeks",
    year: "Jan–Mar 2026",
    notes:
      "Roll No: NPTEL26CS65S460800260 · Assignments: 23.21/25 · Proctored Exam: 34.5/75",
    certificate: {
      src: "/certificates/Data_science_for_engineers.pdf",
      previewSrc: "/assets/certificates/nptel/data-science-for-engineers-preview.jpg",
      alt: "NPTEL Data Science for Engineers certificate",
      recommendedPath: ASSET_PATHS.certificates.nptel.dataScienceForEngineers,
      fileType: "pdf",
    },
  },
  {
    id: "nptel-4",
    group: "nptel",
    title: "Problem Solving Through Programming in C",
    issuer: "NPTEL · IIT Kharagpur",
    gradeOrScore: "54% · 12 Weeks",
    year: "Jan–Apr 2025",
    notes:
      "Roll No: NPTEL25CS56S550200410 · Assignments: 24.19/25 · Proctored Exam: 30/75",
    certificate: {
      src: "/certificates/programming_in_c.pdf",
      previewSrc: "/assets/certificates/nptel/programming-in-c-preview.jpg",
      alt: "NPTEL Problem Solving Through Programming in C certificate",
      recommendedPath: ASSET_PATHS.certificates.nptel.programmingInC,
      fileType: "pdf",
    },
  },
  {
    id: "nptel-5",
    group: "nptel",
    title: "Artificial Intelligence: Concepts and Techniques",
    issuer: "NPTEL · IISc Bangalore",
    gradeOrScore: "Elite + Silver · 85%",
    year: "Jul–Oct 2026",
    notes:
      "Roll No: NPTEL26CS129S958800028 · 12 Weeks · Assignments: 25/25 · Proctored Exam: 60/75",
    certificate: {
      src: "/certificates/artificial_intelligence_concepts.pdf",
      previewSrc: "/assets/certificates/nptel/ai-concepts-preview.jpg",
      alt: "NPTEL Artificial Intelligence: Concepts and Techniques certificate",
      recommendedPath: ASSET_PATHS.certificates.nptel.fifthNptel,
      fileType: "pdf",
    },
  },

  // Additional verified cybersecurity & technical certifications
  {
    id: "cisco-intro-cyber",
    group: "additional",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    gradeOrScore: "Verified Completion",
    year: "06 Dec 2025",
    certificate: {
      src: "/assets/certificates/technical/cisco-intro-cybersecurity.jpg",
      alt: "Cisco Networking Academy Introduction to Cybersecurity certificate awarded to Haritha N",
      recommendedPath: "/assets/certificates/technical/cisco-intro-cybersecurity.jpg",
      fileType: "image",
    },
  },
  {
    id: "hackedge-cyber",
    group: "additional",
    title: "HackEdge 1.0: Cybersecurity for Future Defenders",
    issuer: "Adhiyamaan College of Engineering & SecForgTek Solutions",
    gradeOrScore: "Certificate of Completion",
    year: "27–31 Oct 2025",
    notes: "FutureReady Add-On Accelerator Course · Certificate No: ACE-CSE CS 020",
    certificate: {
      src: "/assets/certificates/technical/hackedge-cybersecurity.jpg",
      alt: "HackEdge 1.0: Cybersecurity for Future Defenders certificate awarded to Haritha N",
      recommendedPath: "/assets/certificates/technical/hackedge-cybersecurity.jpg",
      fileType: "image",
    },
  },
  {
    id: "linux-foundation-lfs101",
    group: "additional",
    title: "Introduction to Linux (LFS101)",
    issuer: "The Linux Foundation",
    gradeOrScore: "Verified Completion",
    year: "06 Dec 2025",
    notes: "Certificate ID: LF-10ozkoa5vy",
    certificate: {
      src: "/assets/certificates/technical/linux-foundation-lfs101.jpg",
      alt: "The Linux Foundation Introduction to Linux (LFS101) certificate awarded to Haritha N",
      recommendedPath: "/assets/certificates/technical/linux-foundation-lfs101.jpg",
      fileType: "image",
    },
  },
  {
    id: "arka-enterprise-networking",
    group: "additional",
    title: "Enterprises Networking Fundamentals",
    issuer: "Arka Technologies & Adhiyamaan College of Engineering",
    gradeOrScore: "Course Completion",
    year: "25 Feb–04 Mar 2026",
    notes: "Value Added Course · Dept. of CSE (Cyber Security)",
    certificate: {
      src: "/assets/certificates/technical/arka-enterprise-networking.jpg",
      alt: "Enterprises Networking Fundamentals certificate awarded to Haritha N",
      recommendedPath: "/assets/certificates/technical/arka-enterprise-networking.jpg",
      fileType: "image",
    },
  },
  {
    id: "linkedin-ai-foundations",
    group: "additional",
    title: "Artificial Intelligence Foundations: Machine Learning",
    issuer: "LinkedIn Learning",
    gradeOrScore: "Verified Completion",
    year: "02 Jul 2026",
    notes: "Duration: 1 hr 56 min · Skills: Machine Learning, AI, AI Foundations",
    certificate: {
      src: "/assets/certificates/technical/linkedin-ai-foundations-ml.png",
      alt: "LinkedIn Learning Artificial Intelligence Foundations: Machine Learning certificate for Haritha N",
      recommendedPath: "/assets/certificates/technical/linkedin-ai-foundations-ml.png",
      fileType: "image",
    },
  },
  {
    id: "mongodb-basics",
    group: "additional",
    title: "MongoDB Basics for Students",
    issuer: "MongoDB, Inc.",
    gradeOrScore: "Proof of Completion",
    year: "22 Jul 2026",
    notes: "Certificate ID: MDBv8hw0ayaxp",
    certificate: {
      src: "/assets/certificates/technical/mongodb-basics-for-students.jpg",
      alt: "MongoDB Basics for Students proof of completion for Haritha N",
      recommendedPath: "/assets/certificates/technical/mongodb-basics-for-students.jpg",
      fileType: "image",
    },
  },
  {
    id: "mongodb-ai-data-strategy",
    group: "additional",
    title: "AI Data Strategy with MongoDB",
    issuer: "MongoDB, Inc.",
    gradeOrScore: "Proof of Completion",
    year: "22 Jul 2026",
    notes: "Certificate ID: MDBle7we9d2fi",
    certificate: {
      src: "/assets/certificates/technical/mongodb-ai-data-strategy.jpg",
      alt: "AI Data Strategy with MongoDB proof of completion for Haritha N",
      recommendedPath: "/assets/certificates/technical/mongodb-ai-data-strategy.jpg",
      fileType: "image",
    },
  },
  {
    id: "synvolve-applied-ai-ml-genai",
    group: "additional",
    title: "Applied AI, ML & Generative AI",
    issuer: "Synvolve Intellis & Adhiyamaan College of Engineering",
    gradeOrScore: "5-Day Value Added Programme",
    year: "10–14 Aug 2026",
    certificate: {
      src: "/assets/certificates/technical/synvolve-applied-ai-ml-genai.jpg",
      alt: "Applied AI, ML & Generative AI certificate awarded to Haritha N",
      recommendedPath: "/assets/certificates/technical/synvolve-applied-ai-ml-genai.jpg",
      fileType: "image",
    },
  },
  {
    id: "ibm-skillsbuild-aicte-bharatcares",
    group: "additional",
    title: "AICTE | AI Data Science & Predictive Analytics Internship | BharatCares",
    issuer: "IBM SkillsBuild",
    gradeOrScore: "Completion Certificate",
    year: "21 Dec 2026",
    notes: "Plan ID: PLAN-519E87082B84",
    certificate: {
      src: "/assets/certificates/technical/ibm-skillsbuild-aicte-bharatcares.pdf",
      previewSrc: "/assets/certificates/technical/ibm-skillsbuild-aicte-bharatcares-preview.jpg",
      alt: "IBM SkillsBuild AICTE AI Data Science & Predictive Analytics Internship BharatCares certificate",
      recommendedPath: "/assets/certificates/technical/ibm-skillsbuild-aicte-bharatcares.pdf",
      fileType: "pdf",
    },
  },
];
