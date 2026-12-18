# BOOP — Dinner worth a boop

A playful landing page for **BOOP**, an invented fresh dog-food subscription brand. Built in a warm, earthy palette (oat, paper, ink, forest green, mustard, chili, peach, and sage) with flat colour blocks, thick ink borders, hard extruded shadows, and SVG/CSS illustrations whose eyes follow the cursor.

## Tech Stack

- **React** `19.0.1` & **React DOM** `19.0.1`
- **Vite** `8.3.0` with `@vitejs/plugin-react`
- **TypeScript** `7.0.2` (strict mode)
- **GSAP** `3.15.1` (with ScrollTrigger)
- **Lenis** `1.3.30` (smooth scrolling)
- **Matter.js** `0.20.0` (interactive footer physics balls, lazy-loaded)
- **Fontsource**: `@fontsource/big-shoulders-display` (`5.3.1`) & `@fontsource/funnel-sans` (`5.3.1`)
- **Oxlint** `1.93.0`

## Features

- **Notch & Floating Pill Navigation**: Scrolls from a top notch tab into a floating pill with a full-screen circle-wipe menu and animated link pills.
- **Hero**: Left-aligned layout with an oversized BOOP wordmark, cursor-drifting recipe pack and spinning bowl, wobbling sticker, and thin velocity-reactive ticker.
- **Block Ticker**: Tilted colour-block marquee that speeds up with scroll velocity and reverses with scroll direction.
- **A Day in the Bowl (`HowItWorks`)**: Sticky mascot disc whose mood, colour, and step number update via ScrollTrigger across four steps (stacked cleanly on mobile).
- **The Menu (`Recipes`)**: Stacked diner menu board with left-to-right colour wipes, cursor-following pack previews on fine pointers, and expandable ingredient rows.
- **The Nose**: Forest-green feature block with a 0 to 300M counter, animated scent lines, and a sniffing mascot that reacts on hover.
- **Stuck to the Fridge (`Reviews`)**: Five freely draggable paper notes on a peach fridge board with z-index lift, mustard tape strips, and a shuffle button.
- **Plan Builder (`Quiz`)**: Interactive dog name, size (`Pocket`, `Sofa`, `Park`, `Beast`), and recipe selector with a rolling daily price and a mascot that looks toward what you hover or pick.
- **The App (`AppSection`)**: 3D cursor-tilting phone mockup with scroll-triggered notification chips.
- **FAQ**: Five-row accordion with one question open at a time.
- **Sticky Reveal Footer**: Uncovers beneath the page with lazy-loaded Matter.js physics balls you can push around with the cursor, smooth-scroll section buttons, and a static fallback on short/mobile viewports.
- **Reduced Motion**: Respects `prefers-reduced-motion` while keeping content visible and interactive.

## Getting Started

```bash
npm install
npm run dev
```

To check types, lint, and build for production:

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/     # Bowl, Button, Eye, Face, Pack, Reveal, Symbol, Ticker, Wordmark
│   ├── lib/            # motion.ts (GSAP/Lenis), pointer.ts (shared pointer tracker)
│   ├── sections/       # Nav, Hero, BlockTicker, HowItWorks, Recipes, Nose, Reviews, Quiz, AppSection, Faq, Footer
│   ├── styles/         # global.css (design tokens and base styles)
│   ├── App.tsx
│   ├── css-vars.d.ts
│   ├── main.tsx
│   └── vite-env.d.ts
├── .oxlintrc.json
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Credits

All illustrations, icons, packs, bowls, and mascot drawings are custom inline SVG and CSS. Typography is bundled locally via Fontsource (**Big Shoulders Display** and **Funnel Sans**). No external images or font hosts are used.

Designed and built by Alyan Hassan
