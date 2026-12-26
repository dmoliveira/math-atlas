// Build a short, silent README animation from the same SVG functions as the lessons.
import React from 'react'
import { chromium } from 'playwright'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import numbers from '../src/guides/numbers.tsx'
import optimization from '../src/guides/optimization.tsx'
import signals from '../src/guides/signals.tsx'
import type { Guide } from '../src/guides/paper.tsx'

const work = '.local/preview'
mkdirSync(work, { recursive: true })
const typeface = (family: string, source: string) =>
  '@font-face{font-family:' +
  family +
  ';font-weight:100 800;src:url(data:font/woff2;base64,' +
  readFileSync(
    'node_modules/@fontsource-variable/' + source + '/files/' + source + '-latin-wght-normal.woff2',
  ).toString('base64') +
  ')}'
const css =
  typeface('DMS', 'dm-sans') +
  typeface('News', 'newsreader') +
  'body{margin:0;display:grid;grid-template-columns:repeat(3,1fr);gap:15px;background:#fbfaf5;padding:15px;font:18px DMS;color:#162e28}' +
  'section{padding:21px 12px 18px;background:#fffefa;border-radius:16px;border:1px solid #cedacf;text-align:center}section:nth-child(2){background:#f0f7ee}' +
  'h2{font:540 31px/1 News;margin:9px 0 12px;letter-spacing:-.7px}small{color:#215744;font:600 13px DMS;letter-spacing:2px}' +
  'svg{display:block;width:100%;margin:4px 0 16px}output{font-weight:600;color:#195640}'

function card(area: string, title: string, guide: Guide, x: number, note: string) {
  return (
    <section>
      <small>{area}</small>
      <h2>{title}</h2>
      <svg viewBox="0 0 520 240">{guide.draw(x).art}</svg>
      <output>{note}</output>
    </section>
  )
}
function frame(t: number) {
  const a = Math.round(10 * (2 * t - 1)) / 10,
    parts = 1 + Math.round(t * 5),
    k = 1 + Math.round(t * 11)
  return renderToStaticMarkup(
    <>
      {card(
        'ARITHMETIC',
        'Equivalent fractions',
        numbers.fractions,
        parts,
        '2/3 = ' + 2 * parts + '/' + 3 * parts,
      )}
      {card(
        'OPTIMISATION',
        'Curvature in two directions',
        optimization.hessian,
        a,
        'a = ' +
          String(a).replace('-', '−') +
          '   ·   ' +
          (a < 0 ? 'Saddle' : a === 0 ? 'Flat direction' : 'Bowl'),
      )}
      {card(
        'SIGNAL PROCESSING',
        'Build a square wave',
        signals['fourier-series'],
        k,
        k + (k === 1 ? ' odd harmonic' : ' odd harmonics'),
      )}
    </>,
  )
}
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1320, height: 300 } })
  await page.setContent('<style>' + css + '</style>' + frame(0))
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  await page.setViewportSize({ width: 1320, height })
  for (let i = 0; i < 40; i++) {
    const off = (i + 6) % 40
    const t = off <= 20 ? off / 20 : 2 - off / 20
    await page.evaluate((html) => {
      document.body.innerHTML = html
    }, frame(t))
    const h = await page.evaluate(() => document.body.scrollHeight)
    if (h > height) throw new Error('Content needs ' + h + 'px')
    await page.screenshot({ path: work + '/lesson-' + String(i).padStart(2, '0') + '.png' })
  }
} finally {
  await browser.close()
}
execFileSync('ffmpeg', [
  '-v',
  'error',
  '-y',
  '-threads',
  '1',
  '-framerate',
  '5',
  '-i',
  work + '/lesson-%02d.png',
  '-filter_complex_threads',
  '1',
  '-filter_complex',
  '[0:v]scale=1100:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle',
  '-loop',
  '0',
  'docs/figures.gif',
])
