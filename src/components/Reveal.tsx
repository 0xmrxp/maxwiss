/**
 * Scroll reveal wrapper.
 *
 * Reveal applies one measured entrance treatment to section content while
 * respecting the visitor motion preference.
 */
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { architecturalEase } from '../lib/animation'

/**
 * Reveal component properties.
 *
 * Delay is expressed in seconds to match the Motion transition API.
 */
type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

/**
 * Reveal content when it enters the viewport.
 *
 * Reduced motion visitors receive the final state immediately.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  // Motion reads the operating system preference through this hook.
  const shouldReduceMotion = useReducedMotion()

  // Reduced motion renders content without entrance movement.
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>
  }

  // Standard motion uses a short rise and fade tied to viewport entry.
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.72, delay, ease: architecturalEase }}
    >
      {children}
    </motion.div>
  )
}
