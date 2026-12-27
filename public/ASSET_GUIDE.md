# Portfolio Asset Upload Guide

Place your real photographs, screenshots, architecture diagrams, certificates, resume PDF, and demonstration videos inside `public/assets/`.

When a file is uploaded, update its matching `src` field in `src/data/portfolio.ts` (paths are also centralized in `src/data/assets.ts`). Leaving `src` unset cleanly renders a refined placeholder frame—no broken images or fabricated media.

## Folder Structure

```text
public/
  assets/
    profile/                    # Professional homepage portrait (4:5 recommended)
    resume/                     # Final PDF resume (Haritha_N_Resume.pdf)
    projects/
      ethical-attendance/       # 1:1 cover, app screenshots, hardware & diagram images
      vigilstride/              # 1:1 cover, wearable ESP32-C3/FSR/MPU6050 photos, UI & diagrams
      phishing-email-detector/  # 1:1 cover, Rule-Based & ML screenshots, architecture diagram
      smart-parking/            # 1:1 cover, hardware prototype photos, UI & circuit setup
      cyberguard-ai/            # 1:1 cover, multi-agent diagrams, Android WIP screenshots
    certificates/
      nptel/                    # 5 individual NPTEL certificate PDFs or images
      technical/                # Cisco Introduction to Cybersecurity & HackEdge certificates
      other/                    # Any additional verified technical certificates
    achievements/               # AI Ignition 2026, CODHER'26 & Academic Excellence photos/certs
    events/                     # Workshop, hackathon, competition & seminar photos/certs
    gallery/                    # OPEN GALLERY — Drop ANY number of photos/videos of your choice!
    videos/
      ethical-attendance/       # Demo videos (.mp4 / .webm) — original aspect ratio preserved
      vigilstride/              # Prototype demo videos (.mp4 / .webm)
      phishing-email-detector/  # Walkthrough videos (.mp4 / .webm)
      smart-parking/            # Live hardware demo videos (.mp4 / .webm)
      cyberguard-ai/            # WIP prototype videos (.mp4 / .webm)
```

## Automatic Multi-Photo & Video Support (No Fixed Slots!)
You are **not restricted to specific filenames or a fixed number of photos**. The portfolio automatically scans:
- `public/assets/gallery/` → populates the **Moments & Highlights** open gallery on the homepage with every image/video you add (any filename, any count).
- `public/assets/projects/<project-folder>/` → automatically adds every image into that project's **Project Media & Demonstrations** strip.
- `public/assets/videos/<project-folder>/` → automatically adds every video (`.mp4`, `.webm`, `.mov`) with a play icon and aspect-ratio-preserving player.

Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`, `.mp4`, `.webm`, `.mov`.
If you want custom captions or explicit ordering, you can also list them in `src/data/portfolio.ts`.

## Notes
- **Profile Photo:** Recommended `4:5` portrait ratio (e.g., `haritha-portrait.jpg`). Rendered with `object-cover object-top`.
- **Project Covers & Gallery Thumbnails:** Use square `1:1` crops for covers where possible; inside the lightbox viewer, original image aspect ratios are preserved.
- **Videos:** Use `.mp4` (H.264) or `.webm`. The embedded player uses `object-contain` so original aspect ratio is never stretched or cropped.
- **Certificates:** Both images (`.jpg`, `.png`, `.webp`) and PDFs (`.pdf`) are supported. For PDFs, keep `fileType: "pdf"` in `src/data/portfolio.ts`.
- **Resume:** Replace `public/assets/resume/Haritha_N_Resume.pdf` (currently holds a clean draft PDF generated from verified portfolio details).
