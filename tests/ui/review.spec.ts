import { test, expect } from '@playwright/test'
import { key } from '../../src/lib/progress.ts'
test('a correct calculation leaves a missed concept in the review queue', async ({ page }) => {
  await page.goto('./#/lesson/fractions')
  await page.getByRole('button', { name: 'Show solution' }).first().click()
  await page.getByLabel('Your answer').fill('5/4')
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.locator('.good')).toBeVisible()
  await page.goto('./#/practice/review')
  await expect(page.locator('.session')).toContainText('Concept check')
  await page.locator('label').filter({ hasText: '2/3' }).click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await page.getByRole('button', { name: 'See results' }).click()
  await expect(page.locator('.lede')).toContainText('1 of 1')
  const s = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), key)
  expect(s.done).toContain('fractions')
  expect(s.cards.fractions.retry).toBeUndefined()
})
