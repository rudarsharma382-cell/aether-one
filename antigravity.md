# AETHER ONE — Antigravity IDE Design & Engineering Rules

## 1. Visual Direction & Inspiration

- **Aesthetic:** Industrial minimalism. Obsidian (`#0A0A0C`), brushed titanium silver (`#C8CCD0`), matte charcoal (`#141518`), hairline `1px` borders (`rgba(255,255,255,0.08)`), and a single restrained accent (Signal Red `#D93829` or muted Orchid `#DDA0DD` strictly for active hardware states / indicators).
- **Component Inspiration:** Pull structural and motion quality from **21st.dev** and **React Bits** (precision micro-interactions, magnetic/docked navigation, clean reveal physics, smooth scroll-driven transitions). Do not copy-paste default colorful demos unstyled—re-theme every component to Aether's monochrome industrial tokens.
- **Navbar:** Build a **proper customized navbar**—minimalist, razor-thin, sticky top bar with Aether wordmark, crisp section anchors (Overview, Hardware, OS, Configure), and a single understated CTA. Use subtle backdrop blur only _if_ strictly functional for legibility over scrolling canvas frames, with a crisp bottom hairline.

## 2. Strict Anti-Slop Ban List

NEVER add any of the following:

- **No random glassmorphism** (no frosted floating boxes, glowing translucent cards, or stacked `backdrop-blur` overlays thrown on top of content).
- **No random bento grids** (no uneven feature-box mosaics or generic SaaS card grids with placeholder icons).
- **No random fonts** (strictly lock to one intentional display/geometric grotesk + one monospace/dot-matrix accent font loaded properly—never mix unapproved system fallbacks, playful serifs, or default browser fonts).
- **No AI-slop gradients** (no purple/pink/cyan mesh blobs, neon outer glows, or rainbow button gradients).
- **No filler UI or generic marketing copy** (no "Revolutionary AI-powered experience", no fake testimonial cards, no unrequested floating badges).
- **No janky motion** (no cursor-driven background tilt that fights scroll frames, no layout-thrashing animations; animate strictly `transform` and `opacity`).

## 3. Media, Scroll & Interactive OS Architecture

- **Canvas Scrubbing:** Pre-rendered FFmpeg WebP frame sequences drive the scroll-linked hardware shots (`exploded` -> `360° orbit` -> `lock handoff`). Always use `requestAnimationFrame`, preload frames progressively, and match background studio grey across seams.
- **DOM-Only Interactive OS:** Once zoomed into the Aether Lock Screen, render the OS and apps in pure React/DOM (GPU-composited `transform`/`opacity`), pausing the background `<canvas>` loop while active.
- **Clean Escape Hatch:** Always provide a smooth scroll-unlock or clear Exit OS control so users never get trapped.
- **File Organization:**
  - Raw source videos live in `assets/`.
  - Extracted frame sequences live in `public/frames/<shot_name>/frame_%04d.webp`.
