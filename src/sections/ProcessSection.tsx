/**
 * Process section.
 *
 * The process is shown as numbered rows with a sticky introduction on desktop.
 * Reveal motion follows reading order and never pins the page.
 */
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { siteConfig } from '../config/site'

/**
 * Render the process section.
 *
 * Each step states the work and the concrete output it produces.
 */
export function ProcessSection() {
  // The section uses the shared shell and heading system.
  return (
    <section id="process" className="scroll-mt-20 py-20 sm:py-24 lg:py-32">
      <div className="shell">
        {/* The heading introduces process as a sequence of decisions. */}
        <SectionHeading
          index="03"
          label="Process"
          title="Four decisions. No noise."
          introduction="A landing page becomes clear when each stage produces a visible output."
        />

        {/* Steps occupy the right columns while context remains on the left. */}
        <div className="page-grid mt-14 lg:mt-20">
          {/* The sticky note explains the principle behind the sequence. */}
          <Reveal className="col-span-4 md:col-span-3 lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">Working principle</p>
              <p className="lead mt-5 text-graphite">
                Edit first. Compose second. Animate last.
              </p>
            </div>
          </Reveal>

          {/* The step list uses rules and numbers instead of cards. */}
          <div className="col-span-4 mt-10 md:col-span-5 md:mt-0 lg:col-span-8 lg:col-start-5">
            <div className="border-t border-ink">
              {siteConfig.process.map((step, index) => (
                <Reveal key={step.number} delay={index * 0.05}>
                  <article className="grid grid-cols-12 gap-3 border-b border-line py-8">
                    {/* The step number establishes sequence at a glance. */}
                    <p className="col-span-2 font-display text-2xl font-semibold sm:col-span-1">
                      {step.number}
                    </p>

                    {/* The step title and summary carry the main explanation. */}
                    <div className="col-span-10 sm:col-span-7">
                      <h3 className="font-display text-4xl font-semibold tracking-tight">{step.title}</h3>
                      <p className="mt-3 max-w-xl text-graphite">{step.summary}</p>
                    </div>

                    {/* The output makes the result of the step explicit. */}
                    <p className="col-span-10 col-start-3 mt-4 text-sm font-medium sm:col-span-4 sm:col-start-9 sm:mt-2 sm:text-right">
                      {step.output}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
