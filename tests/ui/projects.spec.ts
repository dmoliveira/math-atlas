import { test, expect } from '@playwright/test'
import { chapters } from '../../src/content/catalog.ts'
import { key } from '../../src/lib/progress.ts'
import type { ChapterTasks } from '../../src/applications/task.ts'

test('project problem carries credit from a lesson, without granting a lesson or project completion', async ({
  page,
}) => {
  test.setTimeout(90_000)
  await page.goto('./#/lesson/fractions')
  const task = page.locator('.lesson-application')
  await task.locator('summary').press('Enter')
  const input = task.getByRole('textbox')
  await input.fill('1/0')
  await input.press('Enter')
  await expect(task.locator('.warning')).toContainText('nonzero denominator')
  await input.fill('6')
  await input.press('Enter')
  await expect(task.locator('.warning')).toContainText('three equal sections')
  await task.getByText('Show reasoning').click()
  await expect(task.locator('.feedback')).toContainText('12 litres')
  await expect(task.locator('.problem-solved')).toHaveCount(0)
  await task.getByRole('button', { name: 'Try again' }).click()
  await expect(input).toBeFocused()
  await input.fill('24/2')
  await input.press('Enter')
  await expect(task.locator('.problem-solved')).toHaveCount(1)
  await expect(task.locator('.good')).toContainText('Correct.')
  await task.getByRole('link').click()
  await expect(page.locator('h1')).toHaveText('Pack a field kit')
  await expect(page.locator('.project-practice')).toContainText('1 / 6 solved')
  await expect(page.locator('.application').nth(3).locator('.problem-solved')).toHaveCount(1)
  await page.getByRole('button', { name: 'Bookmark', exact: true }).click()
  await page.locator('.notes summary').click()
  await page.locator('.notes textarea').fill('Hold back one bottle in three.')
  await page.reload()
  await expect(page.locator('.notes summary')).toContainText('characters')
  const record = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), key)
  expect(record.applied).toEqual(['fractions'])
  expect(record.projects).toEqual([])
  expect(record.done).toEqual([])
  expect(record.cards).toEqual({})
  await page.getByLabel('Bookmarks and notes').click()
  await page.getByRole('button', { name: 'Projects', exact: true }).click()
  await expect(page.locator('.listing').last()).toContainText('Hold back one bottle')
  await page.locator('.listing a').first().click()
  await page.getByRole('button', { name: 'Mark project complete' }).click()
  await page.getByRole('link', { name: 'All projects' }).click()
  await page.getByLabel('Project status').selectOption('complete')
  await expect(page.locator('.project-card')).toHaveCount(1)
  await page.getByLabel('Project status').selectOption('saved')
  await expect(page.locator('.project-card')).toContainText('Pack a field kit')
  await page.getByLabel('Project level').selectOption('Advanced')
  await expect(page.locator('.project-count')).toContainText('0 projects')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(page.locator('.project-card')).toHaveCount(chapters.length)
  await page.getByRole('searchbox').fill('phasors')
  await expect(page.locator('.project-card')).toContainText('Calibrate two rotating stages')
})

test('all 120 applied questions can be answered and revisited on a narrow screen', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(300_000)
  await page.setViewportSize({ width: 320, height: 830 })
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('./#/projects')
  await expect(page.locator('.project-art[data-scene]')).toHaveCount(20)
  for (const c of chapters) {
    const examples: ChapterTasks = (await import('../../src/applications/' + c.id + '.ts')).default
    await page.goto('./#/project/' + c.id)
    await expect(page.locator('h1')).toHaveText(c.project[0])
    await expect(page.locator('.project-art')).toHaveAttribute('data-scene', c.id)
    await expect(page.locator('.application')).toHaveCount(6)
    for (const [index, l] of c.lessons.entries()) {
      const example = examples[l.id]
      const section = page.locator('.application').nth(index)
      await expect(section.locator('summary')).toContainText(example.title)
      await section.locator('summary').press('Enter')
      await expect(section.locator('.problem-body')).toContainText(example.question)
      const input = section.locator('input')
      await input.fill(example.answer.toFixed(3))
      expect(await page.evaluate(() => document.documentElement.scrollWidth), l.id).toBeLessThanOrEqual(
        320,
      )
      await input.press('Enter')
      await expect(section.locator('.good')).toContainText(example.solution)
      await expect(section.locator('a')).toHaveAttribute('href', '#/lesson/' + l.id)
      expect(await page.evaluate(() => document.documentElement.scrollWidth), l.id).toBeLessThanOrEqual(
        320,
      )
      await section.locator('summary').press('Enter')
    }
    await expect(page.locator('.project-practice')).toContainText('6 / 6 solved')
  }
  await page.goto('./#/progress')
  await expect(page.locator('.stats')).toContainText('120 of 120 project problems solved')
  await page.reload()
  await expect(page.locator('.stats')).toContainText('120 of 120 project problems solved')
  expect(errors).toEqual([])
})
