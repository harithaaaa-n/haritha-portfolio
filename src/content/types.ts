export type ProjectStatus = "in-progress" | "implemented" | "developed";

export interface DocumentAsset {
  /** Web path starting with "/" once uploaded inside public/ (e.g. "/certificates/file.pdf") */
  src?: string;
  /** Optional rendered thumbnail preview image (shows PDF certificates directly on cards) */
  previewSrc?: string;
  alt: string;
  recommendedPath: string;
  fileType?: "image" | "pdf";
}

export interface MediaItem {
  id: string;
  type: "image" | "video";
  /** Leave undefined until the real asset is placed under /public */
  src?: string;
  /** Optional poster image for videos */
  poster?: string;
  alt: string;
  caption: string;
  slotLabel: string;
  recommendedPath: string;
  mediaCategory:
    | "Project Photograph"
    | "Application Screenshot"
    | "Hardware Photograph"
    | "Architecture Diagram"
    | "Implementation Screenshot"
    | "Video Demonstration";
}

export interface MethodologyTrack {
  label: string;
  title: string;
  summary: string;
  points: string[];
}

export interface ArchitectureNode {
  id: string;
  layer: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  categories: string[];
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  cover: {
    src?: string;
    alt: string;
    slotLabel: string;
    recommendedPath: string;
  };
  githubUrl?: string;
  demoVideoUrl?: string;
  overview: string;
  problemStatement: string;
  existingLimitations: string[];
  proposedSolution: string;
  architectureSummary: string;
  architectureNodes: ArchitectureNode[];
  methodologyTracks?: MethodologyTrack[];
  implementationWorkflow: string[];
  individualContribution: string;
  challengesEncountered: string[];
  actualOutcomes: string[];
  authenticityNote?: string;
  /** Unlimited photographs, screenshots, diagrams, and demo videos */
  media: MediaItem[];
}

export interface SimpleMediaItem {
  id?: string;
  type?: "image" | "video";
  src?: string;
  poster?: string;
  alt: string;
  caption?: string;
  slotLabel?: string;
  recommendedPath: string;
  mediaCategory?: MediaItem["mediaCategory"];
}

export interface AchievementItem {
  id: string;
  title: string;
  recognition: string;
  prize?: string;
  organization: string;
  date: string;
  track?: string;
  description: string;
  certificate: DocumentAsset;
  photo: {
    src?: string;
    alt: string;
    recommendedPath: string;
  };
  /** Optional array for adding multiple extra photographs or videos per achievement */
  media?: SimpleMediaItem[];
}

export interface EventMediaItem {
  id?: string;
  type: "image" | "video";
  /** Leave undefined until the real asset is placed under /public */
  src?: string;
  /** Optional poster image for videos */
  poster?: string;
  alt: string;
  caption?: string;
  slotLabel?: string;
  recommendedPath: string;
  mediaCategory?: MediaItem["mediaCategory"];
}

export interface EventItem {
  id: string;
  eventName: string;
  category:
    | "Project Expo"
    | "Ideathon"
    | "Hackathon"
    | "Technical Competition"
    | "Workshop"
    | "Seminar"
    | "Technical Conference"
    | "Other Event"
    | (string & {});
  organizer: string;
  date: string;
  location: string;
  participationDetails: string;
  teamOrProject?: string;
  outcomeType:
    | "Participation"
    | "Project Presentation"
    | "Nomination"
    | "Prize"
    | "Workshop Completion"
    | "Recognition"
    | "Winner"
    | (string & {});
  outcomeNote: string;
  photo?: {
    src?: string;
    alt: string;
    recommendedPath: string;
  };
  certificate?: DocumentAsset;
  /** Scrollable media gallery supporting unlimited images and videos */
  media?: EventMediaItem[];
}

export interface CertificationItem {
  id: string;
  group: "nptel" | "additional";
  title: string;
  issuer: string;
  gradeOrScore?: string;
  year: string;
  credentialId?: string;
  isEditablePlaceholder?: boolean;
  notes?: string;
  certificate: DocumentAsset;
}

export interface EducationMilestone {
  id: string;
  qualification: string;
  levelLabel: string;
  stream?: string;
  board?: string;
  duration?: string;
  scoreLabel?: string;
  scoreValue?: string;
  notes?: string;
}

export interface EducationEntry {
  id: string;
  group: "college" | "school";
  level: string;
  institution: string;
  degreeOrStream: string;
  department?: string;
  specialization?: string;
  honours?: string;
  board?: string;
  period?: string;
  location?: string;
  scoreOrPerformance?: string;
  highlights?: string[];
  coursework?: string[];
  milestones?: EducationMilestone[];
  isEditable?: boolean;
}

export interface ExpertiseCategory {
  index: string;
  category: string;
  summary: string;
  items: string[];
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  position: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
  contributions: string[];
  isEditablePlaceholder?: boolean;
}

export interface InterestFocusItem {
  topic: string;
  context: string;
}

export interface TechnicalExplorationContent {
  artificialIntelligence: string[];
  cybersecurity: string[];
  currentlyExploring: InterestFocusItem[];
}

export interface NavigationLink {
  label: string;
  href: string;
  sectionId: string;
}
