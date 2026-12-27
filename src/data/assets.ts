/**
 * ============================================================
 * CENTRALIZED PORTFOLIO ASSET REGISTRY
 * ============================================================
 * Upload real files into `public/assets/...` and set the
 * corresponding `src` value below (e.g. "/assets/profile/portrait.jpg").
 *
 * Leaving `src` as `undefined` cleanly displays an editable
 * placeholder frame with zero broken image icons.
 */

export const ASSET_PATHS = {
  profile: {
    portrait: {
      src: "/assets/profile/haritha-portrait.jpg" as string | undefined,
      recommendedPath: "public/assets/profile/haritha-portrait.jpg",
    },
  },

  resume: {
    pdfUrl: "/assets/resume/HARITHA_RESUME.pdf",
    fileName: "HARITHA_RESUME.pdf",
    recommendedPath: "public/assets/resume/HARITHA_RESUME.pdf",
  },

  projects: {
    ethicalAttendance: {
      cover: "public/assets/projects/ethical-attendance/cover.jpg.png",
      groupRecognition: "public/assets/projects/ethical-attendance/group-recognition.jpg",
      flutterUi: "public/assets/projects/ethical-attendance/flutter-ui.jpg",
      esp32Ble: "public/assets/projects/ethical-attendance/esp32-ble.jpg",
      architecture: "public/assets/projects/ethical-attendance/architecture.png",
      collegeSetup: "public/assets/projects/ethical-attendance/college-implementation.jpg",
      demoVideo: "public/assets/videos/ethical-attendance/demo.mp4",
    },
    vigilstride: {
      cover: "public/assets/projects/vigilstride/cover.jpg",
      hardware: "public/assets/projects/vigilstride/hardware-setup.jpg",
      mlAnalysis: "public/assets/projects/vigilstride/ml-analysis.png",
      flutterSos: "public/assets/projects/vigilstride/flutter-sos.jpg",
      architecture: "public/assets/projects/vigilstride/architecture.png",
      demoVideo: "public/assets/videos/vigilstride/demo.mp4",
    },
    phishingEmailDetector: {
      cover: "public/assets/projects/phishing-email-detector/cover.jpg.png",
      ruleBased: "public/assets/projects/phishing-email-detector/interface.png",
      mlBased: "public/assets/projects/phishing-email-detector/email detection.png",
      architecture: "public/assets/projects/phishing-email-detector/load messages.png",
      demoVideo: "public/assets/videos/phishing-email-detector/demo.mp4",
    },
    smartParking: {
      cover: "public/assets/projects/smart-parking/cover.jpg.png",
      hardwareModel: "public/assets/projects/smart-parking/parking.png",
      softwareUi: "public/assets/projects/smart-parking/processing.png",
      circuit: "public/assets/projects/smart-parking/slots.png",
      demoVideo: "public/assets/videos/smart-parking/demo.mp4",
    },
    cyberguardAi: {
      cover: "public/assets/projects/cyberguard-ai/cover.jpg",
      agentArchitecture: "public/assets/projects/cyberguard-ai/agent-architecture.png",
      androidWip: "public/assets/projects/cyberguard-ai/android-wip.png",
      investigationFlow: "public/assets/projects/cyberguard-ai/investigation-flow.png",
      demoVideo: "public/assets/videos/cyberguard-ai/demo.mp4",
    },
  },

  achievements: {
    aiIgnitionCert: "public/assets/achievements/ai-ignition-2026-certificate.jpg",
    aiIgnitionPhoto: "public/assets/achievements/ai-ignition-2026-award.jpg",
    codherCert: "public/assets/achievements/codher-26-certificate.jpg",
    codherPhoto: "public/assets/achievements/codher-26-award.jpg",
    academicCert: "public/assets/achievements/academic-excellence-certificate.jpg",
    academicPhoto: "public/assets/achievements/academic-excellence-award.jpg",
  },

  events: {
    workshopPhoto: "public/assets/events/workshop-01-photo.jpg",
    workshopCert: "public/assets/events/workshop-01-certificate.jpg",
    hackathonPhoto: "public/assets/events/hackathon-01-photo.jpg",
    hackathonCert: "public/assets/events/hackathon-01-certificate.jpg",
    competitionCert: "public/assets/events/competition-01-certificate.jpg",
    seminarCert: "public/assets/events/seminar-01-certificate.jpg",
  },

  certificates: {
    nptel: {
      practicalCyberSecurity: "public/certificates/practical_cybersecurity.pdf",
      programmingInJava: "public/certificates/programming_in_java.pdf",
      dataScienceForEngineers: "public/certificates/Data_science_for_engineers.pdf",
      programmingInC: "public/certificates/programming_in_c.pdf",
      fifthNptel: "public/certificates/artificial_intelligence_concepts.pdf",
    },
    technical: {
      ciscoIntroCyber: "public/assets/certificates/technical/cisco-intro-cybersecurity.pdf",
      hackedgeCyber: "public/assets/certificates/technical/hackedge-cybersecurity.pdf",
    },
    other: {
      additional01: "public/assets/certificates/other/additional-01.pdf",
    },
  },
} as const;
