# Yurii Soma — Portfolio

Two implementations of the supplied [Figma designs](https://www.figma.com/design/NkcmleAvbolQ4bVYpPYi6j/New-CV): **Quiet Index (A)** and **Soft Pixel (B)**.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:5173. Switch designs with the small A / B links in the upper corner or directly through the URL.

| Page | Quiet Index | Soft Pixel |
| --- | --- | --- |
| About | `/variant-a` | `/variant-b` |
| Work | `/variant-a/work` | `/variant-b/work` |
| Experience | `/variant-a/experience` | `/variant-b/experience` |
| Contact | `/variant-a/contact` | `/variant-b/contact` |
| Work topic | `/variant-a/work/:topic` | `/variant-b/work/:topic` |

`/`, `/about`, `/work`, `/experience`, and `/contact` are also aliases for Variant A. Each Work row opens its own topic page, with All work and Next topic navigation. Switching variants preserves the current page.

## Design and interaction

- Locally hosted Onest, Pixelify Sans, and IBM Plex Mono fonts.
- Original Figma SVG illustrations, icons, and five skyline exports in `public/assets`.
- Click the Bratislava skyline to cycle through its five illustrations.
- Light/dark appearance persists across routes, variants, and reloads. The theme button uses a 620 ms circular View Transition when supported, with a direct switch fallback.
- Short page crossfades, staggered experience rows, the original 6.4-second terminal typing loop, and the 5.6-second floating letter animation.
- The terminal displays the current time in Bratislava.
- Responsive layouts and an accessible mobile menu with Escape dismissal and keyboard focus management.
- Reduced-motion preferences disable looping and movement animations.

## Project structure

`src/pages` contains the five page types. `src/components` contains navigation and artwork. `src/data/portfolio.ts` holds the shared content and topic definitions. `src/styles.css` contains the shared design tokens, both variants, and responsive styles.

Built with TypeScript, React, Vite, React Router, and Motion. No external runtime font or image services are required.

## Production

```sh
npm run check
npm run build
npm run preview
```

The build outputs `dist/`. `scripts/static-routes.mjs` generates directory entry points for every page and topic, plus `404.html` and `.nojekyll`, so direct URLs work when the built output is hosted at the root of a GitHub Pages domain. For another host, an SPA fallback to `index.html` also works.

## GitHub Pages deployment

The live site is [dillir.github.io](https://dillir.github.io/): [Variant A](https://dillir.github.io/variant-a/) and [Variant B](https://dillir.github.io/variant-b/).

Every push to `main` runs `.github/workflows/deploy-pages.yml`. It installs the locked dependencies with Node.js 22, checks TypeScript, builds the app, and publishes only `dist/` to GitHub Pages. The workflow can also be started manually from the repository’s Actions tab. GitHub Pages uses **GitHub Actions** as its publishing source.

To publish changes, commit the source and push `main`. Generated files in `dist/` stay out of Git.
