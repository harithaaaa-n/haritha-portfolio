/**
 * ============================================================
 * FEATURED PROJECTS & CASE STUDIES
 * Add unlimited projects to the array below.
 * Each project supports unlimited photos and videos inside `media[]`,
 * plus automatic discovery from public/assets/projects/<folder>/ and
 * public/assets/videos/<folder>/.
 * ============================================================
 */

import { ASSET_PATHS } from "@/data/assets";
import type { ProjectItem } from "./types";

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    index: "01",
    slug: "ethical-attendance-system",
    title: "Ethical Attendance System",
    subtitle: "Group-Photo Facial Recognition with Liveness & BLE Proximity Validation",
    categories: ["Computer Vision", "AI", "IoT"],
    status: "implemented",
    statusLabel: "College Implementation",
    summary:
      "An ethical smart attendance management system developed for our college, integrating facial recognition, group photograph-based attendance, liveness verification, and Bluetooth proximity validation.",
    technologies: [
      "Python",
      "Flask",
      "Flutter",
      "PostgreSQL",
      "InsightFace",
      "OpenCV",
      "ESP32 BLE",
    ],
    highlights: [
      "Actual college implementation",
      "Group photograph-based recognition",
      "Face recognition & liveness detection",
      "Bluetooth proximity verification (ESP32 BLE)",
      "Admin, teacher, and student interfaces",
      "Structured attendance management",
    ],
    cover: {
      src: "/assets/projects/ethical-attendance/cover.jpg.png",
      alt: "Ethical Attendance System Faculty Station portal at Adhiyamaan College of Engineering",
      slotLabel: "Faculty Station Portal",
      recommendedPath: "/assets/projects/ethical-attendance/cover.jpg.png",
    },
    overview:
      "Designed and developed for our college environment, the Ethical Attendance System replaces easily gamed manual roll calls and single-check-in systems with a multi-factor verification pipeline. It combines group classroom photograph processing, facial recognition, liveness checks, and physical classroom proximity validation via ESP32 BLE beacons across dedicated Admin, Teacher, and Student interfaces.",
    problemStatement:
      "Traditional classroom attendance consumes instructional time and remains susceptible to proxy marking. Conversely, naive face-recognition apps can be spoofed with printed photos or screen replays, or triggered remotely outside the classroom.",
    existingLimitations: [
      "Manual roll calls reduce teaching time and introduce transcription errors.",
      "Single-device face check-ins create bottlenecks and lack spoof resistance.",
      "Pure software attendance apps cannot confirm physical presence inside a classroom.",
      "Many commercial systems overlook ethical safeguards, transparency, and role separation.",
    ],
    proposedSolution:
      "A layered verification workflow that captures group classroom photographs for simultaneous recognition via InsightFace and OpenCV, applies liveness verification to deter spoofing, cross-checks physical presence using ESP32 BLE proximity signals, and records audited attendance logs in PostgreSQL through a Flask API consumed by Flutter interfaces for Admin, Teacher, and Student roles.",
    architectureSummary:
      "Flutter mobile/client roles communicate with a Python/Flask backend orchestrating InsightFace/OpenCV recognition and liveness checks, synchronized with ESP32 BLE proximity validation and persisted in PostgreSQL.",
    architectureNodes: [
      {
        id: "esp32-ble",
        layer: "Physical Layer",
        title: "ESP32 BLE Beacon",
        detail: "Broadcasts proximity signal for in-classroom presence validation.",
      },
      {
        id: "flutter-app",
        layer: "Client Layer",
        title: "Flutter Interfaces",
        detail: "Dedicated views for Admin, Teacher, and Student workflows.",
      },
      {
        id: "flask-api",
        layer: "Backend API",
        title: "Python & Flask Server",
        detail: "Handles authentication, attendance sessions, and verification orchestration.",
      },
      {
        id: "cv-pipeline",
        layer: "Vision Engine",
        title: "InsightFace & OpenCV",
        detail: "Group photo face detection, embedding matching, and liveness verification.",
      },
      {
        id: "postgres",
        layer: "Data Layer",
        title: "PostgreSQL",
        detail: "Stores student profiles, attendance records, and role-based access data.",
      },
    ],
    implementationWorkflow: [
      "Configure role-based accounts and structured attendance records inside PostgreSQL.",
      "Deploy ESP32 BLE node inside the classroom to verify physical proximity during active sessions.",
      "Capture classroom group photographs via the teacher interface for batch face detection.",
      "Process images through OpenCV and InsightFace pipelines with liveness verification checks.",
      "Cross-verify recognized identities with proximity confirmation before logging final attendance.",
      "Surface transparent attendance history and management controls to Admin, Teacher, and Student roles.",
    ],
    individualContribution:
      "Contributed to end-to-end design, integration, and testing across the facial recognition pipeline, role-based interfaces, and classroom verification workflow.",
    challengesEncountered: [
      "Handling varying classroom lighting, camera angles, and partial occlusions in group photographs.",
      "Balancing anti-spoofing liveness verification with smooth classroom workflow usability.",
      "Coordinating BLE proximity validation reliably across devices alongside server-side recognition.",
      "Maintaining clear separation of privileges between Admin, Teacher, and Student interfaces.",
    ],
    actualOutcomes: [
      "Built as an actual college implementation supporting multi-role attendance workflows.",
      "Integrated group-photo facial recognition, liveness checks, and ESP32 BLE proximity verification in one system.",
    ],
    authenticityNote: undefined,
    media: [
      {
        id: "ea-0",
        type: "image",
        src: "/assets/projects/ethical-attendance/cover.jpg.png",
        alt: "Ethical Attendance System Faculty Station portal landing screen at Adhiyamaan College of Engineering",
        caption: "Faculty Station portal for Student, Faculty, and Admin attendance workflows.",
        slotLabel: "Faculty Station Portal",
        recommendedPath: ASSET_PATHS.projects.ethicalAttendance.cover,
        mediaCategory: "Application Screenshot",
      },
      {
        id: "ea-3",
        type: "video",
        src: "/assets/videos/ethical-attendance/demo.mp4.mp4",
        alt: "Ethical Attendance System demonstration video",
        caption: "End-to-end walkthrough of attendance capture, recognition, and BLE verification.",
        slotLabel: "System Demo",
        recommendedPath: "/assets/videos/ethical-attendance/demo.mp4.mp4",
        mediaCategory: "Video Demonstration",
      },
    ],
  },
  {
    index: "02",
    slug: "vigilstride",
    title: "VigilStride",
    subtitle: "AI-Driven Predictive Safety Through Intelligent Gait and Threat Analysis",
    categories: ["AI/ML", "Predictive Safety", "IoT"],
    status: "developed",
    statusLabel: "Developed",
    summary:
      "A predictive personal safety system combining wearable gait sensing on ESP32-C3 with machine learning anomaly detection, behavioural classification, and a Flutter Emergency SOS interface.",
    technologies: [
      "ESP32-C3",
      "FSR Sensors",
      "MPU6050",
      "Isolation Forest",
      "Random Forest",
      "Python",
      "Flutter",
    ],
    highlights: [
      "Gait analysis & motion telemetry",
      "Behavioural anomaly detection",
      "Isolation Forest & Random Forest models",
      "ESP32-C3 wearable hardware",
      "FSR pressure & MPU6050 IMU sensors",
      "Flutter companion app with Emergency SOS",
    ],
    cover: {
      src: "/assets/projects/vigilstride/cover.jpg",
      alt: "VigilStride wearable ESP32-C3 hardware prototype with dual FSR sensors and MPU6050 IMU",
      slotLabel: "ESP32-C3 Wearable Prototype",
      recommendedPath: ASSET_PATHS.projects.vigilstride.cover,
    },
    overview:
      "VigilStride explores proactive personal safety by reading real-time movement signatures rather than waiting purely for a manual panic button press. A compact ESP32-C3 sensor unit combines Force Sensitive Resistors (FSR) and an MPU6050 inertial measurement unit to analyze gait patterns, detect behavioural anomalies through Isolation Forest and Random Forest models, and interface with a Flutter app supporting Emergency SOS workflows.",
    problemStatement:
      "Conventional safety apps rely heavily on the user manually unlocking a phone and pressing a panic trigger, an action that may be impossible during sudden distress, falls, or rapid threat escalation.",
    existingLimitations: [
      "Manual-only SOS triggers fail when a user cannot reach or operate their phone.",
      "Single-threshold motion alarms trigger excessive false positives during normal movement.",
      "Lack of integrated foot-pressure and inertial context limits gait-anomaly differentiation.",
    ],
    proposedSolution:
      "A sensor-to-app predictive safety pipeline combining FSR plantar pressure signals and MPU6050 motion data captured by an ESP32-C3 microcontroller. Machine learning models (Isolation Forest for unsupervised anomaly detection and Random Forest for supervised classification) evaluate behavioural deviations and connect to a Flutter companion interface with Emergency SOS alerting.",
    architectureSummary:
      "Wearable FSR + MPU6050 sensors feed the ESP32-C3 controller, streaming gait features into Isolation Forest / Random Forest analysis connected to the Flutter Emergency SOS app.",
    architectureNodes: [
      {
        id: "sensors",
        layer: "Sensing Layer",
        title: "FSR & MPU6050",
        detail: "Captures plantar pressure distribution, acceleration, and angular motion.",
      },
      {
        id: "mcu",
        layer: "Edge Hardware",
        title: "ESP32-C3",
        detail: "Acquires multi-sensor telemetry and handles compact wearable communication.",
      },
      {
        id: "anomaly",
        layer: "Anomaly Model",
        title: "Isolation Forest",
        detail: "Flags unusual gait deviations without requiring exhaustive threat labels.",
      },
      {
        id: "classifier",
        layer: "Classification",
        title: "Random Forest",
        detail: "Distinguishes behavioural movement states from normal walking signatures.",
      },
      {
        id: "flutter-sos",
        layer: "Mobile Safety",
        title: "Flutter & SOS",
        detail: "Monitors safety state and supports Emergency SOS alerting workflows.",
      },
    ],
    implementationWorkflow: [
      "Wire and calibrate Force Sensitive Resistors (FSR) and the MPU6050 IMU with the ESP32-C3.",
      "Collect multi-channel gait telemetry representing movement and pressure patterns.",
      "Extract structured features suitable for anomaly detection and behavioural classification.",
      "Apply Isolation Forest to detect irregular patterns and Random Forest to classify risk states.",
      "Connect processed insights to the Flutter mobile interface featuring Emergency SOS alerts.",
    ],
    individualContribution:
      "Worked across wearable sensor integration (ESP32-C3, FSR, MPU6050), gait anomaly detection logic, and the Flutter companion safety application.",
    challengesEncountered: [
      "Synchronizing pressure readings from FSR sensors with inertial signals from the MPU6050.",
      "Differentiating benign movement variations from genuine behavioural anomalies.",
      "Designing a compact wearable setup around the ESP32-C3 with reliable telemetry.",
    ],
    actualOutcomes: [
      "Integrated FSR, MPU6050, and ESP32-C3 hardware with Isolation Forest and Random Forest analysis.",
      "Connected predictive gait threat monitoring, live GPS telemetry, and gesture-based Emergency SOS workflows inside the Flutter application.",
    ],
    authenticityNote: undefined,
    media: [
      {
        id: "vs-1",
        type: "image",
        src: "/assets/projects/vigilstride/cover.jpg",
        alt: "VigilStride ESP32-C3 hardware prototype with FSR sensors, MPU6050 IMU, battery, and status LED",
        caption: "Seeed Studio ESP32-C3 wearable prototype wired with dual FSR plantar pressure sensors, MPU6050 IMU, LiPo battery, and status LED.",
        slotLabel: "Hardware Setup",
        recommendedPath: ASSET_PATHS.projects.vigilstride.cover,
        mediaCategory: "Hardware Photograph",
      },
      {
        id: "vs-2",
        type: "image",
        src: "/assets/projects/vigilstride/ml-analysis.png",
        alt: "VigilStride Smart Insole app screen displaying live FSR heel/toe pressure, gait state, and IMU angles",
        caption: "Smart Insole screen displaying live heel/toe FSR pressure, gait state, step count, pitch/roll IMU angles, and device health.",
        slotLabel: "Smart Insole UI",
        recommendedPath: ASSET_PATHS.projects.vigilstride.mlAnalysis,
        mediaCategory: "Application Screenshot",
      },
      {
        id: "vs-5",
        type: "image",
        src: "/assets/projects/vigilstride/device%20health.jpeg",
        alt: "VigilStride Smart Insole overall device health 98% and emergency sensor metrics",
        caption: "System health dashboard showing 98% overall device health, risk level, fall alarm state, and quick tap-gesture controls.",
        slotLabel: "Device Health",
        recommendedPath: "/assets/projects/vigilstride/device health.jpeg",
        mediaCategory: "Application Screenshot",
      },
      {
        id: "vs-3",
        type: "image",
        src: "/assets/projects/vigilstride/ml-analysis1.png",
        alt: "VigilStride AI and Gait Analytics screen showing safety score and real-time step prediction",
        caption: "AI & Gait Analytics dashboard showing the real-time AI Safety Score, insole status, and step/pacing forecast.",
        slotLabel: "AI Gait Analytics",
        recommendedPath: "/assets/projects/vigilstride/ml-analysis1.png",
        mediaCategory: "Implementation Screenshot",
      },
      {
        id: "vs-4",
        type: "image",
        src: "/assets/projects/vigilstride/flutter-sos.jpg",
        alt: "VigilStride SOS mobile screen displaying safety status levels and emergency SOS trigger",
        caption: "Flutter Emergency SOS interface displaying Safe/Warn/Danger status and one-tap or long-press alert monitoring.",
        slotLabel: "Flutter SOS UI",
        recommendedPath: ASSET_PATHS.projects.vigilstride.flutterSos,
        mediaCategory: "Application Screenshot",
      },
      {
        id: "vs-6",
        type: "image",
        src: "/assets/projects/vigilstride/insole.jpeg",
        alt: "VigilStride Insole Tap Risk Alert countdown screen with safe and send SOS actions",
        caption: "Insole gesture-triggered risk alert countdown allowing users to tap their shoe twice or confirm safety before SOS dispatch.",
        slotLabel: "Tap Risk Alert",
        recommendedPath: "/assets/projects/vigilstride/insole.jpeg",
        mediaCategory: "Application Screenshot",
      },
      {
        id: "vs-7",
        type: "image",
        src: "/assets/projects/vigilstride/danger.jpeg",
        alt: "Android push notification showing VigilStride danger alert detected and 5-second grace period",
        caption: "Real-time Android notification triggered on danger detection with a 5-second grace period to cancel by tapping the shoe.",
        slotLabel: "Danger Alert",
        recommendedPath: "/assets/projects/vigilstride/danger.jpeg",
        mediaCategory: "Application Screenshot",
      },
      {
        id: "vs-8",
        type: "image",
        src: "/assets/projects/vigilstride/livelocation.jpeg",
        alt: "VigilStride live location map with GPS telemetry connected and current coordinates",
        caption: "Live GPS location tracking screen showing connected telemetry, map view, and real-time latitude/longitude coordinates.",
        slotLabel: "Live Location",
        recommendedPath: "/assets/projects/vigilstride/livelocation.jpeg",
        mediaCategory: "Application Screenshot",
      },
      {
        id: "vs-9",
        type: "image",
        src: "/assets/projects/vigilstride/profile.jpeg",
        alt: "VigilStride user profile and safety protection summary screen",
        caption: "Profile screen displaying safety score, guardians count, safe trips summary, and active AI monitoring status.",
        slotLabel: "Profile Summary",
        recommendedPath: "/assets/projects/vigilstride/profile.jpeg",
        mediaCategory: "Application Screenshot",
      },
    ],
  },
  {
    index: "03",
    slug: "phishing-email-detector",
    title: "Phishing Email Detector",
    subtitle: "Dual-Methodology Email Security: Rule-Based & Learning-Based Detection",
    categories: ["Cybersecurity", "Machine Learning", "Email Security"],
    status: "developed",
    statusLabel: "Developed",
    summary:
      "An intelligent phishing email detection system combining distinct rule-based security heuristics and machine learning-based email classification to analyze suspicious messages.",
    technologies: ["Python", "Machine Learning", "NLP", "Rule Engine", "Email Security"],
    highlights: [
      "Separate Rule-Based detection engine",
      "Separate Learning-Based ML classifier",
      "Suspicious pattern & indicator analysis",
      "Feature extraction & prediction results",
      "Complementary heuristic + statistical inspection",
    ],
    cover: {
      src: "/assets/projects/phishing-email-detector/cover.jpg.png",
      alt: "Phishing Email Detector desktop application welcome screen supporting Gmail, text file, and manual input",
      slotLabel: "Desktop App Welcome",
      recommendedPath: "/assets/projects/phishing-email-detector/cover.jpg.png",
    },
    overview:
      "Phishing remains one of the most persistent initial access vectors. This project approaches email inspection through two deliberately separated methodologies (Rule-Based analysis and Learning-Based classification), allowing deterministic security indicators and machine learning predictions to be inspected clearly side by side.",
    problemStatement:
      "Relying solely on static blocklists misses newly crafted phishing lures, while opaque machine learning predictions alone can make it difficult for users or analysts to understand which concrete indicators raised suspicion.",
    existingLimitations: [
      "Static keyword rules struggle against rephrased or obfuscated phishing emails.",
      "Black-box ML predictions often omit interpretable security indicator breakdowns.",
      "Single-layer checks increase either missed detections or analyst review effort.",
    ],
    proposedSolution:
      "A two-track detection architecture. The Rule-Based engine checks predefined security rules, suspicious email patterns, and concrete indicators. Independently, the Learning-Based pipeline analyzes email features and produces a machine learning classification result.",
    architectureSummary:
      "Incoming email input flows into two independent analytical tracks (Rule-Based indicator inspection and Learning-Based ML classification) before presenting consolidated prediction details.",
    architectureNodes: [
      {
        id: "email-in",
        layer: "Input",
        title: "Email Content",
        detail: "Raw message body, subject line, and inspectable security indicators.",
      },
      {
        id: "rule-engine",
        layer: "Track A · Rules",
        title: "Rule-Based Engine",
        detail: "Applies predefined security rules, suspicious pattern checks, and indicator flags.",
      },
      {
        id: "ml-engine",
        layer: "Track B · ML",
        title: "Learning-Based Model",
        detail: "Performs feature analysis and outputs machine learning-based classification.",
      },
      {
        id: "verdict",
        layer: "Output",
        title: "Prediction & Indicators",
        detail: "Surfaces classification outcome alongside concrete triggered rule details.",
      },
    ],
    methodologyTracks: [
      {
        label: "Methodology 01",
        title: "Rule-Based Detection",
        summary:
          "Deterministic inspection layer designed for transparent, explainable identification of known phishing tactics.",
        points: [
          "Predefined security rules encoding common phishing heuristics.",
          "Detection of suspicious email patterns and urgency cues.",
          "Granular indicator analysis highlighting why a message is flagged.",
        ],
      },
      {
        label: "Methodology 02",
        title: "Learning-Based Detection",
        summary:
          "Data-driven classification layer designed to generalize beyond hand-authored rules through statistical feature learning.",
        points: [
          "Machine learning-based email classification workflow.",
          "Structured feature analysis extracted from email content.",
          "Clear prediction results distinguishing safe vs. phishing messages.",
        ],
      },
    ],
    implementationWorkflow: [
      "Parse submitted email text and relevant structural cues for inspection.",
      "Execute the Rule-Based track to evaluate predefined rules, patterns, and suspicious indicators.",
      "Execute the Learning-Based track to extract features and run ML classification.",
      "Present rule-based indicator findings and ML prediction results distinctly.",
    ],
    individualContribution:
      "Designed and implemented the dual-methodology detection workflow separating deterministic rule checks from machine learning classification across file, manual, and Gmail input modes.",
    challengesEncountered: [
      "Designing rule sets that catch genuine phishing cues without overwhelming users with false alerts.",
      "Keeping the Rule-Based and Learning-Based tracks clearly decoupled so each methodology can be evaluated independently.",
      "Preparing clean email features suitable for reliable machine learning classification.",
    ],
    actualOutcomes: [
      "Implemented a working dual-methodology phishing email detector separating Rule-Based and Learning-Based approaches.",
      "Delivered a desktop interface supporting Gmail account analysis, text/HTML file uploads, manual input, retraining, and saved results.",
    ],
    authenticityNote: undefined,
    media: [
      {
        id: "ped-1",
        type: "image",
        src: "/assets/projects/phishing-email-detector/cover.jpg.png",
        alt: "Phishing Email Detector application landing screen with Get Started button",
        caption: "Application entry screen supporting email inspection from Gmail, text files, or manual input.",
        slotLabel: "Welcome Screen",
        recommendedPath: "/assets/projects/phishing-email-detector/cover.jpg.png",
        mediaCategory: "Application Screenshot",
      },
      {
        id: "ped-2",
        type: "image",
        src: "/assets/projects/phishing-email-detector/interface.png",
        alt: "Phishing Email Detector input method screen showing Gmail Account, Text File, and Manual Input options",
        caption: "Input selection interface connecting Gmail Account, Text/HTML File upload, and Manual Input analysis.",
        slotLabel: "Input Selection",
        recommendedPath: "/assets/projects/phishing-email-detector/interface.png",
        mediaCategory: "Application Screenshot",
      },
      {
        id: "ped-3",
        type: "image",
        src: "/assets/projects/phishing-email-detector/load%20messages.png",
        alt: "File input analysis screen classifying a loaded message as Safe Email (Ham)",
        caption: "File input tab loading email content and outputting a Safe Email (Ham) prediction.",
        slotLabel: "File Input Analysis",
        recommendedPath: "/assets/projects/phishing-email-detector/load messages.png",
        mediaCategory: "Implementation Screenshot",
      },
      {
        id: "ped-4",
        type: "image",
        src: "/assets/projects/phishing-email-detector/email%20detection.png",
        alt: "Manual input detection screen classifying a suspicious message as Phishing Email (Spam)",
        caption: "Manual input analyzer classifying suspicious text as Phishing Email (Spam) with Predict, Retrain Model, and Save Results actions.",
        slotLabel: "Phishing Detection",
        recommendedPath: "/assets/projects/phishing-email-detector/email detection.png",
        mediaCategory: "Implementation Screenshot",
      },
    ],
  },
  {
    index: "04",
    slug: "smart-parking-lot",
    title: "Smart Parking Lot",
    subtitle: "IoT-Driven Slot Monitoring, Occupancy Detection & Availability Interface",
    categories: ["IoT", "Smart Automation"],
    status: "developed",
    statusLabel: "Developed",
    summary:
      "An automated smart parking system integrating hardware occupancy sensing with real-time slot monitoring and a software availability interface.",
    technologies: [
      "Node.js",
      "MongoDB",
      "IoT",
      "Sensor Integration",
      "Real-Time Slot Management",
    ],
    highlights: [
      "Parking slot monitoring",
      "Real-time occupancy detection",
      "Live slot availability view",
      "Hardware prototype implementation",
      "Connected software interface",
    ],
    cover: {
      src: "/assets/projects/smart-parking/cover.jpg.png",
      alt: "SmartLot Smart Parking Management System live web homepage showing entry, exit, live slots, and admin login",
      slotLabel: "SmartLot Web Interface",
      recommendedPath: "/assets/projects/smart-parking/cover.jpg.png",
    },
    overview:
      "Built to streamline parking management through physical automation, the Smart Parking Lot system monitors individual parking spaces, detects vehicle occupancy using embedded hardware, and surfaces live slot availability through a connected software interface.",
    problemStatement:
      "Drivers frequently spend time circling parking lots with no visibility into open spaces, leading to unnecessary congestion and inefficient space utilization.",
    existingLimitations: [
      "Manual supervision does not scale reliably for tracking individual slot availability.",
      "Drivers lack real-time visibility before entering a parking zone.",
    ],
    proposedSolution:
      "Pair slot-level hardware occupancy detection with a straightforward software interface that translates sensor state changes into clear open/occupied parking availability.",
    architectureSummary:
      "Physical occupancy signals and parking entry events sync through a Node.js backend and MongoDB database to keep slot availability and ticket allocation synchronized across the live web interface.",
    architectureNodes: [
      {
        id: "slot-sensors",
        layer: "Sensing Layer",
        title: "Occupancy Sensors",
        detail: "Detects vehicle presence and availability state for individual parking slots.",
      },
      {
        id: "controller",
        layer: "Backend Logic",
        title: "Node.js API & Sync",
        detail: "Processes vehicle entry/exit requests, ticket generation, and slot allocation.",
      },
      {
        id: "sync",
        layer: "Data Layer",
        title: "MongoDB Database",
        detail: "Stores parking slot records, active allocations, and parking history centrally.",
      },
      {
        id: "ui",
        layer: "Interface",
        title: "SmartLot Web UI",
        detail: "Displays real-time open and occupied slot availability with admin controls.",
      },
    ],
    implementationWorkflow: [
      "Assemble the parking lot monitoring setup with dedicated slot tracking.",
      "Configure the Node.js backend and MongoDB schema for slot occupancy and ticket state.",
      "Connect entry/exit and live slot status flows to the deployed SmartLot web interface.",
      "Verify live updates as vehicles enter, receive allocated slots, and exit.",
    ],
    individualContribution:
      "Contributed to full-stack development, slot allocation workflows, debugging, testing, and deployment of the SmartLot web management system.",
    challengesEncountered: [
      "Ensuring clean, flicker-free occupancy detection at individual parking slots.",
      "Keeping physical hardware states synchronized with the software availability display.",
    ],
    actualOutcomes: [
      "Built and deployed SmartLot, a full-stack real-time parking management system with Node.js, MongoDB, and centralized slot monitoring.",
      "Moved beyond localhost prototyping to a live web-accessible application.",
    ],
    authenticityNote: undefined,
    media: [
      {
        id: "spl-1",
        type: "image",
        src: "/assets/projects/smart-parking/cover.jpg.png",
        alt: "SmartLot Smart Parking Management System homepage deployed on Vercel",
        caption: "Deployed SmartLot web interface featuring Enter Parking, Exit Parking, Live Slots, History, and Admin Login.",
        slotLabel: "SmartLot Homepage",
        recommendedPath: "/assets/projects/smart-parking/cover.jpg.png",
        mediaCategory: "Application Screenshot",
      },
      {
        id: "spl-2",
        type: "image",
        src: "/assets/projects/smart-parking/parking.png",
        alt: "SmartLot Parking Entry screen with vehicle number field and Generate Ticket button",
        caption: "Vehicle entry interface for entering a registration number and generating a parking ticket.",
        slotLabel: "Parking Entry",
        recommendedPath: "/assets/projects/smart-parking/parking.png",
        mediaCategory: "Application Screenshot",
      },
      {
        id: "spl-3",
        type: "image",
        src: "/assets/projects/smart-parking/processing.png",
        alt: "SmartLot Processing Entry screen allocating a smart parking slot",
        caption: "Automated processing state allocating an available smart parking slot after vehicle entry.",
        slotLabel: "Slot Allocation",
        recommendedPath: "/assets/projects/smart-parking/processing.png",
        mediaCategory: "Implementation Screenshot",
      },
      {
        id: "spl-4",
        type: "image",
        src: "/assets/projects/smart-parking/slots.png",
        alt: "SmartLot Live Slots dashboard showing 24 total slots, 13 available, and 11 occupied",
        caption: "Real-time parking lot layout tracking 24 slots (13 available, 11 occupied) with live status indicators.",
        slotLabel: "Live Slots",
        recommendedPath: "/assets/projects/smart-parking/slots.png",
        mediaCategory: "Application Screenshot",
      },
    ],
  },
];
