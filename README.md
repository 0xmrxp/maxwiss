# MAXWISS

[![CI](https://github.com/0xmrxp/maxwiss/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/0xmrxp/maxwiss/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/0xmrxp/maxwiss/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/0xmrxp/maxwiss/actions/workflows/deploy-pages.yml)
[![Release](https://img.shields.io/github/v/release/0xmrxp/maxwiss?display_name=tag&sort=semver&cacheSeconds=300)](https://github.com/0xmrxp/maxwiss/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/Live%20demo-GitHub%20Pages-black.svg)](https://0xmrxp.github.io/maxwiss/)
[![React](https://img.shields.io/badge/React-19-black.svg?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-black.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-black.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-black.svg?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A minimalist interactive landing page template built around Swiss typography, a strict grid, black type on white, responsive layout, accessible interaction, and restrained motion.

![MAXWISS typographic preview](public/og-image.png)

MAXWISS is complete and ready to customize. It is designed for studios, independent professionals, product teams, and portfolio sites that need clarity before decoration. Typography, structure, whitespace, and precise interaction carry the complete interface.

**Live demo:** https://0xmrxp.github.io/maxwiss/

**Documentation:** [docs/GUIDE.md](docs/GUIDE.md) covers setup, content configuration, styling, the contact form, metadata, testing, deployment, and troubleshooting.

## Screenshots

Desktop at 1440 pixels:

![MAXWISS desktop hero at 1440 pixels](docs/screenshots/desktop-1440.png)

Phone at 390 pixels:

![MAXWISS mobile hero at 390 pixels](docs/screenshots/mobile-390.png)

## Highlights

1. Swiss editorial layout with white background and black typography.
2. Responsive grid with 4 columns on phones, 8 columns on tablets, and 12 columns on desktop screens.
3. Config driven content for brand, navigation, header action, hero, section headings, index, services, process, pricing, testimonials, questions, contact form, and footer.
4. Interactive editorial index with typographic preview compositions.
5. Grid overlay toggle in the header and through the G keyboard shortcut.
6. Services and FAQ accordions with accessible expanded states.
7. Pricing toggle with animated values.
8. Direction aware testimonial controls.
9. Contact form with optional HTTP endpoint and email fallback.
10. Live clock in the footer with a configurable time zone and city label.
11. Reduced motion support across CSS and Motion components.
12. Playwright viewport matrix from 320 to 2560 pixels.
13. GitHub Actions workflows for continuous integration and GitHub Pages deployment.
14. English code comments and English commit messages as project standards.

## Technology

1. React 19 for component structure.
2. TypeScript for type safety and template configuration.
3. Vite 8 for development and static production builds.
4. Tailwind CSS 4 for design tokens, grid utilities, and layout.
5. Motion for state based component animation.
6. Lucide for functional icons.
7. Inter Tight Variable for display typography.
8. Inter Variable for body text and interface copy.
9. Playwright for responsive and interaction tests.
10. Oxlint for fast static checks.

## Quick start

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Customization

Start with `src/config/site.ts`. That file controls:

1. Brand name, descriptor, location, email, year, stacked wordmark lines, and footer clock time zone and label.
2. Header call to action label and target.
3. Primary navigation.
4. Hero metadata, headline, introduction, actions, scroll label, and facts.
5. Section headings for the index, services, process, pricing, testimonials, questions, and contact sections.
6. Editorial index items and preview composition types.
7. Services and deliverables.
8. Process steps, outputs, and working principle.
9. Pricing plans, billing values, toggle labels, and plan action labels.
10. Testimonials and testimonial control labels.
11. Frequently asked questions.
12. Contact form labels, placeholders, project type and budget options, and status messages.
13. Footer labels and tagline.

Design tokens live in `src/styles/index.css`. Update color, font family, page margin, grid gap, and header height there before changing component classes.

The [content configuration reference](docs/GUIDE.md#content-configuration) lists every key in `src/config/site.ts`.

### Replace fonts

Fonts are self hosted through Fontsource, so no third party font request is made.

1. Install the new font packages. Variable families use `@fontsource-variable/<family>`, and static families use `@fontsource/<family>`. The default Inter and Inter Tight packages are already installed.
2. Replace the two imports near the top of `src/styles/index.css`:

```css
@import "@fontsource-variable/inter";
@import "@fontsource-variable/inter-tight";
```

3. Update the font tokens in the `@theme` block of the same file so they name the new families:

```css
--font-body: "Inter Variable", Inter, Arial, sans-serif;
--font-display: "Inter Tight Variable", "Inter Tight", Arial, sans-serif;
```

4. Keep the tight display line height and the relaxed body line height so the hierarchy stays intact. Check the headline at 320 and 1440 pixels afterwards, because wider fonts can wrap differently.

### Adjust the grid

The grid tokens live in `:root` in `src/styles/index.css`:

1. `--page-margin` controls the fluid side margin. The default is `clamp(1.25rem, 4vw, 4rem)`.
2. `--page-max` controls the maximum content width. The default is `90rem`, which is 1440 pixels.
3. `--grid-gap` controls the fluid gutter. The default is `clamp(1rem, 2vw, 2rem)`.
4. `--header-height` controls the fixed header height. The default is `4.5rem`.

The column counts are set on `.page-grid`: 4 columns by default, 8 columns from `48rem`, and 12 columns from `64rem`. If you change these counts, update the matching `columnGroups` in `src/components/GridOverlay.tsx` and the column span classes in the sections so the overlay and the layout stay aligned.

Press the Grid button in the header or the G key to inspect the active columns while editing.

### Control motion

Motion is reduced automatically when the visitor requests reduced motion. The stylesheet disables smooth scrolling and nonessential transitions, and Motion components read the same preference through `MotionConfig reducedMotion="user"` in `src/App.tsx`.

To disable entrance motion for every visitor:

1. In `src/App.tsx`, change `<MotionConfig reducedMotion="user">` to `<MotionConfig reducedMotion="always">`. This removes transform and layout movement from Motion components.
2. In `src/lib/animation.ts`, set the `duration` values in `revealTransition` and `ruleGrow` to `0` to remove the shared reveal timing.
3. Keep the reduced motion block at the end of `src/styles/index.css`. To apply it to everyone, remove the surrounding `@media (prefers-reduced-motion: reduce)` wrapper.

Hover and focus feedback uses short CSS transitions. Remove the `transition` declarations in `src/styles/index.css` only if you want no motion at all.

## Contact form

The contact form works without a backend. When no endpoint is configured, it prepares a structured email in the visitor mail client.

To receive submissions through an HTTP service, copy `.env.example` to `.env.local` and set the endpoint:

```bash
VITE_CONTACT_ENDPOINT=https://example.com/contact
```

The form sends JSON with `name`, `email`, `projectType`, `budget`, and `message` fields.

## Design system

MAXWISS follows Swiss typography and the International Typographic Style.

1. White is the primary background.
2. Black is the primary text color.
3. Gray is reserved for supporting text and hairline rules.
4. Text is aligned left with a natural right edge.
5. Hierarchy comes from scale, weight, position, and space.
6. Rules and spacing replace decorative cards and shadows.
7. Corners stay sharp and actions stay rectangular.
8. Motion follows reading order and state changes.
9. Gradients, glass effects, glow, particles, floating cards, and pill buttons are intentionally absent.

## Interaction model

Motion is measured and architectural.

1. Headline lines reveal through vertical masks.
2. Section rules grow from left to right.
3. Index rows shift slightly on hover and focus.
4. Preview compositions change with calm vertical movement.
5. Accordions animate height and opacity.
6. The pricing toggle background moves between billing modes.
7. Prices count between project and monthly values.
8. Testimonials move in the selected direction.
9. The header progress rule follows document scroll.
10. The grid overlay reveals the active column system.

## Responsive behavior

The layout is designed for continuous screen sizes.

1. Four columns on phones.
2. Eight columns on tablets.
3. Twelve columns on desktop screens.
4. Fluid type through CSS clamp.
5. Fluid margins and gutters through design tokens.
6. A maximum content width for ultrawide screens.
7. Touch targets of at least 44 pixels.
8. Safe area aware page margins through fluid spacing.
9. Vector icons and rules for sharp rendering on high density displays.

Verified viewport widths include 320, 390, 768, 1024, 1440, 1920, and 2560 pixels.

## Accessibility

Accessibility is part of the design system.

1. Black text on white provides strong contrast.
2. Focus states remain visible and precise.
3. A skip link bypasses repeated navigation.
4. Interactive elements work with a keyboard.
5. The mobile menu closes with Escape.
6. Accordions expose correct expanded states.
7. Index rows respond to hover, focus, click, and touch.
8. Motion respects reduced motion preferences.
9. Information is never available through hover alone.
10. Heading order follows document structure.
11. Links and buttons use clear accessible names.

## Project structure

```text
maxwiss
  docs
    GUIDE.md
    screenshots
  public
    favicon.svg
    og-image.png
    og-image.svg
    site.webmanifest
  src
    components
    config
    lib
    sections
    styles
    App.tsx
    main.tsx
  tests
  .env.example
  CONTRIBUTING.md
  LICENSE
  README.md
```

## Code standards

Code in this repository must be understandable without guessing intent.

Comments are required for:

1. The purpose of every file.
2. Every component.
3. Every hook.
4. Every important function.
5. Every animation block.
6. Responsive rules that are not immediately obvious.
7. Accessibility decisions.
8. Template configuration.
9. Browser workarounds.
10. Tests that protect important behavior.

Comments must explain purpose and reasoning. They must not merely repeat variable names or restate obvious syntax.

Code comments and commit messages must be written in English.

Visible copy must remain direct and professional. Long decorative separators are not used in interface text.

## Testing

Run lint checks:

```bash
npm run lint
```

Run type checks:

```bash
npm run typecheck
```

Install the Playwright Chromium browser:

```bash
npx playwright install chromium
```

Run the browser behavior tests across the viewport matrix:

```bash
npm run test:e2e
```

`npm run test:e2e` runs `tests/landing.spec.ts`. It does not need visual baselines, so it passes on a fresh clone.

Run the hero visual baseline comparison:

```bash
npm run test:visual
```

Visual baselines are local review artifacts and are not committed. On a fresh clone, create them first, then compare against them:

```bash
npm run test:visual:update
```

See [Testing and quality checks](docs/GUIDE.md#testing-and-quality-checks) for the viewport matrix and Playwright environment variables.

## Build and performance notes

These figures were measured from the production build of this version with `npm run build`. They describe file sizes only. No Lighthouse score or runtime metric is claimed.

1. `dist/index.html`: 2.50 kB, 0.96 kB gzip.
2. Main stylesheet `index-*.css`: 30.05 kB, 6.83 kB gzip.
3. Main script `index-*.js`: 396.19 kB, 128.83 kB gzip.
4. Lazy Motion chunks loaded on demand: `layout-fetched-*.js` 36.69 kB (11.67 kB gzip), `drag-measure-*.js` 14.81 kB (5.25 kB gzip), and `measure-*.js` 2.83 kB (1.27 kB gzip).
5. Fonts are self hosted WOFF2 files for Inter and Inter Tight. The browser downloads only the unicode subsets it needs. The latin subsets are 48.36 kB for Inter and 44.87 kB for Inter Tight.
6. The output is fully static. There is no backend, database, or runtime server dependency.

## Deployment

MAXWISS builds to static files in `dist`.

For GitHub Pages, enable Pages with GitHub Actions as the source. The included deployment workflow builds with the repository name as the base path and publishes the production output.

For Vercel, Netlify, Cloudflare Pages, or another static host, use these settings:

1. Build command: `npm run build`
2. Output directory: `dist`
3. Node version: 22 or newer

For subpath hosting outside GitHub Pages, set `VITE_BASE_PATH` to the public base path before building.

Social previews use absolute URLs. When you deploy the template, update `og:url`, `og:image`, and `twitter:image` in `index.html` to your own public URL. Replace `public/og-image.png` with your own 1200 by 630 pixel image if the preview should show different artwork. The SVG file `public/og-image.svg` is the source used to render that PNG.

See [Deployment](docs/GUIDE.md#deployment) for base path values per host and custom domain notes.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for design
principles, accessibility requirements, code standards, testing commands,
commit message rules, and pull request expectations.

## License

MAXWISS is released under the MIT License. See [LICENSE](LICENSE) for the full text.
