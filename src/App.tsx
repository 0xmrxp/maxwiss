/**
 * MAXWISS application composition.
 *
 * The application owns grid overlay state and assembles sections in reading
 * order. Content and visual rules live in configuration and stylesheet files.
 */
import { MotionConfig } from 'motion/react'
import { useEffect, useState } from 'react'
import { GridOverlay } from './components/GridOverlay'
import { Header } from './components/Header'
import { ContactSection } from './sections/ContactSection'
import { FaqSection } from './sections/FaqSection'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { IndexSection } from './sections/IndexSection'
import { PricingSection } from './sections/PricingSection'
import { ProcessSection } from './sections/ProcessSection'
import { ServicesSection } from './sections/ServicesSection'
import { TestimonialsSection } from './sections/TestimonialsSection'

/**
 * Render the complete landing page.
 *
 * MotionConfig applies the visitor reduced motion preference to Motion
 * components that use transform and layout animation.
 */
export default function App() {
  // Grid visibility is shared by the header toggle and overlay.
  const [gridVisible, setGridVisible] = useState(false)

  // The G key toggles the grid when the visitor is not typing in a field.
  useEffect(() => {
    /**
     * Toggle the grid from the keyboard.
     *
     * Form fields are excluded so typing the letter G never changes layout.
     */
    const handleKeyDown = (event: KeyboardEvent) => {
      // The event target identifies whether focus is inside a form control.
      const target = event.target as HTMLElement | null
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable

      // Only the plain G key toggles the inspection overlay.
      if (!isTyping && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.toLowerCase() === 'g') {
        setGridVisible((current) => !current)
      }
    }

    // The keyboard shortcut is active for the life of the application.
    window.addEventListener('keydown', handleKeyDown)

    // Cleanup prevents duplicate shortcut handlers after remounting.
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  // The page structure uses landmarks for navigation and assistive technology.
  return (
    <MotionConfig reducedMotion="user">
      {/* The skip link lets keyboard visitors bypass repeated navigation. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>

      {/* The header controls navigation, progress, and grid inspection. */}
      <Header gridVisible={gridVisible} onToggleGrid={() => setGridVisible((current) => !current)} />

      {/* The overlay reveals columns without intercepting pointer input. */}
      <GridOverlay visible={gridVisible} />

      {/* Main content follows the intended reading and conversion order. */}
      <main id="main-content">
        <Hero />
        <IndexSection />
        <ServicesSection />
        <ProcessSection />
        <PricingSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>

      {/* The footer closes the page with contact and legal information. */}
      <Footer />
    </MotionConfig>
  )
}
