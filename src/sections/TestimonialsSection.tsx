/**
 * Testimonials section.
 *
 * Quotations are shown one at a time with numbered controls. Direction aware
 * motion helps visitors understand forward and backward movement.
 */
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { siteConfig } from '../config/site'
import { architecturalEase } from '../lib/animation'

/**
 * Direction aware quotation variants.
 *
 * AnimatePresence passes the latest custom direction to the exiting quotation,
 * so function variants keep the exit movement aligned with the selected direction.
 */
const quoteVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 32,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -32,
  }),
}

/**
 * Reduced motion quotation variants.
 *
 * The quotation changes in place without horizontal travel.
 */
const reducedQuoteVariants: Variants = {
  enter: { opacity: 1, x: 0 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 1, x: 0 },
}

/**
 * Render the testimonials section.
 *
 * Controls wrap at both ends so the quotation sequence remains continuous.
 */
export function TestimonialsSection() {
  // The active index selects the visible testimonial.
  const [activeIndex, setActiveIndex] = useState(0)

  // Direction controls the horizontal entrance and exit movement.
  const [direction, setDirection] = useState(1)

  // Reduced motion removes quotation travel.
  const shouldReduceMotion = useReducedMotion()

  // The active testimonial is derived from configuration.
  const activeTestimonial = siteConfig.testimonials[activeIndex]

  /**
   * Move to another testimonial.
   *
   * The index wraps so previous and next controls always remain available.
   */
  const move = (step: number) => {
    // Direction is stored before the index changes for exit animation.
    setDirection(step)

    // Modulo arithmetic keeps the index inside the testimonial list.
    setActiveIndex((current) => {
      const next = current + step
      const total = siteConfig.testimonials.length
      return (next + total) % total
    })
  }

  // The section uses a soft gray field to separate proof from pricing.
  return (
    <section className="bg-soft py-20 sm:py-24 lg:py-32">
      <div className="shell">
        {/* The heading introduces proof without promotional language. */}
        <SectionHeading {...siteConfig.sections.testimonials} />

        {/* The quotation occupies the main editorial columns. */}
        <div className="page-grid mt-14 lg:mt-20">
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-9">
            {/* The live region announces quotation changes politely. */}
            <div aria-live="polite" className="min-h-[22rem] sm:min-h-[19rem]">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.figure
                  key={activeTestimonial.name}
                  custom={direction}
                  variants={shouldReduceMotion ? reducedQuoteVariants : quoteVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.48,
                    ease: architecturalEase,
                  }}
                >
                  {/* The quotation is the dominant typographic element. */}
                  <blockquote className="font-display text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.02] font-medium tracking-tight">
                    “{activeTestimonial.quote}”
                  </blockquote>

                  {/* Attribution remains smaller and factual. */}
                  <figcaption className="mt-8 text-graphite">
                    <span className="font-semibold text-ink">{activeTestimonial.name}</span>
                    <span>
                      {' '}
                      / {activeTestimonial.role}, {activeTestimonial.company}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Controls and position sit in the final desktop columns. */}
          <Reveal className="col-span-4 mt-10 md:col-span-8 lg:col-span-3 lg:mt-0" delay={0.08}>
            <div className="flex items-center justify-between border-t border-ink pt-5 lg:flex-col lg:items-end lg:gap-10">
              {/* The position indicator uses tabular numbers for stability. */}
              <p className="font-display text-2xl font-semibold [font-variant-numeric:tabular-nums]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(siteConfig.testimonials.length).padStart(2, '0')}
              </p>

              {/* Previous and next buttons share one rectangular control group. */}
              <div className="flex border border-ink">
                <button
                  type="button"
                  aria-label={siteConfig.sections.testimonials.previousLabel}
                  onClick={() => move(-1)}
                  className="grid h-12 w-12 place-items-center transition-colors hover:bg-ink hover:text-paper"
                >
                  <ArrowLeft aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  aria-label={siteConfig.sections.testimonials.nextLabel}
                  onClick={() => move(1)}
                  className="grid h-12 w-12 place-items-center border-l border-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  <ArrowRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
