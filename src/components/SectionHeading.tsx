/**
 * Section heading component.
 *
 * Every major section uses the same label, title, and introduction rhythm.
 * The thick rule marks the start of the content group.
 */
import { motion, useReducedMotion } from 'motion/react'
import { ruleGrow } from '../lib/animation'
import { Reveal } from './Reveal'

/**
 * Section heading properties.
 *
 * The index is visible content and should match the section order.
 */
type SectionHeadingProps = {
  index: string
  label: string
  title: string
  introduction?: string
}

/**
 * Render a section heading on the page grid.
 *
 * The label occupies the first columns and the title carries the hierarchy.
 */
export function SectionHeading({ index, label, title, introduction }: SectionHeadingProps) {
  // Reduced motion visitors see the completed rule without growth animation.
  const shouldReduceMotion = useReducedMotion()

  // The heading structure remains semantic even when animation is disabled.
  return (
    <div>
      {/* The thick rule introduces the section before the label is read. */}
      <motion.div
        aria-hidden="true"
        className="section-rule"
        initial={shouldReduceMotion ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={ruleGrow}
      />

      {/* The grid places metadata and title in separate editorial columns. */}
      <div className="page-grid pt-6">
        {/* The index and label identify the section without decoration. */}
        <Reveal className="col-span-4 md:col-span-2 lg:col-span-3">
          <p className="eyebrow">
            {index} / {label}
          </p>
        </Reveal>

        {/* The title and introduction occupy the main reading columns. */}
        <Reveal className="col-span-4 mt-8 md:col-span-6 md:mt-0 lg:col-span-7" delay={0.06}>
          <h2 className="section-title max-w-4xl">{title}</h2>
          {introduction ? <p className="lead mt-6 max-w-2xl text-graphite">{introduction}</p> : null}
        </Reveal>
      </div>
    </div>
  )
}
