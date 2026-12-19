/**
 * Accordion component.
 *
 * Accordion rows use buttons, regions, and hairline rules. The component is
 * shared by services and frequently asked questions.
 */
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Minus, Plus } from 'lucide-react'
import { useId, useState, type ReactNode } from 'react'
import { architecturalEase } from '../lib/animation'

/**
 * Accordion item shape.
 *
 * The eyebrow is optional metadata shown before the title.
 */
export type AccordionItem = {
  id: string
  eyebrow?: string
  title: string
  content: ReactNode
}

/**
 * Accordion properties.
 *
 * The first item can open by default to show the interaction model.
 */
type AccordionProps = {
  items: AccordionItem[]
  defaultOpenId?: string
}

/**
 * Render an accessible accordion.
 *
 * Only one panel opens at a time to keep the page structure calm.
 */
export function Accordion({ items, defaultOpenId }: AccordionProps) {
  // Open state stores the active item id or null when all panels are closed.
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null)

  // A stable id prefix connects buttons with their regions.
  const baseId = useId()

  // Reduced motion removes panel travel while preserving state feedback.
  const shouldReduceMotion = useReducedMotion()

  // The accordion begins with a strong top rule.
  return (
    <div className="border-t border-ink">
      {items.map((item) => {
        // Active state controls icon, expanded semantics, and panel rendering.
        const isOpen = openId === item.id

        // Button and panel ids are derived from the component instance.
        const buttonId = `${baseId}-${item.id}-button`
        const panelId = `${baseId}-${item.id}-panel`

        // Each item is separated by a hairline rule.
        return (
          <div key={item.id} className="border-b border-line">
            {/* The button row provides a large touch and keyboard target. */}
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="grid min-h-20 w-full grid-cols-12 items-center gap-3 py-5 text-left"
            >
              {/* Optional metadata identifies order or category. */}
              <span className="col-span-2 text-sm font-semibold text-graphite sm:col-span-1">
                {item.eyebrow ?? ''}
              </span>

              {/* The title carries the row hierarchy. */}
              <span className="col-span-8 font-display text-2xl font-semibold tracking-tight sm:col-span-10 sm:text-4xl">
                {item.title}
              </span>

              {/* The icon communicates expanded state without color. */}
              <span className="col-span-2 flex justify-end sm:col-span-1">
                {isOpen ? (
                  <Minus aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
                ) : (
                  <Plus aria-hidden="true" className="h-6 w-6" strokeWidth={1.75} />
                )}
              </span>
            </button>

            {/* The panel animates height and opacity as one measured movement. */}
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.01 : 0.42,
                    ease: architecturalEase,
                  }}
                  className="overflow-hidden"
                >
                  {/* Panel content aligns with the title column. */}
                  <div className="grid grid-cols-12 gap-3 pb-8">
                    <div className="col-span-10 col-start-3 sm:col-span-10 sm:col-start-2">
                      {item.content}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
