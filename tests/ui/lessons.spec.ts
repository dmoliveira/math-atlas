import { test, expect } from '@playwright/test'
import { chapters } from '../../src/content/catalog.ts'
import { key } from '../../src/lib/progress.ts'
import type { ChapterText } from '../../src/lessons/text.ts'

test('a student can review a prerequisite, cover a column, solve and explain a problem', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 })
  await page.goto('./#/lesson/fractions/to-stochastic')
  const warmup = page.locator('.warmup')
  await warmup.locator('summary').press('Enter')
  await expect(warmup.locator('details p')).toContainText('1/4 = 3/12')
  const compare = page.locator('.comparison')
  await compare.getByRole('button', { name: 'Cover last column' }).click()
  await expect(compare.locator('.result-cell').first()).toBeHidden()
  await compare.getByRole('button', { name: 'Reveal last column' }).click()
  await expect(compare.locator('.result-cell').first()).toHaveText('5/12')
  await expect(page.locator('.worked-case .calculation .katex-mathml')).toHaveCount(3)
  await page.getByRole('button', { name: 'Problems', exact: true }).click()
  await expect(page.locator('.extra-practice')).toBeFocused()
  const problem = page.locator('.extra-problem').first()
  const answer = problem.getByRole('textbox')
  await answer.fill('1/0')
  await answer.press('Enter')
  await expect(problem.getByRole('status')).toContainText('Enter a number')
  await answer.fill('2/5')
  await answer.press('Enter')
  await expect(problem.getByRole('status')).toContainText('Try again')
  await problem.getByText('Hint', { exact: true }).click()
  await expect(problem.locator('details p')).toContainText('twenty-fourths')
  await answer.fill('29/24')
  await answer.press('Enter')
  await expect(problem.getByRole('status')).toContainText('Correct')
  await problem.getByText('Worked answer', { exact: true }).click()
  await expect(problem.locator('.solution-steps')).toContainText('29/24')
  await expect(page.locator('.extra-problem').last().getByRole('textbox')).toHaveCount(0)
  await expect(page.locator('.lesson-connection a')).toHaveAttribute(
    'href',
    '#/lesson/conditional/to-stochastic',
  )
  const state = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), key)
  expect(state.cards).toEqual({})
  expect(state.done).toEqual([])
})

test('a practice session can explain its current question without changing the scored attempt', async ({
  page,
}) => {
  await page.goto('./#/practice/numbers')
  const aid = page.locator('.study-aid')
  await expect(page.locator('.question')).toHaveCount(1)
  await aid.locator('summary').first().click()
  await expect(aid.locator('.worked-case')).toBeVisible()
  await expect(aid.locator('.extra-problem')).toHaveCount(3)
  await expect(aid.locator('.single-step .step-method')).toBeVisible()
  await aid.locator('.extra-problem').last().getByText('Worked answer').click()
  await expect(aid.locator('.extra-problem').last().locator('.solution-steps')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Next question' })).toHaveCount(0)
  await aid.locator('summary').first().click()
  await page.getByRole('button', { name: 'Show solution', exact: true }).click()
  await page.getByRole('button', { name: 'Next question' }).click()
  await expect(aid).toHaveJSProperty('open', false)
  await expect(page.locator('.section-title')).toContainText('2 / 12')
  const cards = await page.evaluate((k) => Object.values(JSON.parse(localStorage.getItem(k)!).cards), key)
  expect(cards).toHaveLength(1)
  expect(cards[0]).toMatchObject({ attempts: 1, correct: 0 })
})

test('every expanded lesson and calculation fits a narrow phone and each answer works', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(300000)
  await page.setViewportSize({ width: 320, height: 784 })
  for (const c of chapters) {
    const texts: ChapterText = (await import('../../src/lessons/' + c.id + '.ts')).default
    for (const lesson of c.lessons) {
      const t = texts[lesson.id]
      await page.goto('./#/lesson/' + lesson.id)
      await expect(page.locator('.warmup > p')).toContainText(t.goal)
      await expect(page.locator('.comparison tbody tr')).toHaveCount(t.comparison.rows.length)
      await expect(page.locator('.worked-case h2')).toHaveText(t.example.title)
      await expect(page.locator('.extra-problem')).toHaveCount(3)
      const problems = await page.evaluate(async () => {
        await document.fonts.ready
        const nodes = Array.from(
          document.querySelectorAll<HTMLElement>(
            '.comparison th,.comparison td,.calculation,.extra-problem,.warmup,.reading-nav button',
          ),
        )
        const errors = nodes
          .filter((el) => el.scrollWidth - el.clientWidth > 1)
          .map((el) => el.textContent)
        if (document.documentElement.scrollWidth > innerWidth + 1) errors.push('overflow')
        return errors
      })
      expect.soft(problems, lesson.id).toEqual([])
      for (const [i, exercise] of t.exercises.entries()) {
        const row = page.locator('.extra-problem').nth(i)
        if (exercise[4] !== undefined) {
          await row.getByRole('textbox').fill(exercise[4].toFixed(3))
          await row.getByRole('textbox').press('Enter')
          await expect(row.getByRole('status')).toContainText('Correct')
        }
        await row
          .locator('details')
          .last()
          .evaluate((el: HTMLDetailsElement) => {
            el.open = true
          })
        await expect(row.locator('.solution-steps li')).toHaveCount(exercise[3].length)
      }
    }
  }
})
