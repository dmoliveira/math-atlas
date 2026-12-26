import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { AxeBuilder } from '@axe-core/playwright'
import { challenges } from '../../src/challenges/index.ts'
import { lessons } from '../../src/content/catalog.ts'
import { key } from '../../src/lib/progress.ts'

test('a diagram can be enlarged, changed, exported and used for a visual challenge', async ({
  page,
  browserName,
}) => {
  await page.goto('./#/lesson/fractions')
  const btn = (name: string) => page.getByRole('button', { name, exact: true })
  const dial = page.locator('#visual-value')
  await dial.press('ArrowRight')
  await btn('Enlarge figure').click()
  const dialog = page.getByRole('dialog', { name: 'Enlarged figure' })
  await expect(dialog).toBeVisible()
  await expect(dialog.getByRole('slider')).toHaveValue('3')
  await dialog.getByRole('slider').press('ArrowRight')
  await expect(dialog.locator('strong')).toHaveText('2/3 = 8/12')
  await btn('Zoom in').click()
  await expect
    .poll(() => dialog.locator('.zoom-canvas').evaluate((el) => el.scrollWidth > el.clientWidth))
    .toBe(true)
  await btn('Fit figure').click()
  if (browserName === 'chromium') {
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    expect(
      result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => v.id),
    ).toEqual([])
  }
  const file = page.waitForEvent('download')
  await btn('Save diagram').click()
  const download = await file
  expect(download.suggestedFilename()).toBe('math-atlas-fractions-4.svg')
  const image = await readFile(await download.path(), 'utf8')
  expect(image).not.toMatch(/<script|<image|href=|NaN|Infinity/)
  expect(image).toContain('2/3 = 8/12')
  expect(image).toContain('width="1040"')
  expect(image).toContain('height="480"')
  expect(
    await page.evaluate(
      (svg) => new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement.localName,
      image,
    ),
  ).toBe('svg')
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(dial).toHaveValue('4')
  await page.locator('main a[href="#/challenge/fractions"]').click()
  const control = page.locator('#challenge-dial')
  await expect(control).toHaveValue('2')
  await btn('Check diagram').click()
  await expect(page.locator('.task-hint')).toBeVisible()
  await btn('Show solution').click()
  await expect(page.locator('.task-response')).toContainText('Worked solution')
  await expect(control).toHaveValue('4')
  await expect(page.locator('.task-badge')).toHaveCount(0)
  await btn('Try again').click()
  await btn('Increase setting').click()
  await btn('Increase setting').click()
  await btn('Check diagram').click()
  await expect(page.locator('.task-badge')).toHaveText('Solved')
  await page.reload()
  await expect(page.locator('.task-badge')).toHaveText('Solved')
  const snapshot = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), key)
  expect(snapshot.figures).toEqual(['fractions'])
  expect(snapshot.cards).toEqual({})
  expect(snapshot.done).toEqual([])
  await page.getByRole('link', { name: 'More in this topic' }).click()
  await btn('Solved').click()
  await expect(page.locator('.task-gallery article')).toHaveCount(1)
  await expect(page.locator('.task-gallery')).toContainText('Cut the same bar')
  await page.locator('main select').selectOption('graphs')
  await expect(page.locator('main a.btn.primary')).toHaveAttribute('href', '#/challenge/counting')
  await expect(page.locator('.task-gallery article')).toHaveCount(6)
})

test('all 120 interactive targets can be solved in sequence on a 320 px phone', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(300_000)
  await page.setViewportSize({ width: 320, height: 730 })
  await page.goto('./#/practice')
  await page.locator('main a[href="#/challenges"]').click()
  await expect(page.locator('.task-gallery .lab-tile')).toHaveCount(6)
  await page.locator('main a.btn.primary').click()
  for (const [i, l] of lessons.entries()) {
    await expect(page.locator('main h1')).toHaveText(l.title)
    const challenge = challenges[l.id]
    await expect(page.locator('.task-prompt')).toHaveText(challenge.prompt)
    await expect(page.locator('.study-figure svg.sketch')).toBeVisible()
    // Set a native range input, then send its ordinary input event to React.
    await page.locator('#challenge-dial').evaluate((el, v) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, String(v))
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }, challenge.solutions.at(-1)!)
    await page.locator('.task-check .btn.primary').click()
    await expect(page.locator('.task-response')).toContainText(challenge.why)
    await expect(page.locator('.task-badge')).toBeVisible()
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), l.id).toBe(320)
    const next = page.locator('.task-check a')
    await expect(next).toHaveAttribute(
      'href',
      i === lessons.length - 1 ? '#/progress' : '#/challenge/' + lessons[i + 1].id,
    )
    await next.click()
  }
  await expect(page.locator('main a[href="#/challenges"]')).toHaveText(
    '120 of 120 figure challenges solved',
  )
  await page.reload()
  await expect(page.locator('main a[href="#/challenges"]')).toHaveText(
    '120 of 120 figure challenges solved',
  )
})
