import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { MediaItem } from "@/content/types";

function hashPublicFile(publicUrl: string): string | undefined {
  try {
    const decoded = decodeURIComponent(publicUrl).replace(/^\/+/, "");
    const absPath = path.join(process.cwd(), "public", decoded);
    if (!fs.existsSync(absPath)) return undefined;
    const stat = fs.statSync(absPath);
    if (!stat.isFile() || stat.size > 20 * 1024 * 1024) return undefined;
    return crypto.createHash("sha256").update(fs.readFileSync(absPath)).digest("hex");
  } catch {
    return undefined;
  }
}

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".mov"]);

const PROJECT_FOLDER_MAP: Record<string, string> = {
  "ethical-attendance-system": "ethical-attendance",
  vigilstride: "vigilstride",
  "phishing-email-detector": "phishing-email-detector",
  "smart-parking-lot": "smart-parking",
  "cyberguard-ai": "cyberguard-ai",
};

function formatFileLabel(filename: string): string {
  const base = filename.replace(/(\.(mp4|webm|mov|jpg|jpeg|png|webp|avif|gif))+$/i, "");
  return base
    .replace(/^\d+[-_\s]*/, "")
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase()) || base;
}

function readPublicAssetFiles(relativeDir: string): string[] {
  try {
    const absDir = path.join(process.cwd(), "public", relativeDir);
    if (!fs.existsSync(absDir)) return [];
    return fs
      .readdirSync(absDir)
      .filter((name) => {
        if (name.startsWith(".") || name.toLowerCase().startsWith("readme")) {
          return false;
        }
        try {
          const stat = fs.statSync(path.join(absDir, name));
          return stat.isFile() && stat.size > 0;
        } catch {
          return false;
        }
      })
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } catch {
    return [];
  }
}

/**
 * Automatically discovers ANY real images or videos dropped into
 * `public/assets/projects/<folder>/` and `public/assets/videos/<folder>/`,
 * merging them seamlessly with curated entries from `portfolio.ts`.
 * No fixed photo limit or rigid filenames required.
 */
export function resolveProjectMedia(slug: string, curatedItems: MediaItem[]): MediaItem[] {
  const folder = PROJECT_FOLDER_MAP[slug] ?? slug;
  const existingSrcs = new Set(
    curatedItems
      .map((item) => item.src)
      .filter((s): s is string => Boolean(s))
      .map((s) => decodeURIComponent(s))
  );
  const existingHashes = new Set(
    curatedItems
      .map((item) => (item.src ? hashPublicFile(item.src) : undefined))
      .filter((h): h is string => Boolean(h))
  );

  const discovered: MediaItem[] = [];

  // Scan project images folder
  const imageDir = `assets/projects/${folder}`;
  for (const file of readPublicAssetFiles(imageDir)) {
    const ext = path.extname(file).toLowerCase();
    const publicSrc = `/${imageDir}/${file}`;
    const encodedSrc = `/${imageDir}/${encodeURIComponent(file)}`;
    if (IMAGE_EXTENSIONS.has(ext) && !existingSrcs.has(publicSrc)) {
      const fileHash = hashPublicFile(publicSrc);
      if (fileHash && existingHashes.has(fileHash)) {
        continue; // Skip exact duplicate image content uploaded under another filename
      }
      const label = formatFileLabel(file);
      discovered.push({
        id: `auto-img-${folder}-${file}`,
        type: "image",
        src: encodedSrc,
        alt: `${label} photograph`,
        caption: label,
        slotLabel: label,
        recommendedPath: `public/${imageDir}/${file}`,
        mediaCategory: "Project Photograph",
      });
      existingSrcs.add(publicSrc);
      if (fileHash) existingHashes.add(fileHash);
    }
  }

  // Scan project videos folder
  const videoDir = `assets/videos/${folder}`;
  for (const file of readPublicAssetFiles(videoDir)) {
    const ext = path.extname(file).toLowerCase();
    const publicSrc = `/${videoDir}/${file}`;
    if (VIDEO_EXTENSIONS.has(ext) && !existingSrcs.has(publicSrc)) {
      const label = formatFileLabel(file);
      discovered.push({
        id: `auto-vid-${folder}-${file}`,
        type: "video",
        src: publicSrc,
        alt: `${label} video demonstration`,
        caption: label,
        slotLabel: label,
        recommendedPath: `public/${videoDir}/${file}`,
        mediaCategory: "Video Demonstration",
      });
      existingSrcs.add(publicSrc);
    }
  }

  // If real files were uploaded into the folders, show them first followed by
  // any curated entries that already have a real `src` (so placeholders vanish once real media exists)
  const curatedWithRealSrc = curatedItems.filter((item) => Boolean(item.src));
  if (discovered.length > 0 || curatedWithRealSrc.length > 0) {
    return [...curatedWithRealSrc, ...discovered];
  }

  // Otherwise show clean flexible placeholders ready to be replaced
  return curatedItems;
}

/**
 * Discovers any flexible photos/videos placed in `public/assets/gallery/`.
 * Returns clean open placeholder slots when empty so the layout always looks intentional.
 */
export function resolveFlexibleGalleryMedia(): MediaItem[] {
  const dir = "assets/gallery";
  const items: MediaItem[] = [];

  for (const file of readPublicAssetFiles(dir)) {
    const ext = path.extname(file).toLowerCase();
    const publicSrc = `/${dir}/${file}`;
    const label = formatFileLabel(file);

    if (IMAGE_EXTENSIONS.has(ext)) {
      items.push({
        id: `gallery-img-${file}`,
        type: "image",
        src: publicSrc,
        alt: label,
        caption: label,
        slotLabel: label,
        recommendedPath: `public/${dir}/${file}`,
        mediaCategory: "Project Photograph",
      });
    } else if (VIDEO_EXTENSIONS.has(ext)) {
      items.push({
        id: `gallery-vid-${file}`,
        type: "video",
        src: publicSrc,
        alt: `${label} video`,
        caption: label,
        slotLabel: label,
        recommendedPath: `public/${dir}/${file}`,
        mediaCategory: "Video Demonstration",
      });
    }
  }

  if (items.length > 0) {
    return items;
  }

  // Open-ended editable placeholders (add any number of photos of your choice)
  return Array.from({ length: 6 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: `gallery-slot-${num}`,
      type: i === 4 ? "video" : "image",
      alt: `Flexible media slot ${num}`,
      caption:
        i === 4
          ? "Optional video slot: add any demo, talk, or highlight clip."
          : "Flexible photo slot: add any photo of your choice (events, labs, hardware, campus, or personal interests).",
      slotLabel: i === 4 ? `Video Slot ${num}` : `Open Photo Slot ${num}`,
      recommendedPath: `public/assets/gallery/`,
      mediaCategory: i === 4 ? "Video Demonstration" : "Project Photograph",
    } satisfies MediaItem;
  });
}
