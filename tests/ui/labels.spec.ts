import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { chapters } from '../../src/content/catalog.ts'
import type { ChapterGuides } from '../../src/guides/paper.tsx'

test('diagram text fits without label collisions across all slider settings', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium')
  test.setTimeout(150000)
  const font = readFileSync(
    'node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2',
  ).toString('base64')
  await page.setContent(
    '<style>@font-face{font-family:DMS;font-weight:100 1000;src:url(data:font/woff2;base64,' +
      font +
      ')} svg text{font-family:DMS,Arial,sans-serif;font-variant-numeric:tabular-nums;text-rendering:geometricPrecision} svg{display:block}</style><main></main>',
  )
  await page.evaluate(async () => {
    await document.fonts.load('600 18px DMS')
  })
  for (const c of chapters) {
    const entries: ChapterGuides = (await import('../../src/guides/' + c.id + '.tsx')).default
    for (const [id, g] of Object.entries(entries)) {
      const [, min, max, step] = g.dial
      const frames = Array.from({ length: 1 + Math.round((max - min) / step) }, (_, i) => {
        const value = +(min + i * step).toFixed(6)
        return renderToStaticMarkup(
          createElement(
            'svg',
            { 'data-val': value, viewBox: '0 0 520 240', width: 520, height: 240 },
            g.draw(value).art,
          ),
        )
      })
      const issues = await page.evaluate((html) => {
        // The markup is static SVG emitted by the lesson components under test.
        document.querySelector('main')!.innerHTML = html
        const violations: string[] = []
        for (const svg of document.querySelectorAll('main > svg')) {
          const b = svg.getBoundingClientRect()
          const labels = [...svg.querySelectorAll('text')].map((t) => ({
            text: t.textContent!,
            box: t.getBoundingClientRect(),
          }))
          for (const [i, { text, box: r }] of labels.entries()) {
            if (
              r.left < b.left - 1 ||
              r.right > b.right + 1 ||
              r.top < b.top - 1 ||
              r.bottom > b.bottom + 1
            )
              violations.push(text + ' outside figure at ' + svg.getAttribute('data-val'))
            // Allow a few pixels of leading around the glyphs, especially on adjacent rows.
            for (const other of labels.slice(i + 1)) {
              const v = other.box
              const dx = Math.min(r.right, v.right) - Math.max(r.left, v.left)
              const dy = Math.min(r.bottom, v.bottom) - Math.max(r.top, v.top)
              if (dx > 1 && dy > 3)
                violations.push(text + ' overlaps ' + other.text + ' at ' + svg.getAttribute('data-val'))
            }
          }
        }
        return violations.slice(0, 5)
      }, frames.join(''))
      expect.soft(issues, id).toEqual([])
    }
  }
})
