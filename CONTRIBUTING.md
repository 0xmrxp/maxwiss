# Contributing to MAXWISS

Thank you for considering a contribution to MAXWISS.

MAXWISS is a minimalist interactive landing page template built around Swiss
typography, a strict grid, black type on white, responsive layout, accessible
interaction, and restrained motion. Contributions should protect that clarity.
Small, focused improvements are preferred over large redesigns.

## Ways to contribute

1. Report a bug with clear reproduction steps.
2. Suggest a focused improvement that fits the Swiss editorial direction.
3. Improve accessibility, responsive behavior, documentation, or tests.
4. Fix a typo or clarify setup instructions.
5. Propose a new section only when it can stay config driven, accessible, and
   visually consistent with the existing system.

For large changes, open an issue first so the direction can be discussed before
implementation begins.

## Before you start

1. Search existing issues and pull requests to avoid duplicate work.
2. Use Node.js 20.19 or newer. Node.js 22 or newer is recommended.
3. Fork the repository and create a focused branch from `main`.

Suggested branch names:

```text
fix/mobile-menu-focus
feat/gallery-section
docs/contributing-guide
test/pricing-toggle
```

## Local setup

Clone your fork, then install dependencies:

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

## Design principles

Keep the interface calm, precise, and typography led.

1. Use white, black, and supporting gray tones.
2. Respect the responsive grid: 4 columns on phones, 8 columns on tablets,
   and 12 columns on desktop screens.
3. Prefer rules, whitespace, and type hierarchy over cards and shadows.
4. Keep text left aligned unless a component has a clear reason to differ.
5. Use restrained motion that follows the grid and layout structure.
6. Avoid gradients, glow effects, glass effects, particles, magnetic buttons,
   three dimensional tilt, decorative marquees, and forced smooth scrolling.
7. Keep visible copy direct and professional.
8. Do not use long decorative separators in interface text.

If a contribution changes the visual system, include screenshots at mobile and
desktop widths in the pull request.

## Accessibility requirements

Accessibility is part of the design system, not a final polish step.

1. Keep strong text contrast.
2. Keep focus states visible.
3. Make every interactive element usable with a keyboard.
4. Use correct expanded, selected, and pressed states where applicable.
5. Give links and buttons clear accessible names.
6. Do not hide essential information behind hover alone.
7. Keep touch targets at least 44 pixels where practical.
8. Respect reduced motion preferences in CSS and Motion components.
9. Preserve logical heading order and document landmarks.

## Code standards

Code must be understandable without guessing intent.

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

Comments must explain purpose and reasoning. They must not merely repeat
variable names or restate obvious syntax.

Code comments and commit messages must be written in English.

Keep content config driven where practical. Brand, navigation, hero, index,
services, process, pricing, testimonials, questions, and contact details belong
in `src/config/site.ts` unless a change needs a new structured config module.

## Testing

Run lint checks:

```bash
npm run lint
```

Run type checks:

```bash
npm run typecheck
```

Install the Playwright Chromium browser once:

```bash
npx playwright install chromium
```

Run the browser behavior tests across the viewport matrix:

```bash
npm run test:e2e
```

`npm run test:e2e` runs `tests/landing.spec.ts` and passes on a fresh clone.

Run the production build:

```bash
npm run build
```

Visual baselines are local review artifacts and are not committed. Use this
command only when you intentionally need to refresh local visual baselines:

```bash
npm run test:visual:update
```

Compare the hero against existing local baselines with:

```bash
npm run test:visual
```

Check responsive behavior at the widths that match your change. The project
viewport matrix includes 320, 390, 768, 1024, 1440, 1920, and 2560 pixels.
There should be no horizontal overflow and no console errors.

## Commit messages

Write commit messages in English. Use a clear type prefix when it helps:

```text
feat: add gallery section
fix: restore mobile menu focus
docs: clarify contact endpoint setup
test: cover pricing toggle keyboard flow
refactor: simplify index preview state
ci: update Pages deployment workflow
```

Keep each commit focused. Do not mix unrelated formatting, refactoring, and
feature work in one commit.

## Pull requests

Before opening a pull request:

1. Rebase or merge the latest `main` if your branch is behind.
2. Run lint, typecheck, browser tests, and production build.
3. Remove generated files that do not belong in the repository.
4. Update documentation when behavior, setup, or configuration changes.
5. Add or update tests when behavior changes.

In the pull request description, include:

1. What changed and why.
2. Screenshots or a short recording for visual changes.
3. The viewport widths you checked.
4. Accessibility notes for interactive changes.
5. Test commands you ran and their results.
6. Any known limitation or follow up work.

Pull requests should stay focused. A reviewer may ask for a large change to be
split into smaller pull requests.

## Reporting bugs

Use the bug report template and include:

1. A clear summary.
2. Steps to reproduce.
3. Expected behavior.
4. Actual behavior.
5. Browser, device, operating system, and viewport width.
6. Screenshots or recordings when the issue is visual.
7. Console errors when available.

## Suggesting features

Use the feature request template and explain:

1. The problem the feature solves.
2. Who benefits from it.
3. How it fits the Swiss typography and strict grid direction.
4. Whether it should be config driven.
5. Accessibility and responsive considerations.

## Security issues

Do not open a public issue for a security vulnerability. Contact the maintainer
privately through GitHub first and allow time for a fix before public
disclosure.

## License

By contributing to MAXWISS, you agree that your contribution will be licensed
under the MIT License. See [LICENSE](LICENSE) for the full text.
