// Render the same HTML and CSS that students can read without JavaScript.
import { bookPages } from '../src/book/pages.ts'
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
        ...[
          ...p.querySelectorAll(
            'p,.equation,li,aside,header,footer,.calculation,.comparison td,.comparison th',
          ),
        ].map((e) => e.scrollWidth - e.clientWidth),
      )
      const wrappedNumber = [...p.querySelectorAll('.case-list li > span,.contents a span')].some(
        (el) => {
          const lines = document.createRange()
          lines.selectNodeContents(el)
          return lines.getClientRects().length > 1
        },
      )
      if (height < 37 || width > 1 || wrappedNumber || p.scrollHeight > p.clientHeight + 1) {
        errors.push([
          index + 1,
          p.className,
          body.querySelector('h1,h2')?.textContent,
          Math.round(height),
          width,
          wrappedNumber,
        ])
      }
    }
    return {
      pages: pages.length,
      figures: document.querySelectorAll('figure').length,
      states: document.querySelectorAll('.case-state').length,
      questions: document.querySelectorAll('.case-list li[id^="task-"]').length,
      solutions: document.querySelectorAll('.case-list li[id^="worked-"]').length,
      scenes: document.querySelectorAll('.project-art').length,
      investigations: document.querySelectorAll('.investigation .stage-answer').length,
      conclusions: document.querySelectorAll('.conclusion .stage-answer').length,
      formulas: document.querySelectorAll('.idea .katex').length,
      methods: document.querySelectorAll('.method table').length,
      examples: document.querySelectorAll('.examples .worked-case').length,
      problems: document.querySelectorAll('.practice-list li[id^="problem-"]').length,
      answers: document.querySelectorAll('.practice-list li[id^="solution-"]').length,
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
      'Pages needing attention (page, class, title, foot margin, width overflow, wrapped number)',
      errors.length,
      errors.slice(0, 35),
    )
  if (
    checks.missing.length ||
    checks.duplicates ||
    checks.figures !== 480 ||
    checks.states !== 360 ||
    checks.questions !== 120 ||
    checks.solutions !== 120 ||
    checks.scenes !== 60 ||
    checks.investigations !== 120 ||
    checks.conclusions !== 20 ||
    checks.formulas !== 120 ||
    checks.methods !== 120 ||
    checks.examples !== 120 ||
    checks.problems !== 360 ||
    checks.answers !== 360 ||
    checks.pages !== bookPages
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
