/**
 * Arrow link component.
 *
 * The arrow is functional direction feedback. It moves slightly on hover and
 * keyboard focus while the text remains stable.
 */
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Arrow link properties.
 *
 * The href value may point to a section, page, or email action.
 */
type ArrowLinkProps = {
  href: string
  children: ReactNode
  className?: string
}

/**
 * Render a text link with a directional arrow.
 *
 * The group class coordinates the arrow movement with link interaction.
 */
export function ArrowLink({ href, children, className = '' }: ArrowLinkProps) {
  // The link keeps a generous touch target without looking like a card.
  return (
    <a
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 font-medium underline decoration-1 underline-offset-8 ${className}`}
    >
      {/* The label remains the accessible name of the link. */}
      <span>{children}</span>

      {/* The arrow is decorative because the label already explains the action. */}
      <ArrowUpRight
        aria-hidden="true"
        className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5"
        strokeWidth={1.75}
      />
    </a>
  )
}
