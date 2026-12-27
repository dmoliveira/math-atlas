import { test, expect } from '@playwright/test'
import { lessons } from '../../src/content/catalog.ts'
import { readings } from '../../src/notation/index.ts'

test('walk through one equation without replacing its accessible mathematics', async ({ page }) => {
  await page.goto('./#/lesson/fractions')
  const open = page.getByRole('button', { name: 'Walk through the formula' })
  const math = page.locator('.formula-reader .katex-mathml')
  const original = await math.innerHTML()
  const line = page.locator('main .underline-line')
  await expect(line).toHaveCount(0)
  await open.press('Enter')
  await expect(line).toBeVisible()
  await expect(open).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#read-formula p')).toContainText('divided by')
  await page.getByRole('button', { name: 'Next part' }).click()
  await expect(page.locator('#read-formula p')).toContainText('factor k')
  expect(await math.innerHTML()).toBe(original)
  await page.emulateMedia({ media: 'print' })
  await expect(line).toBeHidden()
  await expect(page.locator('.reader-tools')).toBeHidden()
  await expect(page.locator('main .equation')).toBeVisible()
  await page.emulateMedia({ media: 'screen' })
  await page.getByRole('button', { name: 'Check with numbers' }).click()
  await expect(page.locator('#read-formula p')).toContainText('three quarters')
  await expect(line).toHaveCount(0)
  await page.getByRole('button', { name: 'Finish walkthrough' }).click()
  await expect(open).toHaveAttribute('aria-expanded', 'false')
  await expect(open).toBeFocused()
  expect(await math.innerHTML()).toBe(original)
})

test('all 240 selections and 120 checks fit inside their lesson on a narrow phone', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(300_000)
  await page.setViewportSize({ width: 320, height: 750 })
  const oversize: string[] = []
  for (const l of lessons) {
    await page.goto('./#/lesson/' + l.id)
    await expect(page.locator('main h1')).toHaveText(l.title)
    await page.locator('.reader-toggle').click()
    const reader = page.locator('#read-formula')
    for (const [i, words] of [
      ...readings[l.id].parts.map((p) => p.words),
      readings[l.id].example,
    ].entries()) {
      if (i) await reader.locator('.reader-tabs button').nth(i).click()
      await expect(reader.locator('p')).toHaveText(words)
      await expect(page.locator('main .underline-line')).toHaveCount(i === 2 ? 0 : 1)
      const [width, extra] = await page.locator('.formula-reader .equation').evaluate(async (el) => {
        await document.fonts.ready
        return [document.documentElement.scrollWidth, el.scrollWidth - el.clientWidth]
      })
      expect.soft(width, l.id).toBe(320)
      if (extra > 1) oversize.push(l.id + '[' + i + '] +' + extra + 'px')
    }
  }
  expect(oversize).toEqual([])
})
