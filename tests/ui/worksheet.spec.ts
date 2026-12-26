import { test, expect } from '@playwright/test'
import { chapters } from '../../src/content/catalog.ts'
import { printedAnswer, worksheet } from '../../src/lib/worksheet.ts'
import { key } from '../../src/lib/progress.ts'
test('a teacher can preview and share a numbered paper without exposing its key', async ({ page }) => {
  await page.setViewportSize({ width: 350, height: 850 })
  await page.goto('./#/chapter/numbers')
  await page.getByRole('link', { name: /Problem sets & keys/ }).click()
  await expect(page.locator('.prompts li')).toHaveCount(6)
  await expect(page.locator('.paper-challenge h2')).toHaveText('Stretch problem')
  const first = await page.locator('.prompts').innerText()
  await page.getByRole('link', { name: 'Next set' }).click()
  await expect(page).toHaveURL(/sheet\/numbers\/2$/)
  await expect(page.locator('.prompts')).not.toHaveText(first)
  await page.getByRole('combobox', { name: 'Topic' }).selectOption('stochastic')
  await expect(page.locator('h1')).toHaveText('Random processes')
  await page.getByRole('combobox', { name: 'Set', exact: true }).selectOption('40')
  await expect(page).toHaveURL(/sheet\/stochastic\/40$/)
  await expect(page.locator('.paper-challenge h2')).toBeVisible()
  await page.getByRole('button', { name: 'Show solutions' }).click()
  await expect(page.locator('.answer-key .paper-challenge p')).toHaveCount(3)
  const active = worksheet(chapters.at(-1)!, 40)
  await expect(page.locator('.answer-key li strong')).toHaveText(
    active.rows.map((r) => printedAnswer(r.exercise[1])),
  )
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
  ).toBeLessThanOrEqual(1)
  await page.reload()
  await expect(page.locator('.paper-challenge h2')).toBeVisible()
  await expect(page.locator('.answer-key')).toHaveCount(0)
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBeNull()
  await page.getByRole('link', { name: 'Next set' }).click()
  await expect(page).toHaveURL(/sheet\/stochastic\/1$/)
})

test('chapter questions fit a sheet and optional keys start a second page', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(120000)
  const pages = async (format: 'A4' | 'Letter') => {
    const pdf = await page.pdf({ format })
    return pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
  }
  for (const [index, c] of chapters.entries()) {
    const v = ((index * 7) % 40) + 1
    await page.goto('./#/sheet/' + c.id + '/' + v)
    await expect(page.locator('main h1')).toHaveText(c.title)
    await expect(page.locator('.paper-challenge h2')).toHaveText('Stretch problem')
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    if (!index) expect(await pages('Letter')).toBe(1)
    await page.getByRole('button', { name: 'Show solutions' }).click()
    await expect(page.locator('.answer-key .paper-challenge p')).toHaveCount(3)
    for (const size of ['Letter', 'A4'] as const) {
      expect(await pages(size), c.title + ' on ' + size).toBe(2)
    }
  }
})
