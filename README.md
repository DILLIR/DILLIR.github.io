# Yurii Soma — Portfolio

A responsive React and TypeScript portfolio based on the Soft Pixel Figma design.

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:5173.

## Pages

- `/` — About
- `/work` — Work topics
- `/work/:topic` — Individual project notes
- `/experience` — Experience and education
- `/contacts` — Email, GitHub, and LinkedIn

Old variant URLs and `/contact` redirect to the corresponding current pages. The theme follows the system preference by default, including changes while the page is open. A manual light/dark choice is saved in local storage and takes priority on future visits. The YS favicon and browser theme color update with the active theme.

## Design

The site uses locally hosted Onest, Pixelify Sans, and IBM Plex Mono fonts and original Figma illustrations. Navigation and the theme switcher sit at the top. Only the location appears in the footer. The home page uses compact top spacing and fits typical desktop and laptop screens. Mobile layouts keep readable text and natural scrolling, with a burger menu for navigation. The terminal typing loop, floating letter, page fades, and reduced-motion support are preserved.

## Build and deployment

```sh
npm run check
npm run build
npm run preview
```

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which installs locked dependencies with Node.js 22, checks TypeScript, builds the app, and publishes `dist/` to [GitHub Pages](https://dillir.github.io/). The workflow can also be started manually in the Actions tab.

The build generates directory entry points and a `404.html` fallback so direct links work on GitHub Pages. Generated files stay out of Git.
