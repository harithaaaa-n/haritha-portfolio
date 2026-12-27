import fs from "node:fs";
import path from "node:path";
import type { EventItem } from "@/content/types";

/**
 * Checks which event media/photo/certificate files actually exist inside `public/`
 * at build/render time, returning a map of `recommendedPath -> publicUrl`.
 *
 * This guarantees:
 * - Zero broken image icons or 404 console errors for unuploaded assets.
 * - Automatic rendering the moment a real file is placed at `recommendedPath`.
 * - Zero edits required to `src/content/events.ts`.
 */
function checkPublicFile(candidate?: string): string | undefined {
  if (!candidate) return undefined;
  // Normalize either "public/assets/..." or "/images/..." to relative path inside public/
  const cleaned = candidate.replace(/^public[/\\]/, "").replace(/^[/\\]+/, "");
  if (!cleaned) return undefined;
  try {
    const absPath = path.join(process.cwd(), "public", cleaned);
    if (fs.existsSync(absPath) && fs.statSync(absPath).isFile()) {
      return `/${cleaned.replace(/\\/g, "/")}`;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function resolveEventAssetMap(events: EventItem[]): Record<string, string> {
  const map: Record<string, string> = {};

  for (const evt of events) {
    if (evt.photo?.src) {
      map[evt.photo.recommendedPath] = evt.photo.src;
    } else if (evt.photo?.recommendedPath) {
      const found = checkPublicFile(evt.photo.recommendedPath);
      if (found) map[evt.photo.recommendedPath] = found;
    }

    if (evt.certificate?.src) {
      map[evt.certificate.recommendedPath] = evt.certificate.src;
    } else if (evt.certificate?.recommendedPath) {
      const found = checkPublicFile(evt.certificate.recommendedPath);
      if (found) map[evt.certificate.recommendedPath] = found;
    }

    if (evt.media) {
      for (const item of evt.media) {
        if (item.src) {
          map[item.recommendedPath] = item.src;
        } else if (item.recommendedPath) {
          const found = checkPublicFile(item.recommendedPath);
          if (found) map[item.recommendedPath] = found;
        }
      }
    }
  }

  return map;
}
