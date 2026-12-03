# CLAUDE.md — web

> TypeScript React SPA, built to static files and served from S3 behind CloudFront.
> Root rules in `/CLAUDE.md` apply here too.

## Philosophy

- Lean first: fast load, clear content, no extras. React is here for future features, not today's needs.
- No state library, UI framework or animation library until a real feature needs it.

## Rendering Decision

Vite + React SPA. Build-time prerendering can be added later if link previews/SEO need it.

## Stack

- Routing: `react-router` v8. Routes live in `src/entries/main/router.ts`, pages in `src/pages/<Name>/`. `/theme` showcases the theme and components; it is kept and ships in the build
- Styling: scoped CSS Modules (`<Name>.module.css` beside the component); color tokens in `src/styles/global/theme.css`
- TODO: testing (unit, component, e2e)

## Entries and Env

- Each build target is a folder in `src/entries/`: `main` (the site) and `maintenance` (one page, no router)
- `VITE_BUILD_TARGET` picks the entry (default `main`). A new target also goes in `vite.config.ts` and `package.json` scripts
- Env files are per target: copy `example.env` to `.env.<target>.local` (gitignored; never commit it)
- `VITE_` values are public: they can be copied into the browser bundle. Never put a secret in one

## Commands

- Dev: `npm run dev:main` or `npm run dev:maintenance`
- Build: `npm run build` (typechecks, then writes `dist/main/` and `dist/maintenance/`); one target: `npm run build:<target>`
- Preview: `npm run preview` (main); maintenance: `VITE_BUILD_TARGET=maintenance npm run preview`
- Typecheck: `npm run typecheck`
- Lint: `npm run lint` (autofix: `npm run lint:fix`)
- Favicons and preview image: `npm run site-images`
- Test: TODO

The app imports `src/generated/resume.json`, and `theme.css` imports `src/generated/primary.css` (`--primary`, from `site/site.yaml`). Both are gitignored. The profile photo is `site/profile.jpg`, imported as `@site/profile.jpg`. On a fresh clone, or after editing `site/resume.yaml` or `site/site.yaml`, run `npm run resume:build` from the root before dev, lint, typecheck or build. The root `web:start:*` and `web:site-images` scripts do it for you; `web:lint`, `web:build` and the commands above don't.

## Conventions

- Folder layout and component patterns: `web/PATTERNS.md`
- Import order and style rules are enforced by `eslint.config.js` (no semicolons)
- Import across folders with the `@` aliases in `tsconfig.json`
- Scope component styles with CSS Modules. No inline CSS (`style` props or attributes), except where JS is required to supply a runtime value, usually for animations: set a CSS custom property and keep the styling in the module (see `src/hooks/useScrollShrink/`). Global styles belong only in `src/styles/global/`
- Use theme color tokens, not raw color values
- No arrow functions in JSX. Declare handlers as hoisted functions and pass them by name
- Each page sets its own `<title>` as `Page name | <full name>`, with the name from `@lib/Name/fullName` (React 19 document metadata; no helmet library)
- Never hardcode resume facts in components. They come from `src/generated/resume.json`. Exception: a short, true bio and tagline

## Quality Bars

- Accessibility: WCAG 2.2 AA. New and changed UI must meet it; existing code has not been fully checked yet
- Accepted exception: the Hero's rotating tagline has no pause control, so it doesn't meet 2.2.2 (Pause, Stop, Hide). It doesn't rotate under `prefers-reduced-motion`. Don't add a button without asking
- Don't use `--primary` as text color (about 3.35:1 on the dark `--surface-1`; normal text needs 4.5:1). Exception: a button with an `--on-primary` (white) fill on a `--primary` background (about 5.3:1)
- Respect `prefers-reduced-motion`
- Browser support: roughly Chrome/Edge 123+, Firefox 128+, Safari 18+
- Link previews: the static title, meta description and Open Graph tags are in `index.html` (shared by both builds), and the app name is in `public/favicon/site.webmanifest`. Both hardcode the name, title and location, so update them when those change in `site/resume.yaml`
- Preview image: `public/og-image.png` is generated from `scripts/site-images/OgImage.tsx` (see the `site-images` skill). Never edit it by hand; regenerate it when the name, title, location, photo or colors change

## SPA on CloudFront

- Routing fallback: a Lambda@Edge function rewrites app routes to `index.html` (see `infra/CLAUDE.md`). Paths with a `.` pass through, so routes must not contain one
- TODO: cache strategy (hashed assets long-cache, `index.html` no-cache). Current behavior is in `infra/CLAUDE.md`
