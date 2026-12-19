/**
 * Grid overlay component.
 *
 * The overlay reveals the responsive column system when the visitor activates
 * the header grid toggle. It is an inspection aid, not page decoration.
 */
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { architecturalEase } from '../lib/animation'

/**
 * Grid overlay properties.
 *
 * Visibility is controlled by the application header.
 */
type GridOverlayProps = {
  visible: boolean
}

/**
 * Column counts used by the responsive grid.
 *
 * CSS controls which group is displayed at each viewport width.
 */
const columnGroups = [
  { label: 'phone', count: 4, className: 'grid md:hidden' },
  { label: 'tablet', count: 8, className: 'hidden md:grid lg:hidden' },
  { label: 'desktop', count: 12, className: 'hidden lg:grid' },
] as const

/**
 * Render the optional grid overlay.
 *
 * The overlay is hidden from assistive technology because it contains no
 * information beyond the visual layout.
 */
export function GridOverlay({ visible }: GridOverlayProps) {
  // Reduced motion visitors receive an immediate fade.
  const shouldReduceMotion = useReducedMotion()

  // AnimatePresence allows the overlay to leave without layout movement.
  return (
    <AnimatePresence initial={false}>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.28,
            ease: architecturalEase,
          }}
          className="grid-overlay fixed inset-0 z-40"
        >
          {/* The shell aligns overlay columns with page content. */}
          <div className="shell h-full">
            {columnGroups.map((group) => (
              <div
                key={group.label}
                className={`${group.className} h-full gap-[var(--grid-gap)]`}
                style={{ gridTemplateColumns: `repeat(${group.count}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: group.count }, (_, index) => (
                  <div key={index} className="grid-overlay-column relative">
                    {/* Column numbers sit below the header for inspection. */}
                    <span className="absolute top-[calc(var(--header-height)+0.75rem)] left-2 text-[0.625rem] font-semibold tracking-widest text-graphite">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
