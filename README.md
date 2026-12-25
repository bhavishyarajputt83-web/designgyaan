# DesignGyaan — डिज़ाइन ज्ञान

Original bilingual (Hindi + English) **design-intelligence database** with a deterministic recommender and live playground. Type a prompt like *"pet grooming landing, playful, booking CTA"* and get a complete design system: UI style, color palette with live WCAG contrast, font pairing, chart type, landing pattern, components, motion preset, UX rules, starter HTML/CSS code and a quality checklist.

All database entries, text and code in this repository were written for this project. Counts shown in the app are computed live from the data — no invented numbers.

## What's inside

| Section | Entries | Highlights |
|---|---|---|
| UI Styles | 60+ | Hindi/English description, best-for, do/don't, difficulty, performance note, copy-ready CSS |
| Color Palettes | 100 | 25 industries × 4 moods, click-to-copy hex, live WCAG contrast ratios, colorblind-axis note, export CSS variables / Tailwind / JSON |
| Font Pairings | 60 | Google Fonts + fallbacks, live Hindi + English preview, import snippet |
| Chart Types | 28 | When to use, data shape, accessibility notes, inline SVG previews |
| Landing Patterns | 20 | Structure wireframe, CTA placement, conversion notes |
| UX Guidelines | 60 | Accessibility, forms, navigation, performance, mobile, content — with severity |
| Component Patterns | 30 | Live mini previews + code snippets with focus states |
| Motion Presets | 20 | Easing curves visualized, duration guidance, reduced-motion alternative |

Plus: **Recommender** (prompt + product + mood + goal + audience → full system with reasons), **Playground** (apply tokens to landing + dashboard mockups, dark/light, device widths), search/filter/sort, favorites, recently viewed, saved systems in localStorage, shareable URL-hash state, print report.

## Run locally

```bash
npm install
npm run dev        # development
npm test           # vitest suite
npm run typecheck  # strict TypeScript
npm run build      # production build (dist/)
npm run preview    # preview the build
```

## Architecture

- `src/data.ts` — the original curated database (typed, counts computed from data)
- `src/lib.ts` — WCAG contrast, colorblind-axis heuristic, search, deterministic recommender, exporters
- `src/i18n.ts` — Hindi/English strings with parity enforced by tests
- `src/App.tsx` — hash-section SPA, aurora + glass UI, keyboard accessible, 360px-safe, reduced-motion respected
- React + Vite + strict TypeScript, `base: './'` so it works from any static path

## GitHub Pages

Push to `main`, then Settings → Pages → Source: **GitHub Actions**. The included `.github/workflows/pages.yml` builds and deploys; `ci.yml` runs typecheck + tests + build on every push/PR.

## Limitations

- Educational reference, not a substitute for user testing. Contrast uses the WCAG 2.x formula; the colorblind note is a red-green axis heuristic, not a simulation.
- Font previews load from Google Fonts (system fallbacks apply offline).
- The recommender is deterministic keyword scoring — transparent and offline, not an AI model.

## License

MIT © Bhavishya Rajput
