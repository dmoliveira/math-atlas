import { useState } from 'react'
import { ArrowUpRight, BookOpen, Download } from 'lucide-react'
import { terms, idNumber } from '../content/paths.ts'
import { bookPages, chapterPages } from '../book/pages.ts'
import { Breadcrumbs } from './Elements.tsx'
import './books.css'

const fullEdition = 'https://dmoliveira.github.io/math-atlas/books/math-atlas.pdf'

export function Books() {
  const [year, select] = useState(0)
  return (
    <div className="page books">
      <Breadcrumbs items={[['All topics', '#/topics']]} />
      <section className="library">
        <div>
          <div className="eyebrow">The reading edition</div>
          <h1>Offline library</h1>
          <p className="lede">
            Keep the whole course or take one chapter with you. The booklets include diagrams, worked
            examples, practice problems with solutions and all three steps of each visual walkthrough.
          </p>
          <a className="btn primary" href={fullEdition} download="math-atlas.pdf">
            <Download />
            Download the book
          </a>
          <small>PDF · {bookPages} A4 pages · linked contents</small>
        </div>
        <div className="book-cover" aria-hidden="true">
          <div className="eyebrow">
            <img src="./mark.svg" alt="" />
            Field guide
          </div>
          <strong>Math Atlas</strong>
          <img className="cover-art" src="./art/summit.webp" alt="" />
          <span>From the ground up</span>
        </div>
      </section>
      <section className="chapters block">
        <h2>Chapter booklets</h2>
        <p>
          Each saved HTML file opens in a browser without a connection. Use the browser’s Print command
          for a {chapterPages}-page A4 booklet. The live figures, audio and progress tools are on the
          website.
        </p>
        <div className="chips" aria-label="Filter by study year" role="group">
          {[0, 1, 2, 3, 4].map((i) => (
            <button key={i} className="chip" aria-pressed={i === year} onClick={() => select(i)}>
              {i ? 'Year ' + i : 'All years'}
            </button>
          ))}
        </div>
        {terms.map((t, i) => {
          const y = Math.floor(i / 2) + 1
          if (year && year !== y) return null
          return (
            <section key={t.title} className="shelf">
              <div className="eyebrow">
                Year {y} · Term {(i % 2) + 1}
              </div>
              <h3>{t.title}</h3>
              {t.topics.map((c) => {
                const href = './books/' + c.id + '.html'
                return (
                  <div className="book-row" key={c.id}>
                    <span className="num">{idNumber(c)}</span>
                    <a className="book-read" href={href}>
                      {c.title}
                      <ArrowUpRight />
                    </a>
                    <a
                      className="link"
                      href={href}
                      download={'math-atlas-' + c.id + '.html'}
                      aria-label={'Save HTML for ' + c.title}
                    >
                      <Download />
                      Save HTML
                    </a>
                  </div>
                )
              })}
            </section>
          )
        })}
        <a className="link" href="#/plan">
          <BookOpen />
          Open the four-year study plan <ArrowUpRight />
        </a>
      </section>
    </div>
  )
}
