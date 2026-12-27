import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { AxeBuilder } from '@axe-core/playwright'
import { lessons, chapters } from '../../src/content/catalog.ts'
import { diagnostic } from '../../src/content/paths.ts'
import { key } from '../../src/lib/progress.ts'
import { films } from '../../src/content/films.ts'

async function open(page: Page, route = '') {
  await page.goto('./#/' + route)
  await expect(page.locator('main h1')).toBeVisible()
  await expect(page.locator('main h1')).not.toHaveText('Page not found')
}
const click = (p: Page, name: string) => p.getByRole('button', { name, exact: true }).click()
async function noOverflow(page: Page, label: string) {
  await page.evaluate(() => document.fonts.ready)
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
    label,
  ).toBeLessThanOrEqual(1)
}

test('a learner finds a topic, retries, completes, annotates and resumes', async ({ page }) => {
  await open(page)
  await page.keyboard.press('/')
  await page.getByRole('searchbox').fill('fractions')
  await page.keyboard.press('Enter')
  await expect(page.locator('h1')).toHaveText('Fractions & equivalence')
  await expect(page.locator('.formula-reader .katex-mathml')).toHaveCount(1)
  await click(page, 'Bookmark')
  await page.locator('.notes summary').click()
  await page
    .getByRole('textbox', { name: /What clicked/ })
    .fill('A whole does not change when I subdivide it.')
  const concept = page.locator('.question').first()
  await concept.locator('label').filter({ hasText: '3/5' }).click()
  await concept.getByText('Check answer').click()
  await expect(concept.locator('.warning')).toBeVisible()
  await concept.locator('label').filter({ hasText: '2/3' }).click()
  await concept.getByText('Check answer').click()
  await expect(concept.locator('.good')).toBeVisible()
  await click(page, 'Hint')
  await expect(page.locator('.hint')).toBeVisible()
  await page.getByLabel('Your answer').fill('1/0')
  await click(page, 'Check answer')
  await expect(page.locator('.warning')).toContainText('nonzero')
  await page.getByLabel('Your answer').fill('5/4')
  await click(page, 'Check answer')
  await expect(page.getByRole('button', { name: 'Lesson complete' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.reload()
  await expect(page.locator('.notes summary')).toContainText('characters')
  await expect(page.getByRole('button', { name: 'Remove bookmark' })).toBeVisible()
  await page.getByLabel('Bookmarks and notes').click()
  await expect(page.locator('.listing').last()).toContainText('subdivide')
  await page.locator('header .logo').click()
  await page.getByRole('link', { name: 'Resume learning' }).click()
  await expect(page.locator('h1')).toHaveText('Ratios, rates & units')
})
test('placement suggests the first missed topic without writing progress', async ({ page }) => {
  await open(page, 'level')
  for (const [i, l] of diagnostic.entries()) await click(page, i === 2 ? 'I’m not sure' : l.check[1])
  await expect(page.locator('h1')).toContainText('sine, cosine & tangent')
  await expect(page.locator('.lede')).toContainText('7 of 8')
  expect(await page.evaluate((k) => localStorage.getItem(k), key)).toBeNull()
})
test('bookmark, backup, preview, cancel and import with validation', async ({ page }) => {
  await open(page, 'chapter/linear')
  await page.locator('.tools .save').click()
  await open(page, 'progress')
  await page.locator('.week').locator('..').getByRole('combobox').selectOption('5')
  const downloadPromise = page.waitForEvent('download')
  await click(page, 'Export progress')
  const download = await downloadPromise
  const buffer = await readFile(await download.path())
  expect(JSON.parse(buffer.toString()).saved).toContain('chapter/linear')
  await page.locator('select').selectOption('1')
  const file = page.locator('input[type=file]')
  await file.setInputFiles({
    name: 'bad.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"version":false}'),
  })
  await expect(page.locator('.backup')).toContainText('unchanged')
  await file.setInputFiles({ name: 'data.json', mimeType: 'application/json', buffer })
  await click(page, 'Cancel')
  await expect(page.locator('select')).toHaveValue('1')
  await file.setInputFiles({ name: 'data.json', mimeType: 'application/json', buffer })
  await click(page, 'Replace progress')
  await page.reload()
  await expect(page.locator('select')).toHaveValue('5')
})
test('a missed review is due and can be solved in the queue', async ({ page }) => {
  await open(page, 'lesson/place-value')
  await page.getByRole('button', { name: 'Show solution' }).last().click()
  await open(page, 'practice/review')
  const input = page.getByLabel('Your answer')
  const title = await page.locator('legend').innerText()
  const match = title.match(/digit (\d) in/)
  expect(match).toBeTruthy()
  await input.fill(String(10 * Number(match![1])))
  await click(page, 'Check answer')
  await click(page, 'See results')
  await expect(page.locator('h1')).toHaveText('Session complete')
  await click(page, 'Another set')
  await expect(page.locator('h2')).toContainText('All caught up')
})
test('progress works in memory when browser storage is blocked', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error('blocked')
      },
    }),
  )
  await open(page, 'lesson/limits')
  await expect(page.getByRole('alert')).toContainText('unavailable')
  await click(page, 'Mark complete')
  await click(page, 'Bookmark')
  await page.getByLabel('Bookmarks and notes').click()
  await expect(page.locator('.listing')).toContainText('Limits from both sides')
})
test('3D pointer rotation, reset, keyboard steering and guided view', async ({ page }) => {
  await open(page)
  await page.getByText('Explore in 3D').click()
  const rot = page.getByRole('slider', { name: 'Rotation (°)' })
  await expect(rot).toHaveValue('22')
  const rect = await page.locator('.canvas').boundingBox()
  await page.mouse.move(rect!.x + 150, rect!.y + 130)
  await page.mouse.down()
  await page.mouse.move(rect!.x + 230, rect!.y + 100, { steps: 8 })
  await page.mouse.up()
  await expect(rot).not.toHaveValue('22')
  await click(page, 'Reset')
  await rot.press('ArrowRight')
  await expect(rot).toHaveValue('23')
  await click(page, 'Guided steps')
  await expect(page.locator('.steps p')).toHaveText(films.fields[0][0])
  await click(page, 'Next step')
  await expect(page.locator('.steps p')).toHaveText(films.fields[1][0])
  await click(page, 'Explore')
  await expect(rot).toHaveValue('90')
  await open(page, 'lab/fields/v=1,0,0,33,60')
  await expect(rot).toHaveValue('33')
  await expect(page.locator('.measurements')).toContainText('Height0')
})
test('search filters, project and phone menu', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await open(page)
  await click(page, 'Open navigation')
  await page.getByRole('navigation', { name: 'Mobile navigation' }).getByText('Topics').click()
  await page.getByRole('searchbox').fill('Bayes')
  await page.locator('.lesson-row a').first().click()
  await expect(page.locator('h1')).toHaveText('Bayes’ rule')
  await open(page, 'project/probability')
  await page.locator('.solution summary').click()
  await expect(page.locator('.solution')).toContainText('18/67')
  await click(page, 'Mark project complete')
  await page.reload()
  await expect(page.getByRole('button', { name: 'Project complete' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})
test('lesson audio, captioned playback and transcript link', async ({ page }) => {
  await open(page, 'lesson/vectors')
  await click(page, 'Play introduction')
  await expect
    .poll(() => page.locator('.listen audio').evaluate((el) => (el as HTMLAudioElement).currentTime))
    .toBeGreaterThan(0)
  await click(page, 'Pause introduction')
  await open(page, 'film/geometry')
  const video = page.locator('video')
  const canPlay = await video.evaluate(
    (el) =>
      (el as HTMLVideoElement).canPlayType('video/webm; codecs="vp9, opus"') ||
      (el as HTMLVideoElement).canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"'),
  )
  if (canPlay) {
    await video.evaluate(async (el) => {
      ;(el as HTMLVideoElement).muted = true
      await (el as HTMLVideoElement).play()
    })
    await expect
      .poll(() => video.evaluate((el) => (el as HTMLVideoElement).currentTime))
      .toBeGreaterThan(0)
    await expect
      .poll(() => video.evaluate((el) => (el as HTMLVideoElement).textTracks[0]?.cues?.length || 0))
      .toBeGreaterThan(3)
  } else await expect(page.getByText('Download video')).toBeVisible()
  await page.getByText('Step 2', { exact: true }).click()
  await expect(page.locator('.control input')).toHaveValue('90')
})
test('phone and tablet pages fit, including very long formulas', async ({ page }) => {
  for (const w of [320, 390, 768, 1000, 1366]) {
    await page.setViewportSize({ width: w, height: 844 })
    for (const route of [
      '',
      'topics',
      'path/computing',
      'books',
      'chapter/stochastic',
      'sheet/graphs/5',
      'reference/algorithms',
      'lesson/asymptotics',
      'lab/optimization',
      'practice',
      'level',
      'progress',
      'community',
      'plan',
    ]) {
      await open(page, route)
      if (route.startsWith('lesson')) await expect(page.locator('.formula-reader .katex')).toHaveCount(1)
      await noOverflow(page, w + ' ' + route)
    }
  }
})
test('learning screens have no serious or critical axe violations', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium')
  for (const route of [
    '',
    'lesson/fractions',
    'lab/fields',
    'models',
    'model/hessian',
    'challenges/graphs',
    'challenge/dft',
    'topics',
    'map/control',
    'map/numbers',
    'practice',
    'level',
    'progress',
    'community',
    'film/numbers',
    'books',
    'reference/algebra',
    'sheet/optimization/3',
    'chapter/algorithms',
    'projects',
    'project/fields',
  ]) {
    await open(page, route)
    if (route === 'lab/fields') {
      await page.locator('.code-walk > summary').click()
      await page.locator('.predict summary').click()
    }
    if (route === 'challenges/graphs') await expect(page.locator('.task-gallery')).toBeVisible()
    if (route === 'challenge/dft') await page.locator('.task-check .btn.primary').click()
    if (route === 'models') await expect(page.locator('.spatial-grid')).toBeVisible()
    if (route === 'model/hessian') {
      await page.locator('.camera-tools summary').click()
      await page.locator('.spatial-reading summary').click()
    }
    if (route === 'project/fields') await page.locator('.application summary').first().click()
    if (route.startsWith('lesson/')) {
      await page.locator('.tour-read').click()
      await page.locator('.application summary').click()
      await page.locator('.reader-toggle').click()
      await expect(page.locator('.reader-tabs')).toBeVisible()
    }
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()
    const problems = violations
      .filter((v) => ['serious', 'critical'].includes(v.impact ?? ''))
      .map((v) => [v.id, v.nodes.map((n) => n.target)])
    expect.soft(problems, route).toEqual([])
  }
})
test('all 120 visual lessons respond to input and reveal worked extensions on a phone', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(180000)
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  await page.setViewportSize({ width: 360, height: 780 })
  for (const l of lessons) {
    await open(page, 'lesson/' + l.id)
    await expect(page.locator('h1')).toHaveText(l.title)
    await expect(page.locator('.formula-reader .katex')).toHaveCount(1)
    await expect(page.locator('.question legend')).toHaveCount(2)
    const drawing = page.locator('.study-figure .sketch')
    await expect(drawing, l.id).toHaveCount(1)
    await expect(page.locator('.lesson-why p')).toHaveCount(2)
    await expect(page.locator('.mistake p')).toHaveCount(1)
    const control = page.locator('#visual-value')
    await expect(page.locator('.application a')).toHaveAttribute(
      'href',
      '#/project/' + chapters.find((c) => c.lessons.includes(l))!.id,
    )
    await expect(page.locator('.tour-options button')).toHaveCount(3)
    await expect(page.locator('.figure-tour audio')).toHaveAttribute('src', './tours/' + l.id + '.mp3')
    await expect(page.locator('.tour-speak')).toBeVisible()
    const initial = await control.inputValue()
    const oldLabel = await drawing.getAttribute('aria-label')
    await control.press(
      +initial >= Number(await control.getAttribute('max')) ? 'ArrowLeft' : 'ArrowRight',
    )
    await expect(control, l.id).not.toHaveValue(initial)
    await expect(drawing, l.id).not.toHaveAttribute('aria-label', oldLabel!)
    await page.locator('.proof summary').press('Enter')
    await expect(page.locator('.proof li')).toHaveCount(3)
    await expect(page.locator('.proof li').last()).toBeVisible()
    await noOverflow(page, l.id)
  }
  for (const c of chapters) {
    await open(page, 'lab/' + c.id)
    await expect(page.locator('.canvas svg.diagram')).toHaveCount(1)
    await page.locator('.code-walk > summary').press('Enter')
    await expect(page.locator('.program pre code'), c.id).toContainText('console.log(')
    const cases = page.locator('.program .chip')
    await cases.first().click()
    const text = await page.locator('.program pre code').textContent()
    await cases.last().click()
    await expect(page.locator('.program pre code'), c.id).not.toHaveText(text!)
    await page.locator('.predict summary').click()
    await expect(page.locator('.predict p')).toBeVisible()
    await noOverflow(page, c.id)
  }
  expect(errors).toEqual([])
})

test('a learner can step through, pause, reset and extend a lesson', async ({ page }) => {
  await open(page, 'lesson/fractions')
  const dial = page.getByRole('slider', { name: 'Pieces per third' })
  await expect(dial).toHaveValue('2')
  await dial.press('ArrowRight')
  await expect(page.locator('.meaning')).toContainText('6/9')
  await click(page, 'Play figure')
  await expect(dial).not.toHaveValue('3')
  await click(page, 'Pause figure')
  await click(page, 'Reset figure')
  await expect(dial).toHaveValue('2')
  await click(page, 'Stretch')
  await expect(page.locator('.stretch')).toBeFocused()
  await page.locator('.nudge summary').click()
  await page.locator('.proof summary').click()
  await expect(page.locator('.proof li')).toHaveCount(3)
  await expect(page.locator('.proof')).toContainText('120 litres')
})
