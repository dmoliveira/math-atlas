import { test, expect } from '@playwright/test'
import { chapters, getChapter } from '../../src/content/catalog.ts'
import { routeTo } from '../../src/content/routes.ts'
import { key } from '../../src/lib/progress.ts'

test('topic map follows a prerequisite, remembers a goal and skips unrelated topics', async ({
  page,
}) => {
  await page.goto('./#/map/control')
  const info = page.locator('.map-info h2')
  await expect(info).toHaveText(getChapter('control')!.title)
  await expect(page.locator('.map-stop')).toHaveCount(11)
  await expect(page.locator('#stop-numbers')).toHaveAccessibleName(/01\s+Arithmetic\s+Up next/)
  await expect(page.locator('#stop-numbers')).toHaveAccessibleDescription(/Numbers & arithmetic, 0 of 6/)
  await page.locator('#stop-signals').press('Space')
  await expect(info).toHaveText(getChapter('signals')!.title)
  await expect(page.locator('.map-stop.direct')).toHaveCount(3)
  await page.locator('.map-why button').filter({ hasText: 'Complex numbers' }).click()
  await expect(info).toHaveText(getChapter('complex')!.title)
  await expect(page.locator('#stop-complex')).toBeFocused()
  await page.getByRole('button', { name: 'Show destination' }).click()
  await expect(info).toHaveText(getChapter('control')!.title)
  await page.getByRole('combobox').selectOption('algorithms')
  await expect(page).toHaveURL(/#\/map\/algorithms$/)
  await expect(page.locator('.map-caption')).toContainText('36 lessons')
  await page.getByRole('link', { name: 'Start route' }).click()
  await expect(page).toHaveURL(/#\/lesson\/place-value\/to-algorithms$/)
  await page.getByRole('button', { name: 'Mark complete' }).click()
  await expect
    .poll(() => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).path, key))
    .toBe('to-algorithms')
  await page.goto('./#/map')
  await page.reload()
  await expect(page.getByRole('combobox')).toHaveValue('algorithms')
  await expect(page.locator('.map-caption')).toContainText('1 completed')
  await expect(page.getByRole('link', { name: 'Continue route' })).toHaveAttribute(
    'href',
    '#/lesson/' + getChapter('numbers')!.lessons[1].id + '/to-algorithms',
  )
  await page.goto('./#/lesson/quadratics/to-algorithms')
  await page.locator('.lesson-footer a').last().click()
  await expect(page).toHaveURL(/#\/lesson\/mapping\/to-algorithms$/)
  await page.goto('./#/chapter/algorithms')
  await page.getByRole('link', { name: /Map a route here/ }).click()
  await expect(info).toHaveText(getChapter('algorithms')!.title)
  await page.setViewportSize({ width: 320, height: 715 })
  await page.locator('#stop-functions').click()
  await expect(page.locator('#stop-functions')).toBeInViewport()
  await expect(info).toHaveText(getChapter('functions')!.title)
  await page.locator('.map-why button').click()
  await expect(page.locator('#stop-algebra')).toBeFocused()
  await expect(page.locator('#stop-algebra')).toBeInViewport()
  await page.getByRole('link', { name: 'Open chapter' }).click()
  await expect(page).toHaveURL(/#\/chapter\/algebra\/to-algorithms$/)
  await page.goto('./#/map/numbers')
  await expect(page.locator('.short-route a')).toHaveCount(6)
  await page.locator('.short-route a').nth(3).click()
  await expect(page).toHaveURL(/#\/lesson\/fractions\/to-numbers$/)
  await page.goto('./#/map/missing')
  await expect(page.locator('h1')).toHaveText('Page not found')
})

test('all topic maps fit narrow screens and print a legible checklist', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(120000)
  await page.goto('./#/map/numbers')
  for (const width of [320, 1050, 1370]) {
    await page.setViewportSize({ width, height: 800 })
    for (const chapter of chapters) {
      const label = width + ' ' + chapter.id
      const route = routeTo(chapter)
      await page.getByRole('combobox').selectOption(chapter.id)
      await expect(page.locator('.map-info h2')).toHaveText(chapter.title)
      await expect(page.locator('.map-stop')).toHaveCount(route.topics.length)
      await page.evaluate(() => document.fonts.ready)
      const problems = await page.evaluate(() => {
        const pairs = Array.from(document.querySelectorAll<HTMLElement>('.map-stop,.short-route a span'))
        return pairs
          .filter((el) => {
            const inner = el.querySelector('.stop-title')?.getBoundingClientRect()
            const outer = el.getBoundingClientRect()
            return (
              el.scrollWidth > el.clientWidth + 1 ||
              (inner ? inner.bottom > outer.bottom + 1 || inner.top < outer.top - 1 : outer.height > 22)
            )
          })
          .map((el) => el.innerText)
          .concat(document.documentElement.scrollWidth > innerWidth + 1 ? ['page overflow'] : [])
      })
      expect.soft(problems, label).toEqual([])
    }
  }
  await page.emulateMedia({ media: 'print' })
  for (const id of ['numbers', 'control', 'stochastic']) {
    await page.goto('./#/map/' + id)
    await expect(page.locator('.map-print h2')).toHaveText(routeTo(getChapter(id)!).title)
    await expect(page.locator('.map-print li')).toHaveCount(routeTo(getChapter(id)!).topics.length)
    await expect(page.locator('.map-columns')).toBeHidden()
    const pdf = await page.pdf({ format: 'A4' })
    expect(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g), id).toHaveLength(1)
  }
})

test('a goal survives study detours while an unrelated lesson opens on its own', async ({ page }) => {
  await page.goto('./#/lesson/fractions/to-algorithms')
  await page.getByRole('button', { name: 'Bookmark', exact: true }).click()
  await page.getByRole('button', { name: 'Mark complete' }).click()
  await page.goto('./#/progress')
  await expect(page.locator('.study-path')).toHaveAttribute('href', '#/map/algorithms')
  await expect(page.locator('.study-path')).toContainText('1 of 36 lessons')
  await expect(page.locator('.study-path progress')).toHaveAttribute('value', '1')
  const fraction = '#/lesson/fractions/to-algorithms'
  for (const location of [
    'reference/numbers',
    'saved',
    'project/numbers',
    'sheet/numbers/1',
    'challenge/fractions',
  ]) {
    await page.goto('./#/' + location)
    await expect(page.locator('main a[href="' + fraction + '"]').first(), location).toBeAttached()
  }
  await page.goto('./#/lab/numbers')
  await expect(page.locator('.crumbs a[href="#/chapter/numbers/to-algorithms"]')).toHaveCount(1)
  await page.goto('./#/reference/numbers')
  await page.locator('.formula-card a[href="' + fraction + '"]').click()
  await expect(page).toHaveURL(/#\/lesson\/fractions\/to-algorithms$/)
  await page.keyboard.press('/')
  await page
    .getByRole('dialog', { name: 'Search the atlas' })
    .getByRole('searchbox')
    .fill('factoring quadratics')
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/lesson\/quadratics\/to-algorithms$/)
  await page.goto('./#/reference/geometry')
  await page.locator('.formula-card h3 a').first().click()
  await expect(page).toHaveURL(/#\/lesson\/angles$/)
  await expect.poll(() => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).path, key)).toBe('')
})

test('search opened during a lesson change stays open only on that lesson', async ({ page }) => {
  await page.goto('./#/reference/numbers')
  await expect(page.locator('.formula-card').first()).toBeVisible()
  // Dispatch in the same task so the browser has the new URL and the reader
  // has not yet received its hashchange event. Avoid depending on machine speed.
  await page.evaluate(() => {
    location.hash = '#/lesson/fractions'
    window.dispatchEvent(new KeyboardEvent('keydown', { key: '/', bubbles: true, cancelable: true }))
  })
  await expect(page.locator('#visual-value')).toBeAttached()
  const search = page.getByRole('dialog', { name: 'Search the atlas' }).getByRole('searchbox')
  await expect(search).toBeFocused()
  await search.fill('quadratics')
  await expect(page.getByRole('dialog').getByRole('link').first()).toContainText('Factoring quadratics')
  await page.goto('./#/progress')
  await expect(page.locator('h1')).toHaveText('My progress')
  await expect(search).toHaveCount(0)
  await page.keyboard.press('/')
  await expect(search).toHaveValue('')
  await page.keyboard.press('Escape')
  await expect(search).toHaveCount(0)
})
