import React from 'react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { Booklet, Opening, type Materials } from '../src/book/Book.tsx'
import { chapters } from '../src/content/catalog.ts'

const fonts = (name: string, folder: string, file: string, style = 'normal') =>
  '@font-face{font-family:"' +
  name +
  '";font-style:' +
  style +
  ';font-weight:100 900;src:url(' +
  data('node_modules/@fontsource-variable/' + folder + '/files/' + file + '.woff2', 'font/woff2') +
  ') format("woff2")}'
function data(path: string, mime: string) {
  return 'data:' + mime + ';base64,' + readFileSync(path).toString('base64')
}
const katex = readFileSync('node_modules/katex/dist/katex.min.css', 'utf8').replace(
  /src:url\(fonts\/([^()]+\.woff2)\)[^}]+/g,
  (_, file) =>
    'src:url(' + data('node_modules/katex/dist/fonts/' + file, 'font/woff2') + ') format("woff2")',
)
if (katex.includes('url(fonts/')) throw new Error('Expected embedded KaTeX fonts')
const css =
  katex +
  fonts('DM Sans', 'dm-sans', 'dm-sans-latin-wght-normal') +
  fonts('Newsreader', 'newsreader', 'newsreader-latin-wght-normal') +
  fonts('Newsreader', 'newsreader', 'newsreader-latin-wght-italic', 'italic') +
  readFileSync('src/book/book.css', 'utf8')
const notices = readFileSync('LICENSE', 'utf8') + '\n\n' + readFileSync('public/notices.txt', 'utf8')
function document(name: string, body: string) {
  const title = name.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  return (
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>' +
    title +
    '</title><style>' +
    css +
    '</style></head><body>' +
    body +
    '</body></html>\n<!--\n' +
    notices.replaceAll('--', '- -') +
    '\n-->\n'
  )
}
const course: Materials[] = []
const whole = process.argv.includes('--print')
if (!whole) mkdirSync('public/books', { recursive: true })
for (const chapter of chapters) {
  const texts = (await import('../src/lessons/' + chapter.id + '.ts')).default
  const guides = (await import('../src/guides/' + chapter.id + '.tsx')).default
  const tasks = (await import('../src/applications/' + chapter.id + '.ts')).default
  const investigation = (await import('../src/investigations/' + chapter.id + '.ts')).default
  const tours = JSON.parse(readFileSync('src/tours/' + chapter.id + '.json', 'utf8'))
  const entry = { chapter, texts, guides, tasks, investigation, tours }
  course.push(entry)
  if (!whole) {
    const html = document(chapter.title + ' · Math Atlas', renderToStaticMarkup(<Booklet {...entry} />))
    writeFileSync('public/books/' + chapter.id + '.html', html)
  }
}
if (whole) {
  mkdirSync('tmp/pdfs', { recursive: true })
  const body = renderToStaticMarkup(
    <>
      <Opening
        illustration={data('public/art/summit.webp', 'image/webp')}
        mark={data('public/mark.svg', 'image/svg+xml')}
      />
      {course.map((entry) => (
        <Booklet {...entry} full key={entry.chapter.id} />
      ))}
    </>,
  )
  writeFileSync('tmp/pdfs/edition.html', document('Math Atlas · Mathematics, from the ground up', body))
}
console.log(whole ? 'Print manuscript ready' : course.length + ' standalone chapter booklets ready')
