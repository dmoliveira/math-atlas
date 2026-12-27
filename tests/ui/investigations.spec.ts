import { test, expect } from '@playwright/test'
import { chapters } from '../../src/content/catalog.ts'
import { key } from '../../src/lib/progress.ts'
import type { Investigation } from '../../src/investigations/model.ts'

test('a learner compares methods in a lesson and continues from that step in the project', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto('./#/lesson/fractions')
  await page.getByRole('button', { name: 'Project', exact: true }).click()
  const step = page.locator('.single-step')
  await expect(step.locator('h3')).toHaveText('Measure the spare share')
  await step.locator('label').filter({ hasText: '15/18' }).click()
  await expect(step.locator('.warning')).toContainText('entire supply')
  await step.getByRole('textbox').fill('2/27')
  await step.getByRole('button', { name: 'Check Measure the spare share' }).click()
  await expect(step.locator('.correct')).toBeVisible()
  await expect(step.locator('.stage-solved')).toHaveCount(0)
  await step.locator('label').filter({ hasText: '15/16.2' }).click()
  await expect(step.locator('.stage-solved')).toBeVisible()
  await step.getByText('Explore all six steps').click()
  const guide = page.locator('.guided')
  await expect(guide.locator('.stage-heading')).toContainText('Step 4')
  await expect(guide.locator('.section-title')).toContainText('1 of 6 solved')
  await guide.getByRole('button', { name: 'Next step' }).click()
  await expect(guide.locator('.stage-heading')).toContainText('Step 5')
  await guide.locator('.stage-nav').getByRole('button', { name: 'Final question' }).click()
  await expect(guide.locator('.conclusion')).toBeVisible()
  await guide.locator('.conclusion').getByText('Worked answer', { exact: true }).click()
  await expect(guide.locator('.conclusion')).toContainText('1,242')
  const record = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), key)
  expect(record.investigations).toEqual(['fractions'])
  expect(record.done).toEqual([])
  expect(record.projects).toEqual([])
  expect(record.applied).toEqual([])
  expect(record.cards).toEqual({})
  await page.goto('./#/project/numbers')
  await expect(guide.locator('.stage-heading')).toContainText('Step 1')
  await page.goto('./#/progress')
  await expect(page.locator('.stats')).toContainText('1 of 120 investigation steps solved')
})

test('every project has six usable investigation steps and a final question on a phone', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(300000)
  await page.setViewportSize({ width: 320, height: 780 })
  for (const c of chapters) {
    const data: Investigation = (await import('../../src/investigations/' + c.id + '.ts')).default
    await page.goto('./#/project/' + c.id)
    const guide = page.locator('.guided')
    await expect(guide.locator('.stage-nav button')).toHaveCount(7)
    for (const [i, l] of c.lessons.entries()) {
      const stage = data.stages[l.id]
      const row = guide.locator('.stage-panel').nth(i)
      await guide.locator('.stage-nav button').nth(i).click()
      await expect(row).toBeVisible()
      await expect(row.locator('h3')).toHaveText(stage.task[0])
      await row.getByRole('radio', { name: stage.decision[1][0], exact: true }).press('Space')
      await expect(row.locator('.good')).toContainText(stage.decision[1][1])
      const input = row.getByRole('textbox')
      await input.fill(stage.task[4].toFixed(3))
      await input.press('Enter')
      await expect(row.locator('.stage-solved')).toBeVisible()
      await row.getByText('Worked answer', { exact: true }).click()
      await expect(row.locator('.solution-steps li')).toHaveCount(stage.task[3].length)
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), l.id).toBe(320)
    }
    await guide.locator('.stage-nav button').last().click()
    await expect(guide.locator('.conclusion h3')).toHaveText(data.conclusion[0])
    await expect(guide.locator('.section-title')).toContainText('6 of 6 solved')
    await guide.locator('.conclusion').getByText('Worked answer', { exact: true }).click()
    await expect(guide.locator('.conclusion .solution-steps li')).toHaveCount(data.conclusion[3].length)
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), c.id).toBe(320)
  }
})
