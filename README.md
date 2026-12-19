# MAXWISS

A minimalist interactive landing page template built around Swiss typography, a strict grid, black type on white, responsive layout, and restrained motion.

MAXWISS is designed for studios, independent professionals, product teams, and portfolio sites that need clarity before decoration. The interface is led by typography, structure, whitespace, and precise interaction. Every section is planned as part of one visual system rather than a collection of unrelated blocks.

## Status

This repository currently contains the design foundation and development plan for MAXWISS. Implementation will be added in controlled stages after the design system, content structure, interaction model, and code standards are locked.

This README describes the development version. It will be rewritten to document the completed implementation when the full product is finished.

## Design direction

MAXWISS follows the principles of Swiss typography and the International Typographic Style.

1. White is the primary background.
2. Black is the primary text color.
3. Gray is reserved for supporting text and hairline rules.
4. Typography creates hierarchy through scale, weight, position, and space.
5. Layout follows a clear column grid.
6. Text is aligned left with a natural right edge.
7. Composition may be asymmetrical when the grid supports it.
8. Whitespace is treated as an active design element.
9. Rules and spacing replace decorative cards and shadows.
10. Motion supports reading order and state changes.

The design intentionally avoids gradients, glass effects, glow, particles, floating cards, decorative shadows, pill buttons, and generic promotional decoration.

## Planned experience

The template is planned around editorial structure and useful interaction.

1. A plain white header with a text wordmark, compact navigation, and a rectangular primary action.
2. A typography led hero with metadata, a large headline, a short introduction, and clear actions.
3. An editorial index for work or services with numbered rows and precise hover states.
4. A services section built from rows and accordions instead of cards.
5. A process section using numbers, rules, and measured reveal motion.
6. A pricing section presented as an editorial table.
7. A testimonial section led by a large quotation.
8. An accessible FAQ with clear expanded and collapsed states.
9. A strong footer with a large wordmark and structured contact information.

## Interaction model

Motion in MAXWISS must feel deliberate and architectural.

Planned interactions include:

1. Headline lines revealed through vertical masks.
2. Hairline rules that grow from left to right.
3. Index rows that shift slightly on hover.
4. Images revealed through grid aligned wipes.
5. Accordions with calm height and opacity transitions.
6. Tabs marked by a moving underline.
7. A thin scroll progress rule.
8. Clear focus states for keyboard users.
9. A complete reduced motion path.

The template will not use magnetic buttons, three dimensional tilt, cursor glow, particle fields, bouncing easing, decorative marquees, or forced smooth scrolling.

## Technology

The planned stack is intentionally focused.

1. React for component structure.
2. TypeScript for type safety and template configuration.
3. Vite for development and static production builds.
4. Tailwind CSS for design tokens, grid utilities, and layout.
5. CSS for hover, focus, rules, and simple transitions.
6. Motion for state based component animation.
7. Lucide only for functional icons where an icon improves clarity.

GSAP will only be added if a specific scroll sequence needs timeline control that CSS and Motion cannot provide cleanly. Lenis is not part of the default direction because native scrolling is more predictable for this design.

## Typography

The planned type system uses two related families.

1. Inter Tight for large headlines.
2. Inter for body text, navigation, labels, tables, and interface copy.

Only three weights are planned: regular, medium, and semibold. Hierarchy comes from scale and position rather than excessive weight changes.

Fonts will be hosted locally with only the required subsets and weights. This keeps rendering consistent and avoids unnecessary third party requests.

## Responsive system

MAXWISS is planned for continuous screen sizes rather than a small set of fixed devices.

1. Four columns on phones.
2. Eight columns on tablets.
3. Twelve columns on desktop screens.
4. Fluid type through CSS clamp.
5. Fluid margins and gutters through design tokens.
6. A maximum content width for ultrawide screens.
7. Touch targets of at least 44 pixels.
8. Safe area support for modern phones.
9. Responsive images with AVIF or WebP, srcset, sizes, width, and height.
10. Vector icons and rules for sharp rendering on high density displays.

Planned viewport checks cover 320, 390, 768, 1024, 1440, 1920, and 2560 pixels.

## Accessibility

Accessibility is part of the design system.

1. Black text on white provides strong contrast.
2. Focus states remain visible and precise.
3. Interactive elements work with a keyboard.
4. Accordions expose correct expanded states.
5. Tabs follow standard keyboard behavior.
6. Motion respects reduced motion preferences.
7. Information is never available through hover alone.
8. Heading order follows document structure.
9. Links and buttons use clear accessible names.
10. Small text avoids low contrast gray.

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

## Planned project structure

```text
maxwiss
  public
  src
    components
    config
    hooks
    sections
    styles
  tests
  LICENSE
  README.md
```

The configuration layer will hold brand content, navigation, hero copy, services, pricing, testimonials, questions, and footer information. A new project should be able to rebrand MAXWISS by changing configuration and design tokens before touching section components.

## Customization goals

The finished template should make these changes simple:

1. Replace the wordmark and brand name.
2. Change navigation labels and destinations.
3. Edit hero copy and actions.
4. Add or remove index rows.
5. Edit services and process steps.
6. Change pricing content.
7. Replace testimonials and questions.
8. Adjust grid margins and gutters.
9. Adjust type scale and font family.
10. Disable nonessential motion.
11. Replace images without breaking layout.
12. Deploy as a static site.

## Deployment goals

MAXWISS will be built as a static site. Planned deployment targets include GitHub Pages, Vercel, Netlify, and Cloudflare Pages.

Deployment instructions will be added when the implementation and build configuration are present in the repository.

## Roadmap

1. Finalize design tokens.
2. Build the grid and typography foundation.
3. Build header and hero.
4. Build editorial index interactions.
5. Build services, process, pricing, testimonials, FAQ, and footer.
6. Add responsive and accessibility tests.
7. Add screenshots and customization documentation.
8. Publish a live demo.
9. Prepare the first tagged release.

## License

MAXWISS is released under the MIT License. See [LICENSE](LICENSE) for the full text.
