# Motion Sequence Showcase

A portfolio-grade UI animation project focused on sequencing, smooth transitions, and readable interaction flow.
It demonstrates how to structure complex motion in a clean, maintainable Nuxt codebase.

**Note:** All images are sourced from Unsplash (free, royalty-free) and all text content is original demonstration material. This project is safe to use and share without copyright concerns.

## Live Demo & Preview

- Live demo: https://sparkling-khapse-85a62e.netlify.app/
- Preview: _Add a GIF or short video here_

## Key Features

- **Animation sequencing** across multiple scenes and components
- **Smooth transitions** with consistent timing and easing
- **Responsive UI** that adapts motion to layout changes
- **Usability polish** through clear hierarchy and readable overlays
- **Performance-friendly motion** using transform/opacity-first animations

## Tech Stack

- **Framework:** Nuxt 3 (Vue 3)
- **Animation:** GSAP + CSS transitions
- **Styling:** Modern CSS
- **Tooling:** Vite (Nuxt build), TypeScript

## Project Structure

- app/components: animation components and scene modules
- app/pages: route-level demos and entry points
- app/plugins: client-side animation setup (GSAP)
- config: animation configuration and timing presets
- public: static assets and preview media

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm / pnpm / yarn / bun

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Design & Animation Decisions

- **Sequenced scenes:** Each scene defines entry, hold, and exit states for predictable pacing.
- **Consistent timing:** Shared easing and duration values keep the motion language cohesive.
- **Readability first:** Text overlays and spacing ensure content stays legible over imagery.
- **Performance:** Transform/opacity animations minimize layout thrash and keep frame rate stable.

## Known Limitations

- High-motion scenes can be heavy on low-end devices without reduced-motion settings.
- Preview media is not embedded by default; add GIFs/videos for a fuller walkthrough.

## Future Improvements

- Add a reduced-motion toggle and accessibility pass for motion sensitivity
- Expand scroll-driven storytelling sequences
- Add more scene variants and reusable motion primitives

---

## Maintenance

Last maintenance update: <!--LAST_UPDATED-->2026-06-21<!--/LAST_UPDATED-->
<!-- changelog:2026-06-16 -->
<!-- Maintenance pass: 2026-06-16 -->
<!-- changelog:2026-06-25 -->
<!-- Maintenance pass: 2026-06-25 -->
