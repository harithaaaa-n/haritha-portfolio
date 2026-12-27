/**
 * ============================================================
 * TECHNICAL EXPERTISE / SKILLS
 * Add, remove, or reorder skill categories as an array.
 * ============================================================
 */

import type { ExpertiseCategory } from "./types";

export const TECHNICAL_EXPERTISE: ExpertiseCategory[] = [
  {
    index: "01",
    category: "Programming",
    summary: "Core languages used across systems work, algorithms, and ML pipelines.",
    items: ["Python", "Java", "C"],
  },
  {
    index: "02",
    category: "AI / ML",
    summary: "Applied modeling, perception pipelines, and anomaly detection.",
    items: ["Machine Learning", "NLP", "Computer Vision"],
  },
  {
    index: "03",
    category: "Cybersecurity",
    summary: "Foundational network analysis, reconnaissance, and threat detection.",
    items: ["Network Security", "Nmap", "Wireshark"],
  },
  {
    index: "04",
    category: "Databases",
    summary: "Relational and document stores powering backend and mobile applications.",
    items: ["PostgreSQL", "MongoDB", "Firebase"],
  },
  {
    index: "05",
    category: "Development",
    summary: "Cross-platform mobile apps, backend APIs, and web interfaces.",
    items: ["Flutter", "HTML", "CSS"],
  },
  {
    index: "06",
    category: "Tools",
    summary: "Version control and collaborative engineering workflows.",
    items: ["Git", "GitHub"],
  },
  {
    index: "07",
    category: "IoT & Embedded",
    summary: "Microcontroller integration, wireless proximity, and sensor telemetry.",
    items: ["ESP32", "BLE", "Sensor Integration"],
  },
];
