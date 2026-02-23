# Framer Landing Page — React + TypeScript

This is the React + TypeScript version of the Framer marketing page, converted from the static HTML in the parent folder.

## Setup

```bash
npm install
```

## Develop

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is in `dist/`.

## Structure

- `src/components/` — Nav, Hero, section components (Portfolio, Design Canvas, Publish, Build Sites, Powerfully Simple, Testimonials, CTA), Footer
- `src/data/testimonials.ts` — Testimonial copy and avatar paths
- `public/assets/images/` — Images (Portfolio-Frame, Designsites, Publish, avatars) copied from the main project
- Tailwind CSS is used for styling; custom classes and theme (e.g. `framer-blue`) are in `src/index.css` and `tailwind.config.js`

## Assets

Images are served from `public/assets/images/`. Ensure the parent project’s `assets/images` (and `avatars`) are copied into `public/assets/` if you refresh assets.
