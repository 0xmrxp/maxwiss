/**
 * Site header component.
 *
 * The header stays plain white with a hairline rule. A thin progress line and
 * a grid toggle provide useful interaction without decorative effects.
 */
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Grid2X2, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../config/site'
import { architecturalEase } from '../lib/animation'

/**
 * Header properties.
 *
 * Grid state is owned by the application so the overlay can cover the page.
 */
type HeaderProps = {
  gridVisible: boolean
  onToggleGrid: () => void
}

/**
 * Render the sticky header and mobile navigation.
 *
 * The mobile menu closes with Escape and after a destination is selected.
 */
export function Header({ gridVisible, onToggleGrid }: HeaderProps) {
  // Menu state controls the mobile navigation panel.
  const [menuOpen, setMenuOpen] = useState(false)

  // The menu button receives focus back when Escape closes the mobile menu.
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // A ref mirrors menu state so the keyboard listener can read it without rebinding.
  const menuOpenRef = useRef(false)

  // Reduced motion removes menu travel while preserving state changes.
  const shouldReduceMotion = useReducedMotion()

  // Scroll progress is read from the document rather than a custom listener.
  const { scrollYProgress } = useScroll()

  // A spring keeps the progress rule calm during fast scrolling.
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.35,
  })

  // Keep the menu state ref in sync after every render.
  useEffect(() => {
    menuOpenRef.current = menuOpen
  }, [menuOpen])

  // Escape closes the mobile menu for keyboard users.
  useEffect(() => {
    /**
     * Close the menu when Escape is pressed.
     *
     * Other keys are ignored so normal navigation remains unchanged.
     */
    const handleKeyDown = (event: KeyboardEvent) => {
      // Escape is the standard dismissal key for temporary navigation.
      if (event.key === 'Escape' && menuOpenRef.current) {
        setMenuOpen(false)

        // Focus returns to the toggle so keyboard users keep their place in the header.
        menuButtonRef.current?.focus()
      }
    }

    // The listener is active only while the header is mounted.
    window.addEventListener('keydown', handleKeyDown)

    // Cleanup prevents duplicate listeners after remounting.
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // The header remains above content and below the optional grid overlay labels.
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper pt-[env(safe-area-inset-top)]">
      {/* The progress rule sits on the top edge and scales from the left. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-ink"
        style={{ scaleX: progressScale }}
      />

      {/* The shell aligns header content with every page section. */}
      <div className="shell flex h-[var(--header-height)] items-center justify-between gap-6">
        {/* The wordmark returns visitors to the top of the page. */}
        <a href="#top" className="flex min-h-11 items-center gap-3" aria-label={`${siteConfig.brand.name} home`}>
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center bg-ink">
            <span className="block h-5 w-1.5 bg-paper" />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">{siteConfig.brand.name}</span>
        </a>

        {/* Desktop navigation uses text links and underline feedback. */}
        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {siteConfig.navigation.map((item) => (
            <a key={item.href} href={item.href} className="underline-link flex min-h-11 items-center text-sm font-medium">
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header actions keep grid inspection and contact within reach. */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* The grid toggle exposes the layout system as an interactive feature. */}
          <button
            type="button"
            aria-label="Toggle grid"
            aria-pressed={gridVisible}
            onClick={onToggleGrid}
            className={`flex min-h-11 min-w-11 items-center justify-center gap-2 border px-3 text-sm font-medium transition-colors ${
              gridVisible ? 'border-ink bg-ink text-paper' : 'border-line bg-paper text-ink hover:border-ink'
            }`}
          >
            <Grid2X2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Grid</span>
          </button>

          {/* The contact action is a rectangular black block on larger screens. */}
          <a
            href={siteConfig.header.cta.href}
            className="hidden min-h-11 items-center bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-graphite md:flex"
          >
            {siteConfig.header.cta.label}
          </a>

          {/* The menu button is available only below the desktop breakpoint. */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((current) => !current)}
            className="grid h-11 w-11 place-items-center border border-line lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* The mobile panel animates height so page context remains visible. */}
      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.36,
              ease: architecturalEase,
            }}
            className="overflow-hidden border-t border-line bg-paper lg:hidden"
          >
            {/* Mobile links use large rows with hairline separation. */}
            <div className="shell py-4">
              {siteConfig.navigation.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-14 items-center justify-between border-b border-line font-display text-2xl font-medium tracking-tight last:border-b-0"
                >
                  <span>{item.label}</span>
                  <span className="text-sm text-graphite">0{index + 1}</span>
                </a>
              ))}

              {/* The mobile contact action remains visible after navigation links. */}
              <a
                href={siteConfig.header.cta.href}
                onClick={() => setMenuOpen(false)}
                className="mt-5 flex min-h-12 items-center justify-center bg-ink px-5 font-medium text-paper"
              >
                {siteConfig.header.cta.label}
              </a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
