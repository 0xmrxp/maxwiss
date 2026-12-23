# MAXWISS usage guide

This guide covers setup, content, styling, the contact form, metadata, testing, and deployment for the MAXWISS template. Every path, key, and command refers to the current source in this repository.

## Contents

- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Content configuration](#content-configuration)
- [Visual customization](#visual-customization)
- [Contact form](#contact-form)
- [SEO, social previews, and icons](#seo-social-previews-and-icons)
- [Testing and quality checks](#testing-and-quality-checks)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Requirements

- Node.js 20.19 or newer. Node.js 22 or newer is recommended, and the GitHub Actions workflows use Node.js 22.
- npm, which ships with Node.js. The repository commits `package-lock.json`.

## Getting started

### Create a repository from the template

The repository is marked as a GitHub template. On the repository page, select **Use this template**, then **Create a new repository**. This creates a new repository with the template files and no shared commit history.

### Clone and install

```bash
git clone https://github.com/<your-account>/<your-repository>.git
cd <your-repository>
npm install
```

### Run the development server

```bash
npm run dev
```

The dev script starts Vite with `--host 0.0.0.0`, so the page is reachable from other devices on the same network. Vite prints the local and network URLs.

### Build and preview

```bash
npm run build
npm run preview
```

`npm run build` runs `tsc -b` and then `vite build`, and writes static files to `dist`. `npm run preview` serves `dist` locally.

## Available scripts

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite --host 0.0.0.0` | Start the development server. |
| `build` | `tsc -b && vite build` | Type check and build to `dist`. |
| `preview` | `vite preview --host 0.0.0.0` | Serve the production build locally. |
| `lint` | `oxlint src tests playwright.config.ts vite.config.ts` | Run Oxlint on source, tests, and configuration. |
| `typecheck` | `tsc -b --pretty false` | Run the TypeScript project checks without emitting files. |
| `test:e2e` | `playwright test tests/landing.spec.ts` | Run behavior tests across the viewport matrix. |
| `test:visual` | `playwright test tests/visual.spec.ts` | Compare the hero against local visual baselines. |
| `test:visual:update` | `playwright test tests/visual.spec.ts --update-snapshots` | Create or refresh local visual baselines. |

## Project structure

```text
maxwiss
  .github/workflows      CI and GitHub Pages deployment workflows
  docs                   Usage guide and README screenshots
  public                 favicon.svg, og-image.png, og-image.svg, site.webmanifest
  src
    components           Accordion, ArrowLink, GridOverlay, Header, Reveal, SectionHeading
    config/site.ts       All template content
    lib/animation.ts     Shared easing, durations, and variants
    sections             Hero, index, services, process, pricing, testimonials, FAQ, contact, footer
    styles/index.css     Design tokens, grid, type scale, and global rules
    App.tsx              Page composition, skip link, and grid shortcut
    main.tsx             Browser entry point
  tests                  Playwright behavior and visual tests
  .env.example           Environment variable template
  index.html             Document shell and metadata
  vite.config.ts         Base path and plugins
```

## Content configuration

All visible copy lives in `src/config/site.ts`, exported as `siteConfig`. Rebranding a site normally requires changes only in this file and in `index.html`.

### Brand

| Key | Default | Used for |
| --- | --- | --- |
| `brand.name` | `'MAXWISS'` | Header wordmark and its accessible name, footer name and large wordmark, copyright line, and email subjects. |
| `brand.descriptor` | `'Interactive landing template'` | Line under the hero and footer brand block. |
| `brand.location` | `'Jakarta, Indonesia'` | Hero metadata row and footer contact column. |
| `brand.email` | `'hello@example.com'` | Contact section, footer, pricing plan links, and the email fallback of the form. |
| `brand.year` | `'2026'` | Hero metadata row and footer copyright line. |
| `brand.wordmarkLines` | `['MAX', 'WISS']` | Stacked wordmark in the index preview with `visual: 'type'`. Keep each line short so it fits on phones. |
| `brand.clockTimeZone` | `'Asia/Jakarta'` | Time zone of the footer clock. Must be a valid IANA time zone name. |
| `brand.clockLabel` | `'Jakarta'` | Text shown before the footer clock time. |

Valid `clockTimeZone` values are IANA names such as `'Asia/Jakarta'`, `'Asia/Singapore'`, `'Europe/Berlin'`, `'America/New_York'`, or `'UTC'`. A city name alone, such as `'Jakarta'`, is not valid. See [Invalid time zone](#invalid-time-zone).

### Header and navigation

`header.cta` sets the header action on desktop and in the mobile menu:

```ts
header: {
  cta: { label: 'Start a project', href: '#contact' },
},
```

`navigation` is a list of `{ label, href }` items shown in the desktop header, the mobile menu, and the footer. Each `href` must match a section id on the page: `#index`, `#services`, `#process`, `#pricing`, `#faq`, or `#contact`.

### Hero

| Key | Description |
| --- | --- |
| `hero.eyebrow` | Small uppercase label in the metadata row. |
| `hero.titleLines` | Headline lines. Each string becomes one line with its own reveal mask. Two lines match the default layout. |
| `hero.introduction` | Short paragraph beside the headline. |
| `hero.primaryAction` | `{ label, href }` for the black button. |
| `hero.secondaryAction` | `{ label, href }` for the underlined link. |
| `hero.scrollLabel` | Label of the link to `#index` below the facts. |
| `hero.facts` | List of `{ value, label }` cells. The layout is designed for four cells. |

### Section headings

`sections.<name>` holds the heading of each section. Every heading has `index`, `label`, and `title`, and most have `introduction`.

| Key | Extra fields |
| --- | --- |
| `sections.index` | None. |
| `sections.services` | None. |
| `sections.process` | `principleLabel`, `principle` for the sticky note beside the steps. |
| `sections.pricing` | `billing` object, described under [Pricing](#pricing). |
| `sections.testimonials` | `previousLabel`, `nextLabel` for the control buttons. |
| `sections.faq` | None. |
| `sections.contact` | None. |

The `index` field is display text such as `'01'`. Changing it does not reorder sections. Section order is defined in `src/App.tsx`.

### Editorial index

`indexItems` is a list of rows. Each item has:

| Field | Description |
| --- | --- |
| `id` | Unique string used as the React key. |
| `number` | Display number, for example `'01'`. |
| `title` | Row title and preview heading. |
| `category` | Category shown in the row and preview header. |
| `year` | Year or short note shown in the row and preview header. |
| `summary` | Preview description. |
| `outcome` | Result line at the bottom of the preview. |
| `visual` | Preview composition: `'columns'`, `'blocks'`, `'rules'`, or `'type'`. |

The preview compositions are drawn in `src/sections/IndexSection.tsx`. The words inside them (`Aa`, `Launch`, `Service`, `SYSTEM`) are part of that component, not configuration. The `'type'` composition uses `brand.wordmarkLines`.

### Services

`services` is a list of accordion items with `id`, `number`, `title`, `summary`, and `deliverables` (a list of strings). The first item opens by default.

### Process

`process` is a list of steps with `number`, `title`, `summary`, and `output`.

### Pricing

`pricing` is a list of plans:

| Field | Description |
| --- | --- |
| `id` | Unique string. |
| `name` | Plan name, also used in the action label and email subject. |
| `description` | Short description. |
| `projectPrice` | Number shown in project mode. |
| `monthlyPrice` | Number shown in monthly mode. |
| `features` | List of strings. |
| `featured` | Optional boolean. A featured plan uses a black background. |

Prices are formatted with a dollar sign and `en-US` grouping in `src/sections/PricingSection.tsx`. The layout is designed for three plans.

`sections.pricing.billing` controls the toggle and plan actions:

| Key | Default |
| --- | --- |
| `groupLabel` | `'Billing mode'` (accessible name of the toggle) |
| `project` | `'Project'` |
| `monthly` | `'Monthly care'` |
| `projectNote` | `'One time project price'` |
| `monthlyNote` | `'Per month after launch'` |
| `actionPrefix` | `'Choose'` |
| `subjectSuffix` | `'plan'` |

Each plan action opens an email to `brand.email` with the subject `<brand.name> <plan.name> <subjectSuffix>`.

### Testimonials

`testimonials` is a list of `{ quote, name, role, company }`. The controls wrap from the last item to the first and back.

### Questions

`faq` is a list of `{ question, answer }`. The first item opens by default.

### Contact

`sections.contact` holds the heading. `contact` holds the form copy:

| Key | Description |
| --- | --- |
| `emailLabel` | Label above the direct email address. |
| `responseNote` | Note under the direct email address. |
| `fields.name` | `{ label, placeholder }` |
| `fields.email` | `{ label, placeholder }` |
| `fields.projectType` | `{ label }` |
| `fields.budget` | `{ label }` |
| `fields.message` | `{ label, placeholder }` |
| `projectTypes` | List of project type options. The first option is selected by default. |
| `budgets` | List of `{ value, label }`. `value` is submitted, `label` is displayed. |
| `defaultBudget` | Preselected budget. Must match one `budgets[].value`. |
| `inquirySubject` | Text placed between the brand name and the sender name in the email subject. |
| `submitLabel`, `submittingLabel` | Submit button text in idle and submitting states. |
| `successMessage` | Shown after a successful endpoint submission. |
| `emailDraftMessage` | Shown after the email fallback prepares a draft. |
| `errorMessage` | Shown when the endpoint rejects the submission or the request fails. |

### Footer

| Key | Default |
| --- | --- |
| `footer.navigateLabel` | `'Navigate'` |
| `footer.contactLabel` | `'Contact'` |
| `footer.backToTopLabel` | `'Back to top'` |
| `footer.tagline` | `'Swiss typography. Strict grid. Restrained motion.'` |

## Visual customization

### Color tokens

Colors are defined in the `@theme` block of `src/styles/index.css`. Tailwind generates utilities such as `bg-paper`, `text-ink`, `text-graphite`, `border-line`, and `bg-soft` from these names.

| Token | Default | Purpose |
| --- | --- | --- |
| `--color-paper` | `#ffffff` | Page background and text on black surfaces. |
| `--color-ink` | `#111111` | Primary text, black surfaces, and focus outlines. |
| `--color-graphite` | `#555555` | Supporting text. |
| `--color-line` | `#dedede` | Hairline rules. |
| `--color-soft` | `#f4f4f4` | Alternate section background and hover state of index rows. |

If you change `--color-ink`, also check `.grid-overlay-column`, which uses fixed `rgb(17 17 17 / ...)` values. If you change `--color-paper`, update `theme-color` in `index.html` and `background_color` and `theme_color` in `public/site.webmanifest`.

### Layout tokens

Layout tokens are defined in `:root` in `src/styles/index.css`:

| Token | Default | Purpose |
| --- | --- | --- |
| `--page-margin` | `clamp(1.25rem, 4vw, 4rem)` | Fluid side margin. The left and right margins also respect device safe areas. |
| `--page-max` | `90rem` | Maximum content width, 1440 pixels. |
| `--grid-gap` | `clamp(1rem, 2vw, 2rem)` | Fluid column gutter. |
| `--header-height` | `4.5rem` | Height of the fixed header. |

### Grid

The `.page-grid` class defines the column system:

- 4 columns by default.
- 8 columns from `48rem` (768 pixels).
- 12 columns from `64rem` (1024 pixels).

Sections place content with column span classes such as `col-span-4 md:col-span-8 lg:col-span-7`. If you change the column counts, update the matching `columnGroups` in `src/components/GridOverlay.tsx` so the overlay shows the same columns. Press the Grid button in the header or the G key to show the overlay while editing. The shortcut is ignored while focus is inside a form field.

### Type scale

| Class | Size |
| --- | --- |
| `.eyebrow` | `0.75rem`, uppercase |
| Body text | `1rem` |
| `.lead` | `clamp(1.125rem, 1.6vw, 1.375rem)` |
| `.section-title` | `clamp(2.75rem, 6vw, 5.5rem)` |
| Hero headline | `clamp(4rem, 15vw, 11.5rem)`, set in `src/sections/Hero.tsx` |

`.display-type` and `.section-title` use the display font with tight line height and negative letter spacing.

### Fonts

Fonts are self hosted through Fontsource.

1. Install the new packages. Variable families use `@fontsource-variable/<family>`, and static families use `@fontsource/<family>`.
2. Replace the imports near the top of `src/styles/index.css`:

```css
@import "@fontsource-variable/inter";
@import "@fontsource-variable/inter-tight";
```

3. Update the font tokens in the `@theme` block so they name the new families:

```css
--font-body: "Inter Variable", Inter, Arial, sans-serif;
--font-display: "Inter Tight Variable", "Inter Tight", Arial, sans-serif;
```

Check the hero headline at 320 and 1440 pixels after changing fonts, because wider fonts can wrap differently.

### Motion

Shared easing, durations, and variants live in `src/lib/animation.ts`. Individual components define their own durations for accordions, menus, and previews.

Reduced motion is respected in two places:

- `<MotionConfig reducedMotion="user">` in `src/App.tsx` applies the visitor preference to Motion transform and layout animations.
- The `@media (prefers-reduced-motion: reduce)` block at the end of `src/styles/index.css` disables smooth scrolling and shortens CSS animations and transitions.

To remove entrance motion for every visitor:

1. In `src/App.tsx`, change `reducedMotion="user"` to `reducedMotion="always"`.
2. In `src/lib/animation.ts`, set the `duration` values in `revealTransition` and `ruleGrow` to `0`.
3. `reducedMotion="always"` also makes `useReducedMotion()` return true, so components that shorten their own durations, such as the hero headline, accordions, and the mobile menu, use their reduced motion timing.

## Contact form

The form is implemented in `src/sections/ContactSection.tsx`. It collects `name`, `email`, `projectType`, `budget`, and `message`. Name, email, and message are required by native browser validation.

### Email fallback

When `VITE_CONTACT_ENDPOINT` is empty or unset, submitting the form opens the visitor's mail client with a `mailto:` link to `brand.email`. The subject is `<brand.name> <contact.inquirySubject> <name>`, and the body lists the field values followed by the message. The page then shows `contact.emailDraftMessage`. The form cannot confirm that the visitor sent the email.

### HTTP endpoint

To send submissions to a service instead:

1. Copy `.env.example` to `.env.local`.
2. Set the endpoint:

```bash
VITE_CONTACT_ENDPOINT=https://example.com/contact
```

3. Restart the development server, or rebuild for production. Vite reads environment variables at build time.

On submit, the form sends a `POST` request with the header `Content-Type: application/json` and this body:

```json
{
  "name": "Visitor name",
  "email": "visitor@example.com",
  "projectType": "Landing page",
  "budget": "1800",
  "message": "Project details"
}
```

- A response with a 2xx status shows `contact.successMessage` and resets the form.
- Any other status, or a network error, shows `contact.errorMessage` and keeps the entered values.
- A failed endpoint request does not fall back to email.

The endpoint is called from the browser, so it must allow cross origin requests from the deployed site. `VITE_CONTACT_ENDPOINT` is included in the built JavaScript, so do not put secret keys in it. Use a form service endpoint that is designed to receive public submissions.

## SEO, social previews, and icons

Metadata lives in `index.html`:

| Element | Purpose |
| --- | --- |
| `<title>` | Browser tab title. |
| `<meta name="description">` | Search result description. |
| `og:type`, `og:title`, `og:description` | Open Graph preview text. |
| `og:url` | Canonical public URL of the deployed page. |
| `og:image`, `og:image:width`, `og:image:height` | Preview image, 1200 by 630 pixels. |
| `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image` | Preview for X and other services that read Twitter card tags. |
| `<link rel="icon">` | `public/favicon.svg`. |
| `<link rel="manifest">` | `public/site.webmanifest`. |

Social platforms require absolute image URLs. After deploying, replace `https://0xmrxp.github.io/maxwiss/` in `og:url`, `og:image`, and `twitter:image` with your public URL:

- Project site on GitHub Pages: `https://<account>.github.io/<repository>/`
- User site on GitHub Pages or a custom domain: `https://<domain>/`

To change the preview image, replace `public/og-image.png` with a 1200 by 630 pixel PNG. `public/og-image.svg` is the vector source of the default image and is not referenced by the metadata.

To change the favicon, replace `public/favicon.svg`. To change the installed app name, update `name` and `short_name` in `public/site.webmanifest`.

There is no `robots.txt`, sitemap, or canonical link in the template. Add them to `public/` or `index.html` if your site needs them.

## Testing and quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

Install the Playwright browser once:

```bash
npx playwright install chromium
```

Run the behavior tests:

```bash
npm run test:e2e
```

The behavior tests run in seven viewport projects: 320, 390, 768, 1024, 1440, 1920, and 2560 pixels. They check that all sections render without horizontal overflow, that the index, grid toggle, pricing toggle, testimonial controls, and FAQ update state, that required contact fields are marked, and that content stays visible with reduced motion. Playwright builds the site and serves it with `vite preview` on port 4173 before running.

Set `PLAYWRIGHT_BASE_URL` to test a deployed site instead of the local preview. Set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to use an existing Chromium or Chrome binary instead of the Playwright download.

Run the visual comparison:

```bash
npm run test:visual:update
npm run test:visual
```

`test:visual` compares the hero at 320, 768, and 1440 pixels against baselines in `tests/visual.spec.ts-snapshots`. Baselines are ignored by Git and depend on the local operating system and browser, so create them with `test:visual:update` before the first comparison.

The CI workflow runs lint, type checks, the production build, and `tests/landing.spec.ts`.

## Deployment

The build output in `dist` is static and can be hosted anywhere that serves static files.

### Base path

`vite.config.ts` reads `VITE_BASE_PATH` and uses `/` when it is not set.

| Hosting | `VITE_BASE_PATH` |
| --- | --- |
| GitHub Pages project site, `https://<account>.github.io/<repository>/` | `/<repository>/` |
| GitHub Pages user site, `https://<account>.github.io/` | `/` |
| Custom domain | `/` |
| Vercel, Netlify, Cloudflare Pages at the domain root | `/` |

### GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**.
3. Push to `main`, or run the **Deploy GitHub Pages** workflow from the Actions tab.

`.github/workflows/deploy-pages.yml` builds with `VITE_BASE_PATH: /${{ github.event.repository.name }}/`, which matches a project site. For a user site or a custom domain, change that value to `/`. To use a custom domain, add it under **Settings**, then **Pages**, and configure DNS with your domain provider.

### Vercel, Netlify, and Cloudflare Pages

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js version | 22 or newer |

Leave `VITE_BASE_PATH` unset for a site served from the domain root. If the contact form uses an endpoint, add `VITE_CONTACT_ENDPOINT` to the environment variables of the hosting provider.

## Troubleshooting

### Assets return 404 on a subpath

If the page loads without styles or scripts and the browser requests files from `/assets/` instead of `/<repository>/assets/`, the base path does not match the hosting path. Set `VITE_BASE_PATH=/<repository>/` and rebuild. If a project site was moved to a custom domain and still uses the repository base path, set `VITE_BASE_PATH=/`.

### Invalid time zone

If `brand.clockTimeZone` is not a valid IANA name, the browser throws `RangeError: Invalid time zone specified` when the footer renders, and the page stays blank. Use a name such as `'Asia/Jakarta'` or `'UTC'`, not a city name or abbreviation.

### Visual tests fail with missing snapshots

`npm run test:visual` fails with `A snapshot doesn't exist` when no baselines exist, which is the case on a fresh clone. Run `npm run test:visual:update` to create them, then run `npm run test:visual`. Baselines created on one operating system can differ from another because of font rendering.

### Contact form shows an error

Check that the endpoint URL is correct, that it accepts `POST` with a JSON body, and that it returns a 2xx status. Check the browser console for cross origin errors. Restart the development server after changing `.env.local`.

### Environment changes are not applied

Vite reads `.env.local` when the server starts and when the site is built. Restart `npm run dev` or run `npm run build` again after editing it.
