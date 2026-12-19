/**
 * Services section.
 *
 * Services are presented as numbered accordion rows. Expanded panels show a
 * summary and deliverables in a compact editorial list.
 */
import { Accordion } from '../components/Accordion'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { siteConfig } from '../config/site'

/**
 * Render the services section.
 *
 * The first service opens by default so visitors understand the interaction.
 */
export function ServicesSection() {
  // Accordion items are derived from central configuration.
  const items = siteConfig.services.map((service) => ({
    id: service.id,
    eyebrow: service.number,
    title: service.title,
    content: (
      <div className="grid gap-8 lg:grid-cols-2">
        {/* The summary explains the purpose of the service. */}
        <p className="lead max-w-xl text-graphite">{service.summary}</p>

        {/* Deliverables are listed with rules instead of decorative bullets. */}
        <ul className="border-t border-line">
          {service.deliverables.map((deliverable) => (
            <li key={deliverable} className="flex min-h-12 items-center justify-between border-b border-line py-3">
              <span>{deliverable}</span>
              <span aria-hidden="true" className="text-graphite">
                +
              </span>
            </li>
          ))}
        </ul>
      </div>
    ),
  }))

  // The section follows the shared heading and shell system.
  return (
    <section id="services" className="scroll-mt-20 bg-soft py-20 sm:py-24 lg:py-32">
      <div className="shell">
        {/* The heading frames services as structure before decoration. */}
        <SectionHeading
          index="02"
          label="Services"
          title="Structure before style."
          introduction="Each service removes ambiguity before it adds visual expression."
        />

        {/* The accordion occupies the main reading width. */}
        <Reveal className="mt-14 lg:mt-20">
          <Accordion items={items} defaultOpenId={siteConfig.services[0].id} />
        </Reveal>
      </div>
    </section>
  )
}
