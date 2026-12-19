/**
 * Central content configuration for MAXWISS.
 *
 * Rebranding should start in this file. Section components read these values
 * and should not need structural changes for ordinary copy updates.
 */

/**
 * Navigation item shape.
 *
 * The href value must point to a section id that exists on the page.
 */
export type NavigationItem = {
  label: string
  href: string
}

/**
 * Editorial index item shape.
 *
 * The visual field selects a typographic composition for the preview panel.
 * It does not load decorative imagery.
 */
export type IndexItem = {
  id: string
  number: string
  title: string
  category: string
  year: string
  summary: string
  outcome: string
  visual: 'columns' | 'blocks' | 'rules' | 'type'
}

/**
 * Service accordion item shape.
 *
 * Deliverables are shown as a compact list inside the expanded panel.
 */
export type ServiceItem = {
  id: string
  number: string
  title: string
  summary: string
  deliverables: string[]
}

/**
 * Process step shape.
 *
 * Steps are numbered in content so the order remains explicit after edits.
 */
export type ProcessStep = {
  number: string
  title: string
  summary: string
  output: string
}

/**
 * Pricing plan shape.
 *
 * Prices are stored as numbers so the billing toggle can animate cleanly.
 */
export type PricingPlan = {
  id: string
  name: string
  description: string
  projectPrice: number
  monthlyPrice: number
  features: string[]
  featured?: boolean
}

/**
 * Testimonial shape.
 *
 * Quotes should stay specific and attributable in a production project.
 */
export type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
}

/**
 * Frequently asked question shape.
 *
 * Answers should be short enough to scan inside an accordion row.
 */
export type FaqItem = {
  question: string
  answer: string
}

/**
 * Complete site configuration.
 *
 * Keep visible copy direct. Avoid decorative separators in interface text.
 */
