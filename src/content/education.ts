/**
 * ============================================================
 * EDUCATION TIMELINE
 * Add unlimited college/school entries or academic milestones.
 * Academic details and scores reflect verified information.
 * ============================================================
 */

import type { EducationEntry } from "./types";

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    id: "undergraduate",
    group: "college",
    level: "Undergraduate Education",
    institution: "Adhiyamaan College of Engineering (Autonomous)",
    degreeOrStream: "Bachelor of Engineering (B.E.)",
    department: "Computer Science and Engineering",
    specialization: "Cyber Security",
    honours: "Artificial Intelligence and Data Science",
    period: "2024–2028",
    scoreOrPerformance: "CGPA: 9.7",
    highlights: [
      "Active participation in AI/ML, cybersecurity, and technical competitions",
    ],
    coursework: [
      "Data Structures & Algorithms",
      "Programming in C & Java",
      "Computer Networks & Network Security",
      "Database Management Systems",
      "Machine Learning & Data Science Foundations",
      "Operating Systems & Software Engineering",
    ],
  },
  {
    id: "school-maharshi",
    group: "school",
    level: "School Education",
    institution: "Maharshi Vidya Mandir",
    degreeOrStream: "Senior Secondary & Secondary Education",
    board: "Central Board of Secondary Education (CBSE)",
    milestones: [
      {
        id: "class-12",
        qualification: "Class 12",
        levelLabel: "Senior Secondary",
        board: "Central Board of Secondary Education (CBSE)",
        stream: "PCBM (Physics, Chemistry, Biology and Mathematics)",
        scoreLabel: "Percentage",
        scoreValue: "84%",
      },
      {
        id: "class-10",
        qualification: "Class 10",
        levelLabel: "Secondary",
        board: "Central Board of Secondary Education (CBSE)",
        scoreLabel: "Percentage",
        scoreValue: "87.2%",
      },
    ],
  },
];