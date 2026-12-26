import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { snippet } from '../../src/lib/snippet.ts'

test('a live JavaScript example follows the sliders, compares cases and downloads intact', async ({
  page,
}) => {
  await page.goto('./#/lab/signals/v=7,10,1')
  const summary = page.locator('.code-walk > summary')
  await summary.press('Enter')
  const code = page.locator('.program pre code')
  await expect(code).toContainText('sampleWave(7, 10)')
  await expect(page.locator('.console dd')).toHaveText(['5', '3'])
  await page.getByRole('button', { name: '20 Hz rate' }).click()
  await expect(page.getByRole('slider', { name: 'Sample rate (Hz)' })).toHaveValue('20')
  await expect(page.locator('.console dd')).toHaveText(['10', '7'])
  await expect(page.locator('.measurements')).toContainText('Above 2f')
  await page.locator('.predict summary').press('Enter')
  await expect(page.locator('.predict p')).toContainText('Nyquist')
  await page.getByRole('slider', { name: 'Signal (Hz)' }).press('ArrowRight')
  await expect(page.locator('.console dd')).toHaveText(['10', '7.5'])
  const raw = await readFile('src/examples/signals.js', 'utf8')
  const { source } = snippet(raw, [7.5, 20, 1])
  expect(await code.textContent()).toEqual(source)
  const pending = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download .mjs' }).click()
  const file = await pending
  expect(file.suggestedFilename()).toBe('math-atlas-signals.mjs')
  expect(await readFile(await file.path(), 'utf8')).toBe(source)
  await page.getByRole('button', { name: 'Back to the graph' }).click()
  await expect(page.getByRole('button', { name: 'Explore', exact: true })).toBeFocused()
  await page.getByRole('button', { name: 'Guided steps' }).click()
  await expect(page.locator('.program pre code')).not.toContainText('sampleWave(7.5, 20)')
  await summary.click()
  await expect(page.locator('.program')).toHaveCount(0)
})

test('a blocked clipboard keeps a selectable copy of the exact example', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      get() {
        return undefined
      },
    })
  })
  await page.goto('./#/lab/numbers')
  await page.locator('.code-walk > summary').click()
  await page.getByRole('button', { name: 'Copy code' }).click()
  const box = page.getByRole('textbox', { name: 'Copy the selected program' })
  await expect(box).toBeFocused()
  expect(await box.inputValue()).toBe(await page.locator('.program pre code').textContent())
})
