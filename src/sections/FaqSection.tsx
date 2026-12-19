/**
 * Frequently asked questions section.
 *
 * Questions use the shared accordion so behavior matches the services section.
 */
import { Accordion } from '../components/Accordion'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { siteConfig } from '../config/site'

/**
 * Render the frequently asked questions section.
 *
 * The first answer opens by default to demonstrate the row interaction.
 */
export function FaqSection() {
  // Accordion items are derived from central configuration.
  const items = siteConfig.faq.map((item, index) => ({
    id: `question-${index + 1}`,
    eyebrow: String(index + 1).padStart(2, '0'),
    title: item.question,
    content: <p className="lead max-w-3xl text-graphite">{item.answer}</p>,
  }))

  // The section follows the shared heading and shell system.
  return (
    <section id="faq" className="scroll-mt-20 py-20 sm:py-24 lg:py-32">
      <div className="shell">
        {/* The heading frames questions as practical implementation details. */}
        <SectionHeading
          index="06"
          label="Questions"
          title="Before you build."
          introduction="The template is designed to be edited, deployed, and maintained without hidden behavior."
        />

        {/* The accordion occupies the full content width. */}
        <Reveal className="mt-14 lg:mt-20">
          <Accordion items={items} defaultOpenId={items[0].id} />
        </Reveal>
      </div>
    </section>
  )
}
