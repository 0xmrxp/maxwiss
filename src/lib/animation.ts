/**
 * Shared animation values for MAXWISS.
 *
 * Motion should feel architectural. Values in this file keep duration,
 * distance, and easing consistent across sections.
 */
import type { Transition, Variants } from 'motion/react'

/**
 * Primary easing curve.
 *
 * The curve starts with intent and settles calmly without overshoot.
 */
export const architecturalEase: Transition['ease'] = [0.22, 1, 0.36, 1]

/**
 * Standard reveal transition.
 *
 * The duration is long enough to read as movement and short enough to avoid
 * delaying content.
 */
export const revealTransition: Transition = {
  duration: 0.72,
  ease: architecturalEase,
}

/**
 * Fade and rise variants.
 *
 * The vertical distance is intentionally small so content stays attached to
 * its grid position.
 */
export const fadeRise: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
}

/**
 * Rule growth variants.
 *
 * Rules scale from the left edge to reinforce reading direction.
 */
export const ruleGrow: Variants = {
  hidden: {
    scaleX: 0,
  },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.9,
      ease: architecturalEase,
    },
  },
}

/**
 * Create a staggered container variant.
 *
 * The delay values are parameters so dense and sparse sections can share the
 * same behavior without copying variant objects.
 */
export function createStaggerContainer(staggerChildren = 0.08, delayChildren = 0): Variants {
  // Return a container that coordinates child reveal timing.
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  }
}
