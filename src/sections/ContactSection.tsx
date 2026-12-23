/**
 * Contact section.
 *
 * The form supports an optional HTTP endpoint. Without an endpoint it prepares
 * a structured email so the static template remains functional.
 */
import { ArrowUpRight, Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { contactEndpoint, siteConfig } from '../config/site'

/**
 * Contact form state type.
 *
 * Field names match the payload sent to a configured endpoint.
 */
type ContactFormState = {
  name: string
  email: string
  projectType: string
  budget: string
  message: string
}

/**
 * Submission status type.
 *
 * Status values drive button text and the live feedback message.
 */
type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

/**
 * Initial form values.
 *
 * Select fields start with practical defaults to reduce empty submissions.
 */
const initialFormState: ContactFormState = {
  name: '',
  email: '',
  // The first configured project type is the default selection.
  projectType: siteConfig.contact.projectTypes[0] ?? '',
  budget: siteConfig.contact.defaultBudget,
  message: '',
}

/**
 * Render the contact section.
 *
 * Validation uses native browser rules plus a clear status message.
 */
export function ContactSection() {
  // Form state stores every field in one predictable object.
  const [formState, setFormState] = useState<ContactFormState>(initialFormState)

  // Submission status prevents duplicate sends and reports the result.
  const [status, setStatus] = useState<SubmissionStatus>('idle')

  /**
   * Update one form field.
   *
   * The field name is typed against the form state to prevent invalid keys.
   */
  const updateField = (field: keyof ContactFormState, value: string) => {
    // Functional state updates preserve the other field values.
    setFormState((current) => ({
      ...current,
      [field]: value,
    }))

    // Editing after a result returns the form to its idle state.
    setStatus('idle')
  }

  /**
   * Submit the contact form.
   *
   * A configured endpoint receives JSON. Otherwise the browser opens a
   * prepared email with the same structured information.
   */
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    // Prevent the browser from reloading the static page.
    event.preventDefault()

    // Mark the form as busy before any asynchronous work begins.
    setStatus('submitting')

    // Endpoint mode sends the form as JSON to the configured service.
    if (contactEndpoint) {
      try {
        // The request uses JSON so common form services can parse it directly.
        const response = await fetch(contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formState),
        })

        // Non success responses are treated as submission errors.
        if (!response.ok) {
          throw new Error('Contact endpoint rejected the submission.')
        }

        // Successful endpoint submissions clear the form for the next message.
        setStatus('success')
        setFormState(initialFormState)
      } catch {
        // Errors keep field values intact so the visitor can retry.
        setStatus('error')
      }

      // Endpoint mode ends here and never opens the email fallback.
      return
    }

    // Email mode builds a readable subject and body from form values.
    const subject = encodeURIComponent(`${siteConfig.brand.name} ${siteConfig.contact.inquirySubject} ${formState.name}`)
    const body = encodeURIComponent(
      [
        `Name: ${formState.name}`,
        `Email: ${formState.email}`,
        `Project type: ${formState.projectType}`,
        `Budget: $${formState.budget}`,
        '',
        formState.message,
      ].join('\n'),
    )

    // The mail client opens with the prepared inquiry.
    window.location.href = `mailto:${siteConfig.brand.email}?subject=${subject}&body=${body}`

    // The page reports that the email draft was prepared.
    setStatus('success')
  }

  // The contact section closes the page before the black footer.
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24 lg:py-32">
      <div className="shell">
        {/* The heading makes the final action direct and calm. */}
        <SectionHeading {...siteConfig.sections.contact} />

        {/* Contact details and the form share the page grid. */}
        <div className="page-grid mt-14 lg:mt-20">
          {/* Direct contact details remain available without the form. */}
          <Reveal className="col-span-4 md:col-span-3 lg:col-span-4">
            <div className="border-t border-ink pt-6">
              <p className="eyebrow">{siteConfig.contact.emailLabel}</p>
              <a
                href={`mailto:${siteConfig.brand.email}`}
                className="mt-4 inline-flex min-h-11 items-center break-all font-display text-3xl font-semibold tracking-tight underline decoration-1 underline-offset-8"
              >
                {siteConfig.brand.email}
              </a>
              <p className="mt-8 max-w-sm text-graphite">
                {siteConfig.contact.responseNote}
              </p>
            </div>
          </Reveal>

          {/* The form occupies the main action columns. */}
          <Reveal className="col-span-4 mt-12 md:col-span-5 md:mt-0 lg:col-span-7 lg:col-start-6" delay={0.08}>
            <form onSubmit={handleSubmit} className="border-t border-ink pt-6">
              {/* Name and email share a row on wider screens. */}
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="eyebrow">
                    {siteConfig.contact.fields.name.label}
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    placeholder={siteConfig.contact.fields.name.placeholder}
                    className="field mt-2"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="eyebrow">
                    {siteConfig.contact.fields.email.label}
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formState.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    placeholder={siteConfig.contact.fields.email.placeholder}
                    className="field mt-2"
                  />
                </div>
              </div>

              {/* Project type and budget help qualify the inquiry. */}
              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-project-type" className="eyebrow">
                    {siteConfig.contact.fields.projectType.label}
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={formState.projectType}
                    onChange={(event) => updateField('projectType', event.target.value)}
                    className="field mt-2"
                  >
                    {/* Options come from configuration so qualification choices can be rebranded. */}
                    {siteConfig.contact.projectTypes.map((projectType) => (
                      <option key={projectType} value={projectType}>
                        {projectType}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-budget" className="eyebrow">
                    {siteConfig.contact.fields.budget.label}
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formState.budget}
                    onChange={(event) => updateField('budget', event.target.value)}
                    className="field mt-2"
                  >
                    {siteConfig.contact.budgets.map((budget) => (
                      <option key={budget.value} value={budget.value}>
                        {budget.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* The message field asks for goal and constraints in one place. */}
              <div className="mt-8">
                <label htmlFor="contact-message" className="eyebrow">
                  {siteConfig.contact.fields.message.label}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  value={formState.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  placeholder={siteConfig.contact.fields.message.placeholder}
                  className="field mt-2 resize-y"
                />
              </div>

              {/* Submission feedback is announced without moving focus. */}
              <div aria-live="polite" className="min-h-8 pt-5">
                {status === 'success' ? (
                  <p className="flex items-center gap-2 font-medium">
                    <Check aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
                    {contactEndpoint ? siteConfig.contact.successMessage : siteConfig.contact.emailDraftMessage}
                  </p>
                ) : null}
                {status === 'error' ? (
                  <p className="font-medium">{siteConfig.contact.errorMessage}</p>
                ) : null}
              </div>

              {/* The submit action is a full width rectangular black block. */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="group flex min-h-14 w-full items-center justify-between bg-ink px-6 font-medium text-paper transition-colors hover:bg-graphite disabled:cursor-wait disabled:opacity-70"
              >
                <span>{status === 'submitting' ? siteConfig.contact.submittingLabel : siteConfig.contact.submitLabel}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
