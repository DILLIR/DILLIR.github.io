# Yurii Soma — Portfolio

A responsive React and TypeScript portfolio based on the Soft Pixel Figma design.

## Run locally

Use Node.js 22.18 or newer (`nvm use` selects the project’s Node.js version).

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

The theme follows the system preference by default, including changes while the page is open. A manual light/dark choice is saved in local storage and takes priority on future visits. The YS favicon and browser theme color update with the active theme.

## Design

The site uses locally hosted Onest, Pixelify Sans, and IBM Plex Mono fonts and original Figma illustrations. Navigation and the theme switcher sit at the top. The home-page introduction includes the location. The home page uses compact top spacing and fits typical desktop and laptop screens. Mobile layouts keep readable text and natural scrolling, with a burger menu for navigation. The terminal typing loop, floating letter, page fades, and reduced-motion support are preserved.

## Build and deployment

```sh
npm run check
npm run format
npm run build
npm run preview
```

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which installs locked dependencies with Node.js 22, checks TypeScript, builds the app, and publishes `dist/` to [GitHub Pages](https://dillir.github.io/). The workflow can also be started manually in the Actions tab.

The build generates directory entry points and a `404.html` fallback so direct links work on GitHub Pages. Generated files stay out of Git.

## Code conventions

TypeScript checks types, ESLint checks code and React hooks, and Prettier handles consistent formatting. `npm run check` runs all three checks; deployment must pass them before publishing.

Page content lives in `src/data`, page components in `src/pages`, and shared interface components in `src/components`. Work summaries are separate from project details so the home page does not load every project. Secondary pages load on demand and preload when their links receive hover or keyboard focus. Animation features load separately through Motion’s `LazyMotion`.

React Router’s `Routes` and `Route` define the pages, `useParams` reads project slugs, and `NavLink` supplies active navigation styles and accessibility state. Each page sets its own document title.

Theme state stays within navigation so switching themes does not render page content again. Persistence and browser integration live in `src/lib/theme.ts`; the circular animation is isolated in `src/lib/themeTransition.ts`. The favicon uses black letters on white in light mode and white letters on black in dark mode.
