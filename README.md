# Shashi Shekhar Dixit — Portfolio v4

React 18 + Vite. Brutalist-terminal look (midnight / cobalt / rose), now with a lazy-loaded Three.js hero,
bento project grid, "Now" section, Ctrl/⌘+K command palette and a local Q&A assistant.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs dist/
```

## Edit your content
Everything lives in `src/data/index.js` (projects, skills, experience, links, assistant answers, command list).
- Add a live link or repo to any project with `demo: "https://…"` / `repo: "https://…"`; buttons only appear when set.
- Replace `public/Shashi_Shekhar_Dixit_CV.pdf` when your CV changes (keep the file name).
- Change the "Now" section in `NOW`.

## What changed from v2
- New: 3D hero (lazy chunk, pauses off-screen, static for reduced-motion, no-WebGL safe), command palette, Now section, bento projects, skill filter, Download CV, SEO/OG/JSON-LD, keyboard + a11y focus states, mobile-safe layouts.
- Projects updated: Forge, Cold Storage ERP (in development), FinanceFlow, BuildMart AI, this site.
- Removed because they were not real or could not work: invented testimonials, Lighthouse score rings, platform stats (200+ problems, rating 1550+), skill percentage bars/radar, and the two browser-side Anthropic API calls (they had no API key and always fell back). The assistant and outreach drafter are now local and honest about it.
- Dates corrected to match the CV (My CTO Innovations Dec 2023–Apr 2024; Freelancer Jun 2025–present).

## v4: themes, fonts, motion
- **5 themes** (navbar swatch button, or Ctrl+K → "Theme: …"): Terminal (default), Aurora, Sunset, Mint, Paper (light). Saved in localStorage. The switch uses a circular View-Transition reveal where the browser supports it. The 3D hero recolours with the theme.
- Add or edit a theme: the variable blocks at the top of `src/styles/global.css` (RGB triplets + fonts) and the list in `src/theme.js`.
- **Self-hosted fonts** via `@fontsource` (Bebas Neue, DM Serif Display, Space Mono, Syne, Instrument Serif, JetBrains Mono, Anton, Space Grotesk): no Google Fonts requests.
- **Motion:** drifting aurora mesh, shimmering gradient headings, pointer-spotlight glass cards, rotating gradient border on the featured project, magnetic buttons, stat count-up, staggered grid reveals, scroll-driven hero parallax. All disabled for `prefers-reduced-motion`; pointer effects skipped on touch.

## v5 changes
- Experience section rebuilt: date column + glowing rail + card (no overlap; dates stack inside the card on mobile).
- Custom cursor rewritten: transform-based, instant dot + eased ring, only active on mouse devices (touch/keyboard keep the normal cursor).
- Default theme is now **Cobalt** (blue + rose) instead of lime; Sunset is now rose/orange (no yellow).

## v7 changes
- Project cards: screenshot gallery in a browser frame + fullscreen lightbox (arrows / Esc). Put images in `public/shots/` and list them in `shots` in `src/data/index.js`.
- Expandable "30-second case study" per project (problem / built / hardest part / result), written only from facts about each build.

## v8: performance
- Removed backdrop-filter blur on cards and the blurred animated aurora (now cheap radial gradients), stopped the always-on spinning conic border and shimmer text (hover only / static), tilt uses one rAF write per frame, off-screen sections use content-visibility, hero 3D pixel ratio capped at 1.5.
- Measured in a software-rendered browser: idle frame time 117 ms → 16 ms, scroll average 129 ms → 20 ms.
