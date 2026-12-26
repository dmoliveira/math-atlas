// Render the same HTML and CSS that students can read without JavaScript.
import { chromium } from 'playwright'
import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
const inspect = process.argv.includes('--inspect')
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 850, height: 1150 } })
  await page.emulateMedia({ media: 'print' })
  await page.goto(pathToFileURL(resolve('tmp/pdfs/edition.html')).href, { timeout: 120000 })
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  const checks = await page.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
    const links = [...document.querySelectorAll('a[href^="#"]')]
    const bad = links.filter((a) => !document.getElementById(a.getAttribute('href').slice(1)))
    const pages = [...document.querySelectorAll('.page')]
    const errors = []
    for (const [index, p] of pages.entries()) {
      const body = p.querySelector('.body-copy')
      const foot = p.querySelector('footer')
      const height = p.getBoundingClientRect().bottom - foot.getBoundingClientRect().bottom
      const width = Math.max(
        0,
        ...[...p.querySelectorAll('p,.equation,li,aside,header,footer')].map(
          (e) => e.scrollWidth - e.clientWidth,
        ),
      )
      if (height < 37 || width > 1 || p.scrollHeight > p.clientHeight + 1) {
        errors.push([
          index + 1,
          p.className,
          body.querySelector('h1,h2')?.textContent,
          Math.round(height),
          width,
        ])
      }
    }
    return {
      pages: pages.length,
      figures: document.querySelectorAll('figure').length,
      formulas: document.querySelectorAll('.katex').length,
      links: links.length,
      missing: bad.map((a) => a.href),
      duplicates: ids.length - new Set(ids).size,
      errors,
    }
  })
  const { errors, ...summary } = checks
  console.log(summary)
  if (errors.length)
    console.log(
      'Pages needing attention (page, class, title, foot margin, width overflow)',
      errors.length,
      errors.slice(0, 35),
    )
  if (
    checks.missing.length ||
    checks.duplicates ||
    checks.figures !== 120 ||
    checks.formulas !== 120 ||
    checks.pages !== 322
  )
    throw Error('Incomplete manuscript')
  if (errors.length && !inspect) throw Error('Check print margins before publishing')
  const destination = inspect ? 'tmp/pdfs/preview.pdf' : 'output/pdf/math-atlas.pdf'
  mkdirSync('output/pdf', { recursive: true })
  const pdf = await page.pdf({
    path: destination,
    tagged: true,
    outline: true,
    printBackground: true,
    preferCSSPageSize: true,
    format: 'A4',
  })
  const count = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length
  console.log('Rendered', count, 'pages,', pdf.length, 'bytes')
  if (count !== checks.pages) throw Error('Printed page count does not match the manuscript')
  if (!inspect && existsSync('dist/books')) copyFileSync(destination, 'dist/books/math-atlas.pdf')
} finally {
  await browser.close()
}
