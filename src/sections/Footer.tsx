/**
 * Footer section.
 *
 * The footer closes the page with a black field, structured links, local time,
 * and a large wordmark. It adds no new color to the system.
 */
import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { siteConfig } from '../config/site'

/**
 * Format the current Jakarta time.
 *
 * The footer uses a fixed time zone so the displayed location remains honest
 * for visitors in other regions.
 */
function formatJakartaTime(date: Date): string {
  // Intl formatting handles locale and time zone conversion.
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  }).format(date)
}

/**
 * Render the footer.
 *
 * The clock updates once per second and cleans up when the footer unmounts.
 */
export function Footer() {
  // Time state stores the formatted Jakarta clock value.
  const [time, setTime] = useState(() => formatJakartaTime(new Date()))

  // The interval keeps the footer clock current without page reloads.
  useEffect(() => {
    // Each tick formats a fresh date value.
    const intervalId = window.setInterval(() => {
      setTime(formatJakartaTime(new Date()))
    }, 1000)

    // Cleanup prevents timers from surviving component unmount.
    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  // The black footer provides a firm end to the white page.
  return (
    <footer className="bg-ink text-paper">
      <div className="shell pt-16 pb-8 sm:pt-20">
        {/* Footer metadata follows the same grid as the page. */}
        <div className="page-grid border-t border-paper/30 pt-6">
          {/* Brand and descriptor identify the template owner. */}
          <div className="col-span-4 md:col-span-3 lg:col-span-4">
            <p className="font-display text-2xl font-semibold tracking-tight">{siteConfig.brand.name}</p>
            <p className="mt-3 max-w-xs text-paper/70">{siteConfig.brand.descriptor}</p>
          </div>

          {/* Navigation repeats the primary page destinations. */}
          <nav aria-label="Footer" className="col-span-2 mt-10 md:col-span-2 md:mt-0 lg:col-span-3">
            <p className="eyebrow text-paper/60">Navigate</p>
            <ul className="mt-4 space-y-1">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="flex min-h-11 items-center underline-offset-8 hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact and location details close the information columns. */}
          <div className="col-span-2 mt-10 md:col-span-3 md:mt-0 lg:col-span-3">
            <p className="eyebrow text-paper/60">Contact</p>
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="mt-4 flex min-h-11 items-center underline-offset-8 hover:underline"
            >
              {siteConfig.brand.email}
            </a>
            <p className="mt-3 text-paper/70">{siteConfig.brand.location}</p>
            <p className="mt-1 text-paper/70 [font-variant-numeric:tabular-nums]">Jakarta {time}</p>
          </div>

          {/* The back to top action is a rectangular outlined control. */}
          <div className="col-span-4 mt-10 md:col-span-8 lg:col-span-2 lg:mt-0 lg:flex lg:items-start lg:justify-end">
            <a
              href="#top"
              className="group inline-flex min-h-12 items-center gap-3 border border-paper px-5 font-medium transition-colors hover:bg-paper hover:text-ink"
            >
              Back to top
              <ArrowUp
                aria-hidden="true"
                className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </a>
          </div>
        </div>

        {/* The large wordmark ends the page as a typographic poster. */}
        <p
          aria-hidden="true"
          className="display-type mt-16 overflow-hidden text-[clamp(4.5rem,15vw,15rem)] leading-[0.82] whitespace-nowrap"
        >
          {siteConfig.brand.name}
        </p>

        {/* Legal text remains small and factual. */}
        <div className="mt-8 flex flex-wrap justify-between gap-4 border-t border-paper/30 pt-6 text-sm text-paper/60">
          <p>
            © {siteConfig.brand.year} {siteConfig.brand.name}
          </p>
          <p>Swiss typography. Strict grid. Restrained motion.</p>
        </div>
      </div>
    </footer>
  )
}
