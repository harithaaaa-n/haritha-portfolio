/**
 * ============================================================
 * EVENTS & PARTICIPATION
 * Each event supports:
 * - Main event photograph
 * - Certificate (optional)
 * - 6 scrollable media slots
 * - 5 photographs + 1 video
 * ============================================================
 */

import type { EventItem } from "./types";

export const EVENTS_AND_PARTICIPATION: EventItem[] = [
  {
    id: "project-expo-iot",
    eventName: "Department Project Expo - IoT Project",
    category: "Project Expo",
    organizer: "Department of CSE (Cyber Security), Adhiyamaan College of Engineering",
    date: "22 August 2026",
    location: "Adhiyamaan College of Engineering, Hosur",
    participationDetails:
      "Participated in the departmental Project Expo as the Team Leader of an IoT-based project. Led the team through project development, coordination, technical implementation, preparation and presentation. Gained practical experience in IoT development, teamwork, problem-solving and presenting technical solutions before evaluators.",
    teamOrProject: "IoT Project - Team Leader",
    outcomeType: "Participation",
    outcomeNote: "Project Expo Participation and Team Leadership",
    photo: {
      src: "/assets/events/iot_project_main.jpeg",
      alt: "Haritha N. receiving certificate on stage at the Department Project Expo",
      recommendedPath: "/assets/events/iot_project_main.jpeg",
    },
    media: [
      {
        type: "image",
        src: "/assets/events/iot.jpeg",
        slotLabel: "Team Recognition",
        alt: "Team with faculty on stage holding certificates at the Project Expo",
        caption: "Team photo with faculty on stage holding certificates at the Department Project Expo.",
        recommendedPath: "/assets/events/iot.jpeg",
      },
      {
        type: "image",
        src: "/assets/events/iot_discussion.jpeg",
        slotLabel: "Evaluator Discussion",
        alt: "Team presenting and discussing the IoT project with evaluator",
        caption: "Discussing the IoT project architecture and implementation at the evaluator table.",
        recommendedPath: "/assets/events/iot_discussion.jpeg",
      },
      {
        type: "image",
        src: "/assets/events/iot_explanation.jpeg",
        slotLabel: "Project Q&A",
        alt: "Team explaining IoT project workflow during evaluation",
        caption: "Explaining project workflow and hardware integration during Q&A with the evaluator.",
        recommendedPath: "/assets/events/iot_explanation.jpeg",
      },
      {
        type: "video",
        src: "/assets/events/iot.mp4",
        slotLabel: "Project Demo Video",
        alt: "IoT project live demonstration video",
        caption: "Demonstration video captured at the Department Project Expo.",
        recommendedPath: "/assets/events/iot.mp4",
      },
    ],
  },

  {
    id: "ideathon-2026",
    eventName: "IDEATHON 2026",
    category: "Ideathon",
    organizer: "Cyberwarriors Club, Department of CSE (Cyber Security)",
    date: "2026",
    location: "Adhiyamaan College of Engineering",
    participationDetails:
      "Participated in IDEATHON 2026 as part of Team Solution Syndicates. Presented our idea before judges and an enthusiastic audience after extensive brainstorming, refinement, preparation and teamwork. Engaged in meaningful discussions, received valuable feedback and gained experience in communicating innovative ideas, collaborative problem-solving and technical pitching.",
    teamOrProject: "Team Solution Syndicates",
    outcomeType: "Participation",
    outcomeNote: "Ideathon Participation",
    photo: {
      src: "/assets/events/cyberwarriorsclub.jpg",
      alt: "Team Solution Syndicates presenting VigilStride at IDEATHON 2026",
      recommendedPath: "/assets/events/cyberwarriorsclub.jpg",
    },
    media: [
      {
        type: "image",
        src: "/assets/events/ideathon_cyberwarriors.jpg",
        slotLabel: "How VigilStride Works",
        alt: "Presentation highlights explaining how VigilStride works at IDEATHON 2026",
        caption: "Collage capturing the VigilStride presentation at IDEATHON 2026.",
        recommendedPath: "/assets/events/ideathon_cyberwarriors.jpg",
      },
    ],
  },

  {
    id: "smartlot-project-expo-2026",
    eventName: "Project Expo 2026 - SmartLot",
    category: "Project Expo",
    organizer: "Department of CSE (Cyber Security), Adhiyamaan College of Engineering",
    date: "30 January 2026",
    location: "Adhiyamaan College of Engineering, Hosur",
    participationDetails:
      "Presented SmartLot, a Smart Parking Management System, at the departmental Project Expo. Contributed to transforming an initial idea into a working application through development, debugging, testing, multiple project reviews and team collaboration. Successfully moved beyond localhost development by deploying the project for real-world accessibility. The experience strengthened practical development, deployment, problem-solving and technical presentation skills.",
    teamOrProject: "SmartLot - Smart Parking Management System",
    outcomeType: "Project Presentation",
    outcomeNote: "Live Project Demonstration",
    photo: {
      src: "/assets/events/Project%20Expo%202026%20-%20SmartLot.jpg",
      alt: "Haritha N. presenting SmartLot on stage at Project Expo 2026",
      recommendedPath: "/assets/events/Project Expo 2026 - SmartLot.jpg",
    },
    media: [
      {
        type: "image",
        src: "/assets/events/project.jpg",
        slotLabel: "Innovation Showcase",
        alt: "Innovation Showcase collage featuring judges panel and SmartLot team presentation",
        caption: "Innovation Showcase collage from Project Expo 2026 (30 January 2026).",
        recommendedPath: "/assets/events/project.jpg",
      },
    ],
  },

  {
    id: "cyberdome-ideathon",
    eventName: "Idea Day - CyberDome+",
    category: "Ideathon",
    organizer: "Department of CSE (Cyber Security), Adhiyamaan College of Engineering",
    date: "2026",
    location: "Adhiyamaan College of Engineering",
    participationDetails:
      "Participated in Idea Day with CyberDome+, presenting an innovative project concept. Collaborated with teammates on idea development, presentation preparation and last-minute refinements. Presented before judges and mentors, received constructive feedback and gained valuable experience in idea pitching, teamwork and communicating technical concepts.",
    teamOrProject: "CyberDome+",
    outcomeType: "Participation",
    outcomeNote: "Idea Presentation",
    photo: {
      src: "/assets/events/cyberdome+_.jpg",
      alt: "Team presenting CyberDome+ at Idea Day",
      recommendedPath: "/assets/events/cyberdome+_.jpg",
    },
    media: [
      {
        type: "video",
        src: "/assets/events/cyberdome+.mp4",
        slotLabel: "CyberDome+ Presentation",
        alt: "CyberDome+ idea presentation video",
        caption: "Recorded presentation clip from Idea Day featuring CyberDome+.",
        recommendedPath: "/assets/events/cyberdome+.mp4",
      },
    ],
  },

  {
    id: "sih-internal-hackathon",
    eventName: "Smart India Hackathon - Internal Hackathon",
    category: "Hackathon",
    organizer: "Adhiyamaan College of Engineering",
    date: "16 September 2025",
    location: "Adhiyamaan College of Engineering",
    participationDetails:
      "Participated in the institution-level Smart India Hackathon internal selection process as part of Team Solution Syndicates. Collaborated with a multidisciplinary team during idea development, problem identification, brainstorming and presentation. Received feedback from judges and mentors. The team was nominated through the internal selection process for SIH.",
    teamOrProject: "Team Solution Syndicates - Krishi Sakhi",
    outcomeType: "Nomination",
    outcomeNote: "Nominated through Internal Hackathon",
    photo: {
      src: "/assets/events/sih.jpg",
      alt: "Team Solution Syndicates presenting Krishi Sakhi at SIH 2025 Internal Hackathon",
      recommendedPath: "/assets/events/sih.jpg",
    },
    media: [
      {
        type: "image",
        src: "/assets/events/sih2.jpg",
        slotLabel: "SIH Pitch",
        alt: "Team pitching Krishi Sakhi during Smart India Hackathon 2025 internal selection",
        caption: "Additional view from the Krishi Sakhi pitch at the SIH 2025 internal hackathon.",
        recommendedPath: "/assets/events/sih2.jpg",
      },
    ],
  },

  {
    id: "phishshield-project-expo",
    eventName: "First Semester Project Day - PhishShield",
    category: "Project Expo",
    organizer: "Department of CSE (Cyber Security), Adhiyamaan College of Engineering",
    date: "2024",
    location: "Adhiyamaan College of Engineering",
    participationDetails:
      "Presented PhishShield, a Machine Learning-based phishing email detector developed using Python, during the first semester. Worked on collecting datasets, extracting email-related features, training and testing a machine learning model to identify potential phishing emails. Received a prize for the project, marking an early milestone in combining cybersecurity with intelligent systems.",
    teamOrProject: "PhishShield - Machine Learning-Based Phishing Email Detector",
    outcomeType: "Prize",
    outcomeNote: "Project Day Prize Recipient",
    photo: {
      src: "/assets/events/phisheld_demostration.png",
      alt: "Haritha N. and teammates demonstrating PhishShield to the evaluator",
      recommendedPath: "/assets/events/phisheld_demostration.png",
    },
    media: [
      {
        type: "image",
        src: "/assets/events/phishshield-winners.jpg",
        slotLabel: "Prize Recipients",
        alt: "PhishShield team and prize winners with faculty at First Semester Project Day",
        caption: "Prize recipients with faculty after the First Semester Project Day presentation.",
        recommendedPath: "/assets/events/phishshield-winners.jpg",
      },
      {
        type: "image",
        src: "/assets/events/phishshield-evaluation.jpg",
        slotLabel: "Live Evaluation",
        alt: "Haritha N. and teammates presenting PhishShield on laptops during evaluation",
        caption: "Presenting the PhishShield ML phishing email detector to faculty evaluators.",
        recommendedPath: "/assets/events/phishshield-evaluation.jpg",
      },
      {
        type: "video",
        src: "/assets/events/phishsheld.mp4",
        slotLabel: "PhishShield Demo",
        alt: "PhishShield project demonstration video",
        caption: "Video clip from the First Semester Project Day showcasing PhishShield.",
        recommendedPath: "/assets/events/phishsheld.mp4",
      },
      {
        type: "video",
        src: "/assets/events/phishield_video.mp4",
        slotLabel: "PhishShield Full Video",
        alt: "PhishShield full presentation and demonstration video",
        caption: "Extended demonstration video of PhishShield from First Semester Project Day.",
        recommendedPath: "/assets/events/phishield_video.mp4",
      },
    ],
  },

  {
    id: "dynamic-web-development-workshop",
    eventName: "Hands-on Workshop on Dynamic Web Application Development",
    category: "Workshop",
    organizer: "CSI Student Branch, Adhiyamaan College of Engineering",
    date: "3–4 September 2025",
    location: "Adhiyamaan College of Engineering",
    participationDetails:
      "Successfully completed a two-day hands-on workshop covering end-to-end dynamic web application development. Gained practical exposure to frontend design, backend development and database integration while building a complete web application. Strengthened full-stack development skills and understanding of designing and implementing dynamic, real-world web solutions.",
    outcomeType: "Workshop Completion",
    outcomeNote: "Successfully Completed - Two-Day Hands-on Workshop",
    certificate: {
      src: "/assets/events/handson_workshop.png",
      alt: "Certificate of Participation for Hands-on Workshop on Dynamic Web Application Development",
      recommendedPath: "/assets/events/handson_workshop.png",
      fileType: "image",
    },
    media: [],
  },
];