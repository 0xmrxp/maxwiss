/**
 * Pricing section.
 *
 * Pricing is presented as an editorial table with a billing toggle. The
 * featured plan uses a black field instead of decorative emphasis.
 */
import { animate, motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { siteConfig } from '../config/site'
import { architecturalEase } from '../lib/animation'

/**
 * Billing mode type.
 *
 * Project mode shows one time prices and monthly mode shows care prices.
 */
type BillingMode = 'project' | 'monthly'

/**
 * Animated price properties.
 *
 * The value is a whole dollar amount from configuration.
 */
type AnimatedPriceProps = {
  value: number
}

/**
 * Animate a price between billing modes.
 *
 * Reduced motion visitors receive the final value immediately.
 */
function AnimatedPrice({ value }: AnimatedPriceProps) {
  // The displayed value is rounded to whole dollars during animation.
  const [displayValue, setDisplayValue] = useState(value)

  // The previous value allows animation from the current displayed amount.
  const previousValue = useRef(value)

  // Reduced motion preference controls whether counting animation runs.
  const shouldReduceMotion = useReducedMotion()

  // The effect animates whenever the selected billing value changes.
  useEffect(() => {
    // Reduced motion records the final value without counting.
    if (shouldReduceMotion) {
      previousValue.current = value
      return
    }

    // Motion animates a numeric value and reports each rounded frame.
    const controls = animate(previousValue.current, value, {
      duration: 0.55,
      ease: architecturalEase,
      onUpdate: (latest) => {
        // Recording every frame lets a rapid toggle restart from the value on screen.
        previousValue.current = latest
        setDisplayValue(Math.round(latest))
      },
      onComplete: () => {
        previousValue.current = value
      },
    })

    // Cleanup stops the animation if the component unmounts.
    return () => controls.stop()
  }, [shouldReduceMotion, value])

  // Reduced motion displays the target value directly during render.
  const visibleValue = shouldReduceMotion ? value : displayValue

  // The price uses tabular numbers through the font feature in the class list.
  return <span className="[font-variant-numeric:tabular-nums]">${visibleValue.toLocaleString('en-US')}</span>
}

/**
 * Render the pricing section.
 *
 * The toggle uses a moving black background to mark the active billing mode.
 */
export function PricingSection() {
  // Project pricing is the default because the template is sold as a build.
  const [billingMode, setBillingMode] = useState<BillingMode>('project')

  // Reduced motion removes the toggle background travel.
  const shouldReduceMotion = useReducedMotion()

  // Billing options are defined once for consistent labels and semantics.
  const billingOptions: Array<{ id: BillingMode; label: string }> = [
    { id: 'project', label: siteConfig.sections.pricing.billing.project },
    { id: 'monthly', label: siteConfig.sections.pricing.billing.monthly },
  ]

  // The section follows the shared heading and shell system.
  return (
    <section id="pricing" className="scroll-mt-20 py-20 sm:py-24 lg:py-32">
      <div className="shell">
        {/* The heading frames pricing as scope rather than promotion. */}
        <SectionHeading {...siteConfig.sections.pricing} />

        {/* The billing toggle sits above the pricing table. */}
        <Reveal className="mt-12 flex justify-start lg:justify-end">
          <div className="inline-grid grid-cols-2 border border-ink" role="group" aria-label={siteConfig.sections.pricing.billing.groupLabel}>
            {billingOptions.map((option) => {
              // Active state controls text color and the moving background.
              const isActive = billingMode === option.id

              // Each option is a real button with pressed semantics.
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setBillingMode(option.id)}
                  className={`relative min-h-12 px-5 font-medium transition-colors ${
                    isActive ? 'text-paper' : 'text-ink hover:bg-soft'
                  }`}
                >
                  {/* The active background moves between billing options. */}
                  {isActive ? (
                    <motion.span
                      layoutId="billing-mode-background"
                      aria-hidden="true"
                      className="absolute inset-0 bg-ink"
                      transition={{
                        duration: shouldReduceMotion ? 0.01 : 0.36,
                        ease: architecturalEase,
                      }}
                    />
                  ) : null}

                  {/* The label stays above the moving background. */}
                  <span className="relative z-10">{option.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Plans form a table with shared rules and aligned actions. */}
        <div className="page-grid mt-8 border-t border-ink">
          {siteConfig.pricing.map((plan, index) => {
            // The selected billing mode determines the displayed price.
            const price = billingMode === 'project' ? plan.projectPrice : plan.monthlyPrice

            // Featured plans invert to black for clear hierarchy.
            const featured = Boolean(plan.featured)

            // Each plan occupies four desktop columns.
            return (
              <Reveal
                key={plan.id}
                delay={index * 0.06}
                className={`col-span-4 md:col-span-8 lg:col-span-4 ${
                  index < siteConfig.pricing.length - 1 ? 'lg:border-r lg:border-line' : ''
                }`}
              >
                <article
                  className={`flex h-full flex-col border-b border-line px-5 py-8 sm:px-8 ${
                    featured ? 'bg-ink text-paper' : 'bg-paper text-ink'
                  }`}
                >
                  {/* The plan index and name establish the column identity. */}
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="font-display text-4xl font-semibold tracking-tight">{plan.name}</h3>
                    <span className={featured ? 'text-paper' : 'text-graphite'}>0{index + 1}</span>
                  </div>

                  {/* The description states who the plan serves. */}
                  <p className={`mt-4 min-h-16 ${featured ? 'text-paper' : 'text-graphite'}`}>
                    {plan.description}
                  </p>

                  {/* The animated price updates when billing mode changes. */}
                  <p className="mt-10 font-display text-6xl font-semibold tracking-tight">
                    <AnimatedPrice value={price} />
                  </p>

                  {/* The billing note prevents price ambiguity. */}
                  <p className={`mt-2 text-sm ${featured ? 'text-paper' : 'text-graphite'}`}>
                    {billingMode === 'project'
                      ? siteConfig.sections.pricing.billing.projectNote
                      : siteConfig.sections.pricing.billing.monthlyNote}
                  </p>

                  {/* Features use check icons and hairline separation. */}
                  <ul className={`mt-10 border-t ${featured ? 'border-paper/30' : 'border-line'}`}>
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex min-h-12 items-center gap-3 border-b py-3 ${
                          featured ? 'border-paper/30' : 'border-line'
                        }`}
                      >
                        <Check aria-hidden="true" className="h-5 w-5 shrink-0" strokeWidth={1.75} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* The action stays aligned at the bottom of each column. */}
                  <a
                    href={`mailto:${siteConfig.brand.email}?subject=${encodeURIComponent(
                        `${siteConfig.brand.name} ${plan.name} ${siteConfig.sections.pricing.billing.subjectSuffix}`,
                      )}`}
                    className={`mt-10 flex min-h-12 items-center justify-center border font-medium transition-colors ${
                      featured
                        ? 'border-paper bg-paper text-ink hover:bg-soft'
                        : 'border-ink bg-paper text-ink hover:bg-ink hover:text-paper'
                    }`}
                  >
                    {siteConfig.sections.pricing.billing.actionPrefix} {plan.name}
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
