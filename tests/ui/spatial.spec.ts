import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { models } from '../../src/spatial/catalog.ts'

test('carry a fraction into space, drag it and share an exact camera angle', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }))
  await page.goto('./#/lesson/fractions')
  await page.locator('#visual-value').press('ArrowRight')
  await page.getByRole('link', { name: 'Open in 3D' }).click()
  const value = page.locator('#model-value')
  await expect(value).toHaveValue('3')
  const result = page.locator('.spatial-result strong')
  await expect(result).toHaveText('2/3 = 6/9')
  const btn = (name: string) => page.getByRole('button', { name, exact: true })
  await btn('Front').click()
  await expect(btn('Front')).toHaveAttribute('aria-pressed', 'true')
  await btn('Top').click()
  await expect(btn('Top')).toHaveAttribute('aria-pressed', 'true')
  const orbit = page.locator('.orbit')
  const previous = await orbit.innerHTML()
  const box = (await orbit.boundingBox())!
  await page.mouse.move(box.x + 90, box.y + 60)
  await page.mouse.down()
  await page.mouse.move(box.x + 190, box.y + 160, { steps: 5 })
  await page.mouse.up()
  expect(await orbit.innerHTML()).not.toBe(previous)
  await expect(result).toHaveText('2/3 = 6/9')
  await page.locator('.camera-tools summary').click()
  const yaw = page.getByRole('slider', { name: 'Camera rotation' })
  const tilt = page.getByRole('slider', { name: 'Camera tilt' })
  await expect(yaw).toHaveValue('65')
  await expect(tilt).toHaveValue('52')
  await yaw.press('ArrowLeft')
  await tilt.press('ArrowUp')
  await value.press('ArrowRight')
  await expect(result).toHaveText('2/3 = 8/12')
  await btn('Copy view link').click()
  const href = await page.getByRole('textbox', { name: 'View link' }).inputValue()
  expect(href).toMatch(/#\/model\/fractions\/v=4,64,53$/)
  await page.goto(href)
  await expect(value).toHaveValue('4')
  await page.locator('.camera-tools summary').click()
  await expect(yaw).toHaveValue('64')
  await expect(tilt).toHaveValue('53')
  await btn('Reset 3D model').click()
  await expect(value).toHaveValue('2')
  await expect(btn('Angled')).toHaveAttribute('aria-pressed', 'true')
  await page.locator('.spatial-reading summary').click()
  await expect(page.locator('.spatial-reading details p')).toContainText('same length')
  await btn('Bookmark').click()
  await page.locator('.notes summary').click()
  await page.locator('.notes textarea').fill('My 3D observation')
  const file = page.waitForEvent('download')
  await btn('Save diagram').click()
  const saved = await file
  expect(saved.suggestedFilename()).toBe('math-atlas-fractions-2.svg')
  const svg = await readFile(await saved.path(), 'utf8')
  expect(svg).not.toMatch(/My 3D observation|href=|<script|<image/)
  const check = await page.evaluate((input) => {
    const doc = new DOMParser().parseFromString(input, 'image/svg+xml')
    return [
      doc.documentElement.tagName,
      doc.querySelector('title')?.textContent,
      doc.querySelectorAll('polygon').length,
    ]
  }, svg)
  expect(check[0]).toBe('svg')
  expect(check[1]).toContain('Pieces per third 2')
  expect(check[2]).toBeGreaterThan(6)
  await page.getByRole('link', { name: 'Read the lesson' }).click()
  await expect(page.locator('.notes textarea')).toHaveValue('My 3D observation')
  await page.goto('./#/saved')
  await page.reload()
  await btn('3D models').click()
  await page.locator('main a[href="#/model/fractions"]').click()
  await expect(btn('Remove bookmark')).toHaveAttribute('aria-pressed', 'true')
})

test('the gallery and 3D lab filter lead to all paired models at phone width', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 320, height: 760 })
  await page.goto('./#/labs')
  await page.getByRole('button', { name: '3D', exact: true }).click()
  await expect(page.locator('.spatial-grid article')).toHaveCount(models.length)
  await page.locator('main a[href="#/models"]').click()
  await expect(page.locator('.spatial-grid a')).toHaveCount(models.length)
  await page.locator('.spatial-grid a').first().click()
  for (const [i, m] of models.entries()) {
    await expect(page.locator('main h1')).toHaveText(m.title)
    await expect(page.locator('.orbit svg')).toBeVisible()
    await page.locator('.camera-tools summary').click()
    await page.locator('.spatial-reading summary').click()
    for (const [j, v] of m.values.entries()) {
      await page.locator('.model-presets button').nth(j).click()
      await expect(page.locator('#model-value')).toHaveValue(String(v))
      await expect(page.locator('.orbit svg')).toHaveAttribute('aria-label', new RegExp(m.title))
      await expect(page.locator('.spatial-result strong')).not.toBeEmpty()
      await expect(page.locator('.spatial-reading')).not.toContainText(/undefined|NaN|Infinity/)
      const width = await page.evaluate(() => document.documentElement.scrollWidth)
      expect.soft(width, m.id + ' at ' + v).toBeLessThanOrEqual(320)
    }
    await page.locator('.model-actions a').click()
    if (i === models.length - 1) await expect(page).toHaveURL(/#\/models$/)
  }
})
