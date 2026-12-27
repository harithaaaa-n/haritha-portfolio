import type { Metadata } from "next";
import { Manrope, Inter, DM_Serif_Display, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-dm-serif-display",
  display: "swap",
  weight: ["400"],
  style: ["normal", "italic"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Haritha N. | Cybersecurity & Artificial Intelligence Portfolio",
    template: "%s | Haritha N.",
  },
  description:
    "Engineering portfolio of Haritha N., B.E. Computer Science and Engineering undergraduate specializing in Cybersecurity with Honours in Artificial Intelligence and Data Science.",
  keywords: [
    "Haritha N",
    "Cybersecurity Undergraduate",
    "AI/ML Project Developer",
    "AI Security",
    "Artificial Intelligence",
    "Computer Science Engineering",
    "Adhiyamaan College of Engineering",
    "IoT Systems",
  ],
  authors: [{ name: "Haritha N." }],
  openGraph: {
    title: "Haritha N. | Building Intelligent Systems. Exploring Secure Technology.",
    description:
      "Cybersecurity Undergraduate | AI/ML Project Developer | AI Security Enthusiast. Projects, case studies, achievements, and verified certifications.",
    type: "website",
    locale: "en_IN",
    siteName: "Haritha N. Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haritha N. | Cybersecurity & AI/ML Portfolio",
    description:
      "Building Intelligent Systems. Exploring Secure Technology. Explore four engineering case studies, achievements, and certifications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${dmSerifDisplay.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-ink)] font-sans">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
