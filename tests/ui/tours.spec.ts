import { test, expect } from '@playwright/test'

// Range requests and decoder startup on a cold public URL can take several seconds.
const start = { timeout: 25_000 }
test.setTimeout(90_000)

test('read the three states silently and resume the spoken explanation at a selected step', async ({
  page,
}) => {
  const requests: string[] = []
  page.on('request', (request) => {
    if (request.url().includes('/tours/') && request.url().includes('.mp3')) requests.push(request.url())
  })
  await page.setViewportSize({ width: 320, height: 760 })
  await page.goto('./#/lesson/fractions')
  const area = page.getByRole('group', { name: 'Guided figure' })
  const button = (name: string) => area.getByRole('button', { name, exact: true })
  const control = page.locator('#visual-value')
  const audio = area.locator('audio')
  await button('Read steps').click()
  await expect(control).toHaveValue('1')
  await expect(area.locator('p')).toContainText('same length')
  await button('Step 3').click()
  await expect(control).toHaveValue('3')
  await expect(area.locator('p')).toContainText('Six ninths')
  await expect(button('Step 3')).toHaveAttribute('aria-pressed', 'true')
  await button('Step 2').click()
  await expect(control).toHaveValue('2')
  expect(requests).toHaveLength(0)
  await area.getByLabel('Tour speed').selectOption('1.5')
  await button('Play tour').click()
  await expect(button('Pause tour')).toBeVisible()
  await expect
    .poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime), start)
    .toBeGreaterThan(6.82)
  expect(await audio.evaluate((el: HTMLAudioElement) => el.playbackRate)).toBe(1.5)
  await expect(control).toHaveValue('2')
  await audio.evaluate((el: HTMLAudioElement) => {
    el.currentTime = 13.3
  })
  await expect(control).toHaveValue('3')
  await expect(area.locator('p')).toContainText('Six ninths')
  await button('Pause tour').click()
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true)
  await button('Play tour').click()
  await expect(button('Pause tour')).toBeVisible()
  await control.press('ArrowLeft')
  await expect(control).toHaveValue('2')
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true)
  await expect(button('Read steps')).toHaveAttribute('aria-expanded', 'false')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('introduction, narrated tour and automatic figure controls respect a learner taking over', async ({
  page,
}) => {
  await page.goto('./#/lesson/place-value')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const intro = page.locator('.listen audio')
  const audio = page.locator('.figure-tour audio')
  await button('Play introduction').click()
  await expect
    .poll(() => intro.evaluate((el: HTMLAudioElement) => el.currentTime), start)
    .toBeGreaterThan(0)
  await button('Explain figure').click()
  await expect
    .poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime), start)
    .toBeGreaterThan(0)
  expect(await intro.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true)
  await button('Play introduction').click()
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true)
  await button('Play tour').click()
  await expect(button('Pause tour')).toBeVisible()
  await button('Play figure').click()
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true)
  await button('Read steps').click()
  await expect(button('Play figure')).toBeVisible()
  await button('Step 3').click()
  await button('Play tour').click()
  await expect
    .poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime), start)
    .toBeGreaterThan(12.27)
  await audio.evaluate((el: HTMLAudioElement) => {
    el.currentTime = el.duration - 0.2
  })
  await button('Replay tour').click()
  await expect(page.locator('#visual-value')).toHaveValue('2')
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime), start).toBeLessThan(3)
  await button('Reset figure').click()
  await expect(button('Read steps')).toBeVisible()
  await expect.poll(() => audio.evaluate((el: HTMLAudioElement) => el.paused)).toBe(true)
})

test('a missing recording still leaves the diagram and step captions available', async ({ page }) => {
  await page.route('**/tours/fractions.mp3', (route) => route.abort())
  await page.goto('./#/lesson/fractions')
  await page.getByRole('button', { name: 'Explain figure' }).click()
  await expect(page.locator('.figure-tour')).toContainText('Audio unavailable')
  await page.getByRole('button', { name: 'Step 3', exact: true }).click()
  await expect(page.locator('#visual-value')).toHaveValue('3')
  await expect(page.locator('#tour-steps p')).toContainText('Six ninths')
})
