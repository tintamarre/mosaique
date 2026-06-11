# Mosaïque

A full-page, interactive color toy. The screen starts as a single random color.
**Click** any region to split it in two — horizontally or vertically, at random.
Each new region is itself clickable, splitting again, and again... building up a
recursive [Mondrian-like](https://en.wikipedia.org/wiki/Piet_Mondrian) mosaic.

Child colors are derived from their parent with large hue and lightness offsets,
so neighbouring tiles always stay visually distinct.

## Controls

- **Click** a tile — split it into two.
- **R** — generate a fresh mosaic.
- **Refresh** — start over from a single color.

## Develop

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build
```

## Deploy

Pushing to `main` builds and publishes to GitHub Pages via
`.github/workflows/deploy.yml`. Enable Pages → "GitHub Actions" in the repo
settings once. Live at `https://tintamarre.github.io/mosaique/`.

## Stack

Vue 3 · TypeScript · Vite

---

© 2026 · MIT
