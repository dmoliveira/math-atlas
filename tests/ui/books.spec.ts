import { test, expect } from '@playwright/test'
import { chapters } from '../../src/content/catalog.ts'
import { chapterPages } from '../../src/book/pages.ts'
import { terms } from '../../src/content/paths.ts'
import { readFile } from 'node:fs/promises'

test('the library filters by study year and delivers a complete standalone file', async ({ page }) => {
  await page.goto('./#/books')
  await expect(page.locator('.book-row')).toHaveCount(chapters.length)
  await page.getByRole('button', { name: 'Year 4' }).click()
  await expect(page.locator('.book-read')).toHaveText(
    terms.slice(6).flatMap((t) => t.topics.map((c) => c.title)),
  )
  const get = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Save HTML for Random processes' }).click()
  const file = await get
  expect(file.suggestedFilename()).toBe('math-atlas-stochastic.html')
  const html = await readFile(await file.path(), 'utf8')
  expect(html).toContain('Poisson counts')
  expect(html).toContain('data:font/woff2')
  expect(html).not.toContain('<script')
})

test('every booklet works with scripts and the network disabled, with local answer links', async ({
  browser,
  browserName,
  request,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(180000)
  const context = await browser.newContext({
    javaScriptEnabled: false,
    offline: true,
    viewport: { width: 320, height: 850 },
  })
  const page = await context.newPage()
  const requests: string[] = []
  page.on('request', (req) => requests.push(req.url().slice(0, 60)))
  try {
    for (const c of chapters) {
      const response = await request.get('./books/' + c.id + '.html')
      expect(response.ok(), c.id).toBe(true)
      const html = await response.text()
      await response.dispose()
      await page.setContent(html)
      await page.evaluate(async () => {
        await document.fonts.ready
      })
      await expect(page.locator('h1')).toHaveText(c.title)
      await expect(page.locator('.page')).toHaveCount(chapterPages)
      await expect(page.locator('.diagram')).toHaveCount(24)
      await expect(page.locator('.case-state')).toHaveCount(18)
      await expect(page.locator('.cases:not(.case-key) li')).toHaveCount(6)
      await expect(page.locator('.case-key li')).toHaveCount(6)
      await expect(page.locator('.project-art')).toHaveCount(3)
      await expect(page.locator('.investigation .stage-answer')).toHaveCount(6)
      await expect(page.locator('.conclusion .stage-answer')).toHaveCount(1)
      await expect(page.locator('.idea .katex-mathml')).toHaveCount(6)
      await expect(page.locator('.method table')).toHaveCount(6)
      await expect(page.locator('.examples .worked-case')).toHaveCount(6)
      await expect(page.locator('.problems .practice-list > li')).toHaveCount(18)
      await expect(page.locator('.solutions .practice-list > li')).toHaveCount(18)
      await expect(page.locator('.answer')).toHaveCount(6)
      const issues = await page.evaluate(() => ({
        over: document.documentElement.scrollWidth - innerWidth,
        broken: [...document.querySelectorAll('a[href^="#"]')]
          .map((a) => a.getAttribute('href')!.slice(1))
          .filter((id) => !document.getElementById(id)),
        missing: document.querySelectorAll('script,.katex-error').length,
      }))
      expect(issues, c.id).toEqual({ over: 0, broken: [], missing: 0 })
    }
    expect(requests).toEqual([])
  } finally {
    await context.close()
  }
})
