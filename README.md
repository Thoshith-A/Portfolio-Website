# Thoshith A — The Atelier of Systems

A single-page, immersive **3D cinematic portfolio** for **Thoshith A** — Founder & Head of Technology of AgroScope Global, with experience across HealthEdge, PayU and AWS.

Built to feel like a high-end product-launch film crossed with a luxury digital atelier: one continuous cinematic scroll, a procedurally-generated iridescent glass artifact that morphs through every chapter, studio lighting, and a filmic post-processing grade — all rendered in code.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
```

Other scripts:

```bash
npm run build    # typecheck + production build → dist/
npm run preview  # serve the production build locally
npm run typecheck
```

Requires Node 18+ (developed on Node 24).

---

## Your headshot

Your photo is already wired in at **`public/thoshith-a.jpg`** and shows in the hero/about when the site opens. (The name-bearing filename is deliberate — it helps the portrait rank in Google Images for name searches.)

- To replace it, just overwrite `public/thoshith-a.jpg` (square-ish crop works best) — keep the filename.
- The framing focus can be nudged via `object-position` in `src/styles/global.css` (`.profile-frame img`).
- If the file is ever missing, an elegant **"TA" monogram** is shown automatically instead.

> Note: your original drop `Headshot Image.jpg` is still in the project root. It's now redundant (a copy lives in `public/thoshith-a.jpg`) — safe to delete.

---

## ✍️ Two things to confirm before publishing

All content lives in `src/data/`. Two items are flagged as placeholders:

1. **AWS role** — `src/data/experience.ts` has a clearly-marked placeholder entry (index `03`,
   "Cloud Engineer (AWS)") with `TBD` dates and a placeholder impact line. Replace the title,
   dates, location and impact with your real AWS role so nothing is fabricated. (Delete the
   entry entirely if you'd rather list AWS as a skill only — it already appears in the
   credentials constellation as `AWS / Cloud`.)
2. **Contact** — `src/data/profile.ts`:
   - `email` is `athoshith1@gmail.com` — confirm it's exactly right.
   - `phone` is `+91 XXXXXXXXXX` — replace with your real number (the Phone button stays
     hidden until it no longer contains an `X`), or leave it hidden.

Everything else (experience, projects, certs, honors, stats, dates) is real and baked in.

---

## Editing content

| File | What it controls |
|------|------------------|
| `src/data/profile.ts` | Name, role/company, eyebrow, positioning line, email/phone/LinkedIn, headshot path |
| `src/data/experience.ts` | The experience timeline (incl. the AWS placeholder) |
| `src/data/projects.ts` | Selected work (Resonant, AgroScope) |
| `src/data/certs.ts` | Certifications + the skills constellation nodes |
| `src/data/honors.ts` | Honors & distinctions + leadership |
| `src/data/stats.ts` | The animated "By the Numbers" counters |

---

## Architecture

```
src/
  main.tsx, App.tsx          entry + page composition
  styles/                    tokens.css (palette/type/motion) + global.css
  data/                      all real content (single source of truth)
  lib/                       store (zustand), lenis smooth-scroll, reduced-motion/mobile hooks, math
  three/
    Scene.tsx                Canvas + scroll-driven camera rig + Suspense + perf scaling
    StudioEnvironment.tsx    procedural "HDRI" from <Lightformer> cards (no .hdr file)
    Artifact.tsx             the morphing glass + chrome centerpiece
    Floor.tsx                MeshReflectorMaterial studio floor
    Particles.tsx            ambient drifting dust
    PostFX.tsx               Bloom · DepthOfField · Vignette · film grain
  components/                Preloader, Cursor, MagneticButton, SplitText, Reveal,
                             Nav, Hero, Manifesto, Marquee, Stats, ExperienceTimeline,
                             Work, Constellation, Honors, Contact, Footer, ProfilePhoto
```

**Tech:** Vite · React 18 · TypeScript · three / @react-three/fiber / drei / postprocessing ·
GSAP + ScrollTrigger · Lenis · Framer Motion · Zustand · Tailwind.

**How the cinematic look is achieved**
- Studio lighting built entirely from `<Lightformer>` light cards inside `<Environment>` — no HDRI image.
- `MeshPhysicalMaterial`-based glass: transmission, iridescence, clearcoat, an inner liquid-chrome core.
- ACES filmic tone mapping + Bloom (speculars only) + DepthOfField + Vignette + grain.
- A blurred `MeshReflectorMaterial` floor grounds the artifact like a real product render.
- Scroll drives a single damped camera path; the artifact's distortion/colour morph per chapter.

---

## 🚫 Zero downloaded assets (by design)

Every visual is generated **in code** — geometry, materials, the studio "HDRI", particles, the
skills constellation, backgrounds, icons (inline SVG), and the favicon. There are **no** stock
images, no `.glb`/`.gltf` models, no `.hdr` files, and no icon-image packs.

The raster assets are your own — the headshot (`public/thoshith-a.jpg`), company logos (`public/logos/`), and gallery photos (`public/gallery/`), all provided by you.

---

## Performance · Accessibility · Responsiveness

- 60fps target on desktop; drei `PerformanceMonitor` + `AdaptiveDpr` scale quality down on weaker GPUs.
- Mobile: simplified artifact (fewer subdivisions, no inner core), lighter post-fx, capped DPR, single-column layouts.
- **`prefers-reduced-motion`**: native scroll, no camera flights/morphs, near-static artifact, instant reveals — fully experienceable.
- Semantic landmarks & headings, skip link, keyboard focus rings, aria-labels; readable `<noscript>` fallback if WebGL/JS is unavailable.
- SEO: title, meta description, OpenGraph/Twitter tags, in-code SVG favicon.

---

© 2026 Thoshith A · Designed & engineered with care.
