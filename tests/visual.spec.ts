/**
 * Visual baseline tests.
 *
 * Representative phone, tablet, and desktop widths protect the hero layout.
 * The complete viewport matrix remains covered by behavior tests.
 */
import { expect, test } from '@playwright/test'

/**
 * Projects that own visual baselines.
 *
 * Limiting baselines keeps the repository focused while preserving coverage.
 */
const visualProjects = new Set(['small-phone-320', 'tablet-768', 'desktop-1440'])

// The hero baseline uses reduced motion for stable screenshots.
test('hero visual baseline', async ({ page }, testInfo) => {
  // Non representative projects skip visual comparison.
  test.skip(
    !visualProjects.has(testInfo.project.name),
    'Visual baselines cover representative phone, tablet, and desktop sizes.',
  )

  // Reduced motion removes entrance timing from the screenshot.
  await page.emulateMedia({ reducedMotion: 'reduce' })

  // Load the page and wait for the hero heading.
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Clarity is the design/i })).toBeVisible()

  // A short wait allows local fonts to settle before capture.
  await page.waitForTimeout(350)

  // CSS scale keeps baseline dimensions equal to layout pixels.
  await expect(page).toHaveScreenshot('hero.png', {
    animations: 'disabled',
    caret: 'hide',
    scale: 'css',
    maxDiffPixelRatio: 0.02,
  })
})
