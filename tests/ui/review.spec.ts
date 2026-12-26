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

test('coaching follows the selected distractor through retries and a review session', async ({
  page,
}) => {
  await page.goto('./#/lesson/fractions')
  const concept = page.locator('.question').first()
  await concept.locator('label').filter({ hasText: '3/5' }).click()
  await concept.getByText('Check answer').click()
  await expect(concept.locator('.warning')).toContainText('Cross-multiply')
  await concept.locator('label').filter({ hasText: '4/3' }).click()
  await concept.getByText('Check answer').click()
  await expect(concept.locator('.warning')).toContainText('more than a whole')
  await expect(concept.locator('.warning')).not.toContainText('Cross-multiply')
  await page.goto('./#/practice/review')
  await page.locator('.session label').filter({ hasText: '3/5' }).click()
  await page.getByRole('button', { name: 'Check answer' }).click()
  await expect(page.locator('.warning')).toContainText('Cross-multiply')
})

test('placement explains the selected error without updating the study record', async ({ page }) => {
  await page.goto('./#/level')
  await page.getByRole('button', { name: '3/5', exact: true }).click()
  for (let i = 1; i < 8; i++)
    await page.getByRole('button', { name: 'I’m not sure', exact: true }).click()
  await expect(page.locator('.review-line').first()).toContainText('Cross-multiply')
  await expect(page.locator('.review-line').last()).toContainText('You flagged this for review.')
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBeNull()
})