export const siteConfig = {
  // Brand identity used by the header, footer, and contact actions.
  brand: {
    name: 'MAXWISS',
    descriptor: 'Interactive landing template',
    location: 'Jakarta, Indonesia',
    email: 'hello@example.com',
    year: '2026',
  },

  // Primary navigation follows the reading order of the page.
  navigation: [
    { label: 'Index', href: '#index' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ] satisfies NavigationItem[],

  // Hero copy establishes the product position before any interaction begins.
  hero: {
    eyebrow: 'Swiss typography for the web',
    titleLines: ['Clarity is', 'the design.'],
    introduction:
      'MAXWISS is a landing page system for teams that value structure, readable hierarchy, and motion with a clear purpose.',
    primaryAction: { label: 'Start a project', href: '#contact' },
    secondaryAction: { label: 'Explore the index', href: '#index' },
    facts: [
      { value: '12', label: 'Desktop columns' },
      { value: '4 to 12', label: 'Responsive columns' },
      { value: '44 px', label: 'Minimum touch target' },
      { value: 'AA', label: 'Contrast target' },
    ],
  },

  // Index items demonstrate editorial rows with a typographic preview panel.
  indexItems: [
    {
      id: 'studio',
      number: '01',
      title: 'Studio portfolio',
      category: 'Portfolio',
      year: '2026',
      summary: 'A restrained portfolio structure for selected work, capabilities, and contact.',
      outcome: 'Work becomes scannable without visual noise.',
      visual: 'columns',
    },
    {
      id: 'product',
      number: '02',
      title: 'Product launch',
      category: 'Campaign',
      year: '2026',
      summary: 'A focused launch page with product facts, pricing, proof, and one clear action.',
      outcome: 'The offer can be understood in one pass.',
      visual: 'blocks',
    },
    {
      id: 'service',
      number: '03',
      title: 'Professional service',
      category: 'Service',
      year: '2026',
      summary: 'A credible service page built from scope, process, pricing, and questions.',
      outcome: 'Trust is created through order and specificity.',
      visual: 'rules',
    },
    {
      id: 'template',
      number: '04',
      title: 'Template system',
      category: 'System',
      year: '2026',
      summary: 'A reusable foundation with tokens, sections, interactions, and tests.',
      outcome: 'New pages inherit the same visual discipline.',
      visual: 'type',
    },
  ] satisfies IndexItem[],

  // Services use accordion rows instead of decorative cards.
  services: [
    {
      id: 'strategy',
      number: '01',
      title: 'Content structure',
      summary: 'Define the message, section order, proof, and primary action before visual work begins.',
      deliverables: ['Message hierarchy', 'Section map', 'Copy structure', 'Conversion path'],
    },
    {
      id: 'design',
      number: '02',
      title: 'Interface design',
      summary: 'Build a precise visual system from grid, type scale, spacing, and restrained color.',
      deliverables: ['Grid system', 'Type scale', 'Responsive layouts', 'Interaction states'],
    },
    {
      id: 'development',
      number: '03',
      title: 'Frontend development',
      summary: 'Implement the design as typed React components with accessible interaction behavior.',
      deliverables: ['React components', 'Motion system', 'Keyboard support', 'Performance checks'],
    },
    {
      id: 'quality',
      number: '04',
      title: 'Quality assurance',
      summary: 'Verify the page across viewport widths, input methods, and motion preferences.',
      deliverables: ['Viewport matrix', 'Accessibility checks', 'Visual baselines', 'Build verification'],
    },
  ] satisfies ServiceItem[],

  // Process steps explain how a project moves from structure to release.
  process: [
    {
      number: '01',
      title: 'Define',
      summary: 'Clarify audience, offer, proof, constraints, and the one action that matters most.',
      output: 'Approved content structure',
    },
    {
      number: '02',
      title: 'Compose',
      summary: 'Place content on the grid and establish hierarchy through type and space.',
      output: 'Responsive page composition',
    },
    {
      number: '03',
      title: 'Animate',
      summary: 'Add motion only where it explains order, state, or spatial relationships.',
      output: 'Measured interaction system',
    },
    {
      number: '04',
      title: 'Verify',
      summary: 'Test layout, keyboard flow, reduced motion, performance, and production build.',
      output: 'Release ready template',
    },
  ] satisfies ProcessStep[],

  // Pricing supports a project price and a monthly care price.
  pricing: [
    {
      id: 'starter',
      name: 'Starter',
      description: 'For a focused landing page with a clear single offer.',
      projectPrice: 900,
      monthlyPrice: 90,
      features: ['One landing page', 'Config driven content', 'Responsive grid', 'Contact action'],
    },
    {
      id: 'studio',
      name: 'Studio',
      description: 'For a complete marketing page with richer interaction and proof.',
      projectPrice: 1800,
      monthlyPrice: 160,
      features: ['Complete section system', 'Editorial index', 'Pricing and FAQ', 'Accessibility tests'],
      featured: true,
    },
    {
      id: 'system',
      name: 'System',
      description: 'For teams that need a reusable template foundation.',
      projectPrice: 3200,
      monthlyPrice: 280,
      features: ['Design tokens', 'Component library', 'Documentation', 'Deployment workflow'],
    },
  ] satisfies PricingPlan[],

  // Testimonials demonstrate quotation hierarchy without decorative cards.
  testimonials: [
    {
      quote: 'The page finally says one thing clearly. Every section has a reason to exist.',
      name: 'Maya Chen',
      role: 'Founder',
      company: 'North Studio',
    },
    {
      quote: 'The grid made decisions faster. We stopped decorating and started editing.',
      name: 'Daniel Brooks',
      role: 'Product Lead',
      company: 'Fieldwork',
    },
    {
      quote: 'It feels calm on mobile and exact on desktop. The system is easy to extend.',
      name: 'Sara Lindqvist',
      role: 'Design Director',
      company: 'Atelier Nord',
    },
  ] satisfies Testimonial[],

  // Questions address customization, motion, accessibility, and deployment.
  faq: [
    {
      question: 'How do I change the content?',
      answer:
        'Edit the central configuration file. Brand details, navigation, sections, pricing, testimonials, and questions are grouped in one place.',
    },
    {
      question: 'Can I change the typeface?',
      answer:
        'Yes. Replace the local font imports and update the display and body font tokens. Keep the scale and line height rules intact.',
    },
    {
      question: 'Does the template respect reduced motion?',
      answer:
        'Yes. Motion components read the visitor preference and the stylesheet removes nonessential transitions when reduced motion is requested.',
    },
    {
      question: 'Where can I deploy it?',
      answer:
        'The production build is static. It can be deployed to GitHub Pages, Vercel, Netlify, Cloudflare Pages, or any static host.',
    },
    {
      question: 'How does the contact form work?',
      answer:
        'Set a contact endpoint in the environment file to receive form submissions. Without an endpoint, the form prepares an email in the visitor mail client.',
    },
  ] satisfies FaqItem[],
} as const

/**
 * Contact endpoint read from the build environment.
 *
 * An empty value intentionally selects the email fallback in the form.
 */
export const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT ?? ''
