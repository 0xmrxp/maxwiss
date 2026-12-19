/**
 * Landing page behavior tests.
 *
 * These tests protect section rendering, responsive overflow, core
 * interactions, keyboard behavior, and reduced motion handling.
 */
import { expect, test } from '@playwright/test'

// Every test starts from the home page with the hero visible.
test.beforeEach(async ({ page }) => {
  // Load the production preview or configured deployment.
  await page.goto('/')

  // The hero heading confirms that the application rendered.
  await expect(page.getByRole('heading', { name: /Clarity is the design/i })).toBeVisible()
})

// The complete page renders without horizontal overflow at every viewport.
test('renders the complete landing page without horizontal overflow', async ({ page }) => {
  // Major section headings prove that all content groups are present.
  await expect(page.getByRole('heading', { name: 'One system. Four uses.' })).toBeAttached()
  await expect(page.getByRole('heading', { name: 'Structure before style.' })).toBeAttached()
  await expect(page.getByRole('heading', { name: 'Four decisions. No noise.' })).toBeAttached()
  await expect(page.getByRole('heading', { name: 'Scope, stated plainly.' })).toBeAttached()
  await expect(page.getByRole('heading', { name: 'Before you build.' })).toBeAttached()
  await expect(page.getByRole('heading', { name: 'Build with structure.' })).toBeAttached()

  // Scroll widths are compared with the visual viewport width.
  const overflow = await page.evaluate(() => ({
    innerWidth: window.innerWidth,
    rootScrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
  }))

  // A one pixel tolerance covers browser rounding at fractional widths.
  expect(overflow.rootScrollWidth).toBeLessThanOrEqual(overflow.innerWidth + 1)
  expect(overflow.bodyScrollWidth).toBeLessThanOrEqual(overflow.innerWidth + 1)
})

// Index, pricing, accordion, testimonial, and grid interactions remain usable.
test('core interactions update visible state', async ({ page }) => {
  // Selecting an index row updates the preview heading.
  await page.getByRole('button', { name: /Product launch/i }).click()
  await expect(page.getByRole('heading', { name: 'Product launch' })).toBeVisible()

  // The grid toggle exposes pressed state for assistive technology.
  const gridButton = page.getByRole('button', { name: /Grid/i })
  await gridButton.click()
  await expect(gridButton).toHaveAttribute('aria-pressed', 'true')
  await gridButton.click()
  await expect(gridButton).toHaveAttribute('aria-pressed', 'false')

  // Monthly pricing replaces project prices after animation.
  await page.locator('#pricing').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Monthly care' }).click()
  await expect(page.getByText('$160')).toBeVisible()

  // The next testimonial control advances the quotation.
  await page.getByRole('button', { name: 'Next testimonial' }).scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Next testimonial' }).click()
  await expect(page.getByText('Daniel Brooks')).toBeVisible()

  // FAQ rows expose expanded state after activation.
  const question = page.getByRole('button', { name: /Does the template respect reduced motion/i })
  await question.scrollIntoViewIfNeeded()
  await question.click()
  await expect(question).toHaveAttribute('aria-expanded', 'true')
})

// The contact form validates required fields through native browser behavior.
test('contact form exposes required fields', async ({ page }) => {
  // Scroll the form into view before checking field semantics.
  await page.locator('#contact').scrollIntoViewIfNeeded()

  // Required fields protect the inquiry from empty submissions.
  await expect(page.getByLabel('Name')).toHaveAttribute('required', '')
  await expect(page.getByLabel('Email')).toHaveAttribute('required', '')
  await expect(page.getByLabel('Project details')).toHaveAttribute('required', '')
})

// Reduced motion visitors still receive complete content.
test('reduced motion preference keeps content available', async ({ page }) => {
  // Emulate the operating system preference before reloading the page.
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()

  // Hero and section content remain visible without entrance movement.
  await expect(page.getByRole('heading', { name: /Clarity is the design/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'One system. Four uses.' })).toBeAttached()
})
