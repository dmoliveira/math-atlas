import { test, expect } from '@playwright/test'
import { lessons } from '../../src/content/catalog.ts'
test('browse, recall, save and reopen a formula with its worked example', async ({ page }) => {
  await page.goto('./#/reference')
  await expect(page.locator('.formula-card')).toHaveCount(lessons.length)
  await expect(page.locator('.equation .katex')).toHaveCount(lessons.length)
  await page.getByRole('searchbox', { name: 'Search formulas' }).fill('equivalence')
  const fraction = page.locator('.formula-card').filter({ hasText: 'Fractions & equivalence' })
  await expect(fraction).toBeVisible()
  await page.getByLabel('Recall mode').check()
  await expect(fraction.locator('.katex')).toHaveCount(0)
  await fraction.getByRole('button', { name: 'Reveal formula' }).click()
  await expect(fraction.locator('.katex-mathml')).toHaveCount(1)
  await fraction.locator('summary').click()
  await expect(fraction.locator('li')).toHaveCount(3)
  await fraction.getByRole('button', { name: 'Bookmark' }).click()
  await page.getByLabel('Bookmarked lessons').check()
  await page.getByRole('searchbox', { name: 'Search formulas' }).clear()
  await expect(page.locator('.formula-card')).toHaveCount(1)
  await fraction.getByRole('link').click()
  await expect(page.locator('h1')).toHaveText('Fractions & equivalence')
  await page.goto('./#/chapter/fields')
  await expect(page.locator('.reading-prompt a')).toHaveAttribute('href', /^https:\/\/ocw\.mit\.edu/)
  await page.getByRole('link', { name: /Formulas & examples/ }).click()
  await expect(page.locator('.formula-card')).toHaveCount(6)
  await page.getByRole('combobox', { name: 'Topic' }).selectOption('functions')
  await expect(page.locator('.formula-topic h2')).toHaveText('Functions & graphs')
})

test('every reference formula fits a narrow screen and each topic prints on a page', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  await page.goto('./#/reference')
  await expect(page.locator('.katex-mathml')).toHaveCount(lessons.length)
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  for (const width of [320, 375, 650, 1366]) {
    await page.setViewportSize({ width, height: 850 })
    const overflow = await page.locator('.formula-card').evaluateAll((cards) =>
      cards
        .filter((c) => {
          const e = c.querySelector('.equation')!
          return e.scrollWidth > e.clientWidth + 2
        })
        .map((c) => c.querySelector('h3')!.textContent),
    )
    expect(overflow, width + ' pixels').toEqual([])
  }
  const pdf = await page.pdf({ format: 'Letter' })
  expect(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length).toBe(
    await page.locator('.formula-topic').count(),
  )
})
