/**
 * Editorial index section.
 *
 * Work categories are presented as numbered rows. Selecting a row updates a
 * typographic preview panel built from columns, blocks, rules, and type.
 */
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { siteConfig, type IndexItem } from '../config/site'
import { architecturalEase } from '../lib/animation'

/**
 * Preview composition properties.
 *
 * The item controls both text and the abstract grid composition.
 */
type IndexPreviewProps = {
  item: IndexItem
}

/**
 * Render a typographic preview for the active index item.
 *
 * Each composition uses only black, white, gray, type, and rules.
 */
function IndexPreview({ item }: IndexPreviewProps) {
  // Reduced motion removes travel while preserving the content change.
  const shouldReduceMotion = useReducedMotion()

  // The preview is announced politely when selection changes.
  return (
    <div aria-live="polite" className="border border-ink bg-paper">
      {/* The preview header mirrors the selected row metadata. */}
      <div className="flex items-center justify-between border-b border-line px-5 py-4 text-sm">
        <span className="font-semibold">{item.number}</span>
        <span className="text-graphite">{item.category}</span>
        <span className="text-graphite">{item.year}</span>
      </div>

      {/* AnimatePresence coordinates the outgoing and incoming compositions. */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={item.id}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.42,
            ease: architecturalEase,
          }}
          className="p-5 sm:p-8"
        >
          {/* The composition area has a stable ratio to prevent layout shift. */}
          <div className="relative aspect-[4/3] overflow-hidden bg-soft">
            {/* Column composition uses vertical fields of different widths. */}
            {item.visual === 'columns' ? (
              <div className="grid h-full grid-cols-12">
                <div className="col-span-5 bg-ink p-5 text-paper">
                  <span className="font-display text-6xl font-semibold tracking-tight">Aa</span>
                </div>
                <div className="col-span-3 border-r border-line bg-paper" />
                <div className="col-span-4 flex items-end p-5">
                  <span className="font-display text-5xl font-semibold tracking-tight">01</span>
                </div>
              </div>
            ) : null}

            {/* Block composition uses one black field and one outlined field. */}
            {item.visual === 'blocks' ? (
              <div className="grid h-full grid-cols-12 grid-rows-6">
                <div className="col-span-8 row-span-4 bg-ink p-5 text-paper">
                  <span className="font-display text-5xl font-semibold tracking-tight">Launch</span>
                </div>
                <div className="col-span-4 row-span-2 border-b border-l border-line bg-paper" />
                <div className="col-span-4 row-span-4 flex items-end border-l border-line bg-paper p-5">
                  <span className="font-display text-5xl font-semibold tracking-tight">02</span>
                </div>
                <div className="col-span-8 row-span-2 bg-paper" />
              </div>
            ) : null}

            {/* Rule composition turns horizontal lines into the main structure. */}
            {item.visual === 'rules' ? (
              <div className="flex h-full flex-col justify-between bg-paper p-5">
                <div className="space-y-4">
                  <div className="h-1 bg-ink" />
                  <div className="h-px bg-line" />
                  <div className="h-px bg-line" />
                  <div className="h-px bg-line" />
                </div>
                <div className="flex items-end justify-between">
                  <span className="font-display text-5xl font-semibold tracking-tight">Service</span>
                  <span className="font-display text-5xl font-semibold tracking-tight">03</span>
                </div>
              </div>
            ) : null}

            {/* Type composition makes the wordmark itself the visual subject. */}
            {item.visual === 'type' ? (
              <div className="flex h-full flex-col justify-between bg-ink p-5 text-paper">
                <span className="text-sm tracking-[0.2em]">SYSTEM</span>
                <span className="font-display text-[clamp(3rem,8vw,6rem)] leading-none font-semibold tracking-tight">
                  {/* Wordmark lines come from brand configuration so rebranding stays in one file. */}
                  {siteConfig.brand.wordmarkLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
                <span className="text-right font-display text-4xl font-semibold">04</span>
              </div>
            ) : null}
          </div>

          {/* The summary explains the selected use case in direct language. */}
          <h3 className="mt-7 font-display text-3xl font-semibold tracking-tight">{item.title}</h3>
          <p className="mt-3 max-w-xl text-graphite">{item.summary}</p>

          {/* The outcome line states the practical result of the structure. */}
          <p className="mt-6 border-t border-line pt-4 font-medium">{item.outcome}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/**
 * Render the editorial index section.
 *
 * Rows respond to hover, focus, and click so the preview is not hover only.
 */
export function IndexSection() {
  // The first item is active by default for immediate visual context.
  const [activeItem, setActiveItem] = useState<IndexItem>(siteConfig.indexItems[0])

  // The section uses the shared shell and heading system.
  return (
    <section id="index" className="scroll-mt-20 py-20 sm:py-24 lg:py-32">
      <div className="shell">
        {/* The heading introduces the index as a system rather than a gallery. */}
        <SectionHeading {...siteConfig.sections.index} />

        {/* Rows and preview share the page grid on larger screens. */}
        <div className="page-grid mt-14 lg:mt-20">
          {/* The row list occupies the main reading columns. */}
          <Reveal className="col-span-4 md:col-span-8 lg:col-span-7">
            <div className="border-t border-ink">
              {siteConfig.indexItems.map((item) => {
                // Active state controls row color and pressed semantics.
                const isActive = item.id === activeItem.id

                // Each row is a real button for keyboard and touch access.
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveItem(item)}
                    onFocus={() => setActiveItem(item)}
                    onMouseEnter={() => setActiveItem(item)}
                    className={`index-row grid min-h-24 w-full grid-cols-12 items-center gap-3 border-b border-line px-3 py-5 text-left sm:px-4 ${
                      isActive ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-soft'
                    }`}
                  >
                    {/* The number identifies order without decorative icons. */}
                    <span className={`col-span-2 text-sm font-semibold sm:col-span-1 ${isActive ? 'text-paper' : 'text-graphite'}`}>
                      {item.number}
                    </span>

                    {/* The title shifts slightly during row interaction. */}
                    <span className="index-row-title col-span-10 font-display text-3xl font-semibold tracking-tight sm:col-span-6 sm:text-4xl">
                      {item.title}
                    </span>

                    {/* Category metadata is hidden only on the narrowest layout. */}
                    <span className={`hidden text-sm sm:col-span-3 sm:block ${isActive ? 'text-paper' : 'text-graphite'}`}>
                      {item.category}
                    </span>

                    {/* The arrow signals that the row changes the preview. */}
                    <span className="col-span-12 flex items-center justify-between text-sm sm:col-span-2 sm:justify-end sm:gap-4">
                      <span className={isActive ? 'text-paper' : 'text-graphite'}>{item.year}</span>
                      <ArrowUpRight aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </button>
                )
              })}
            </div>
          </Reveal>

          {/* The preview remains visible beside rows on desktop. */}
          <Reveal className="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:mt-0" delay={0.08}>
            <div className="lg:sticky lg:top-28">
              <IndexPreview item={activeItem} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
