/**
 * Hero section.
 *
 * The hero is led by metadata, large type, and a facts table. It contains no
 * decorative imagery because the typography is the visual system.
 */
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { ArrowLink } from '../components/ArrowLink'
import { siteConfig } from '../config/site'
import { architecturalEase, createStaggerContainer, fadeRise } from '../lib/animation'

/**
 * Render the opening section.
 *
 * Headline lines reveal through masks while supporting content follows in a
 * measured stagger.
 */
export function Hero() {
  // Reduced motion visitors receive the completed hero immediately.
  const shouldReduceMotion = useReducedMotion()

  // The hero reserves space for the fixed header through top padding.
  return (
    <section id="top" className="overflow-hidden pt-[calc(var(--header-height)+env(safe-area-inset-top)+2rem)]">
      {/* The shell aligns hero content with the global page grid. */}
      <div className="shell">
        {/* Metadata introduces the template before the headline. */}
        <motion.div
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          variants={createStaggerContainer(0.07)}
          className="page-grid border-t-[3px] border-ink pt-5"
        >
          {/* The eyebrow states the design discipline in direct language. */}
          <motion.p variants={fadeRise} className="eyebrow col-span-4 md:col-span-3 lg:col-span-4">
            {siteConfig.hero.eyebrow}
          </motion.p>

          {/* Location metadata anchors the template in a real place. */}
          <motion.p variants={fadeRise} className="col-span-2 mt-3 text-sm text-graphite md:col-span-3 md:mt-0 lg:col-span-4">
            {siteConfig.brand.location}
          </motion.p>

          {/* The year closes the metadata row on the right side of the grid. */}
          <motion.p variants={fadeRise} className="col-span-2 mt-3 text-right text-sm text-graphite md:col-span-2 md:mt-0 lg:col-span-4">
            {siteConfig.brand.year}
          </motion.p>
        </motion.div>

        {/* The main hero grid creates asymmetry between title and introduction. */}
        <div className="page-grid pt-14 pb-16 sm:pt-20 lg:pt-24 lg:pb-24">
          {/* The headline occupies the dominant columns. */}
          <h1 className="display-type col-span-4 text-[clamp(4rem,15vw,11.5rem)] md:col-span-8 lg:col-span-9">
            {siteConfig.hero.titleLines.map((line, index) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                {/* Each line moves upward inside its own mask. */}
                <motion.span
                  className="block"
                  initial={shouldReduceMotion ? { y: 0 } : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.9,
                    delay: shouldReduceMotion ? 0 : 0.12 + index * 0.12,
                    ease: architecturalEase,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* The introduction sits lower than the headline on desktop. */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.72,
              delay: shouldReduceMotion ? 0 : 0.42,
              ease: architecturalEase,
            }}
            className="col-span-4 mt-10 md:col-span-5 lg:col-span-3 lg:mt-24"
          >
            {/* The introduction explains the product without promotional excess. */}
            <p className="lead text-graphite">{siteConfig.hero.introduction}</p>

            {/* Actions use one black block and one underlined text link. */}
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={siteConfig.hero.primaryAction.href}
                className="flex min-h-12 items-center bg-ink px-6 font-medium text-paper transition-colors hover:bg-graphite"
              >
                {siteConfig.hero.primaryAction.label}
              </a>
              <ArrowLink href={siteConfig.hero.secondaryAction.href}>
                {siteConfig.hero.secondaryAction.label}
              </ArrowLink>
            </div>
          </motion.div>
        </div>

        {/* Facts are presented as a table of values and labels. */}
        <motion.dl
          initial={shouldReduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          variants={createStaggerContainer(0.07, shouldReduceMotion ? 0 : 0.55)}
          className="page-grid border-y border-line"
        >
          {siteConfig.hero.facts.map((fact) => (
            <motion.div
              key={fact.label}
              variants={fadeRise}
              className="col-span-2 flex flex-col border-line py-6 odd:border-r md:col-span-2 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0 lg:col-span-3"
            >
              {/* The value carries the visual weight in each fact cell. */}
              <dt className="order-2 mt-2 block text-sm text-graphite">{fact.label}</dt>
              <dd className="order-1 font-display text-4xl font-semibold tracking-tight">{fact.value}</dd>
            </motion.div>
          ))}
        </motion.dl>

        {/* The scroll cue is a quiet directional link, not a decorative badge. */}
        <div className="flex justify-between py-6 text-sm text-graphite">
          <span>{siteConfig.brand.descriptor}</span>
          <a href="#index" className="group flex min-h-11 items-center gap-2 font-medium text-ink">
            {siteConfig.hero.scrollLabel}
            <ArrowDown
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
              strokeWidth={1.75}
            />
          </a>
        </div>
      </div>
    </section>
  )
}
