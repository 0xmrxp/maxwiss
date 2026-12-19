# MAXWISS

[![CI](https://github.com/0xmrxp/maxwiss/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/0xmrxp/maxwiss/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/0xmrxp/maxwiss/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/0xmrxp/maxwiss/actions/workflows/deploy-pages.yml)
[![Release](https://img.shields.io/github/v/release/0xmrxp/maxwiss?display_name=tag&sort=semver&cacheSeconds=300)](https://github.com/0xmrxp/maxwiss/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Live demo](https://img.shields.io/badge/Live%20demo-GitHub%20Pages-black.svg)](https://0xmrxp.github.io/maxwiss/)
[![React](https://img.shields.io/badge/React-19-black.svg?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-black.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-black.svg?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-black.svg?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A minimalist interactive landing page template built around Swiss typography, a strict grid, black type on white, responsive layout, accessible interaction, and restrained motion.

![MAXWISS typographic preview](public/og-image.svg)

MAXWISS is complete and ready to customize. It is designed for studios, independent professionals, product teams, and portfolio sites that need clarity before decoration. Typography, structure, whitespace, and precise interaction carry the complete interface.

**Live demo:** https://0xmrxp.github.io/maxwiss/

## Highlights

1. Swiss editorial layout with white background and black typography.
2. Responsive grid with 4 columns on phones, 8 columns on tablets, and 12 columns on desktop screens.
3. Config driven content for brand, navigation, hero, index, services, process, pricing, testimonials, questions, and contact details.
4. Interactive editorial index with typographic preview compositions.
5. Grid overlay toggle in the header and through the G keyboard shortcut.
6. Services and FAQ accordions with accessible expanded states.
7. Pricing toggle with animated values.
8. Direction aware testimonial controls.
9. Contact form with optional HTTP endpoint and email fallback.
10. Live Jakarta clock in the footer.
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

1. Brand name, descriptor, location, email, and year.
2. Primary navigation.
3. Hero metadata, headline, introduction, actions, and facts.
4. Editorial index items and preview composition types.
5. Services and deliverables.
6. Process steps and outputs.
7. Pricing plans and billing values.
8. Testimonials.
9. Frequently asked questions.

Design tokens live in `src/styles/index.css`. Update color, font family, page margin, grid gap, and header height there before changing component classes.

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
  public
    favicon.svg
    og-image.svg
    site.webmanifest
  src
    components
    config
    hooks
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

Run the complete browser test suite:

```bash
npm run test:e2e
```

Generate or refresh visual baselines:

```bash
npm run test:e2e:update
```

## Deployment

MAXWISS builds to static files in `dist`.

For GitHub Pages, enable Pages with GitHub Actions as the source. The included deployment workflow builds with the repository name as the base path and publishes the production output.

For Vercel, Netlify, Cloudflare Pages, or another static host, use these settings:

1. Build command: `npm run build`
2. Output directory: `dist`
3. Node version: 22 or newer

For subpath hosting outside GitHub Pages, set `VITE_BASE_PATH` to the public base path before building.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for design
principles, accessibility requirements, code standards, testing commands,
commit message rules, and pull request expectations.

## License

MAXWISS is released under the MIT License. See [LICENSE](LICENSE) for the full text.
