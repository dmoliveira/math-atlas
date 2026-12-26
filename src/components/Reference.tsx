import { lazy, memo, Suspense, useState } from 'react'
import { ArrowUpRight, BookOpen, Eye, EyeOff, Printer, Search } from 'lucide-react'
import { chapters } from '../content/catalog.ts'
import { idNumber, lessonUrl, chapterUrl } from '../content/paths.ts'
import { readings } from '../content/reading.ts'
import type { Chapter, Lesson } from '../content/model.ts'
import { useStudy } from '../lib/study.tsx'
import { Breadcrumbs, Empty, Heading, Save } from './Elements.tsx'
import { normalise } from './Shell.tsx'
import './reference.css'

const Equation = lazy(() => import('./Equation.tsx'))

export function Reading({ chapter: c }: { chapter: Chapter }) {
  const {
    source: [title, publisher, url],
    focus,
  } = readings[c.id]
  return (
    <section className="reading-prompt">
      <div className="eyebrow">
        <BookOpen /> Further study
      </div>
      <h3>
        <a href={url}>
          {title} <ArrowUpRight />
        </a>
      </h3>
      <small>{publisher}</small>
      <p>{focus}</p>
    </section>
  )
}

const Formula = memo(function Formula({
  l,
  recall,
  track,
}: {
  l: Lesson
  recall: boolean
  track: string
}) {
  const [revealed, show] = useState(false)
  const visible = !recall || revealed
  return (
    <article className="formula-card">
      <div className="formula-prompt">
        <h3>
          <a href={lessonUrl(l.id, track)}>
            {l.title} <ArrowUpRight className="no-print" />
          </a>
        </h3>
        <p>{l.example[0]}</p>
      </div>
      <div className="formula-result">
        {visible && <Equation tex={l.formula} />}
        {recall && (
          <button
            className="btn secondary small no-print"
            aria-expanded={revealed}
            onClick={() => show(!revealed)}
          >
            {revealed ? <EyeOff /> : <Eye />}
            {revealed ? 'Cover formula' : 'Reveal formula'}
          </button>
        )}
      </div>
      <div className="no-print">
        <Save compact id={'lesson/' + l.id} />
      </div>
      {visible && (
        <details className="no-print recall-working">
          <summary>Work through the example</summary>
          <ol>
            {l.example.slice(1).map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </details>
      )}
    </article>
  )
})
export function Reference({ chapter }: { chapter?: Chapter }) {
  const { s } = useStudy()
  const [q, query] = useState('')
  const [recall, hide] = useState(false)
  const [bookmarks, filter] = useState(false)
  const norm = normalise(q)
  const groups = (chapter ? [chapter] : chapters)
    .map((c) => ({
      c,
      items: c.lessons.filter(
        (l) =>
          (!bookmarks || s.saved.includes('lesson/' + l.id)) &&
          (!norm ||
            normalise(
              [c.title, l.title, l.formula, l.intuition, l.explanation, l.example[0]].join(' '),
            ).includes(norm)),
      ),
    }))
    .filter((group) => group.items.length)
  const count = groups.reduce((n, group) => n + group.items.length, 0)
  return (
    <div className="page reference">
      <Breadcrumbs
        items={chapter ? [[chapter.title, chapterUrl(chapter.id, s.path)]] : [['All topics', '#/topics']]}
      />
      <div className="no-print">
        <Heading
          title="Formula reference"
          kicker="Revision"
          description="Find a rule and an example side by side. Switch on recall mode to work from memory, then reveal one formula at a time."
        ></Heading>
      </div>
      <div className="filter-row reference-search no-print">
        <label className="field">
          <Search />
          <input
            type="search"
            placeholder="Find a formula or example…"
            aria-label="Search formulas"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        <select
          aria-label="Topic"
          value={chapter?.id || ''}
          onChange={(e) => {
            location.hash = '#/reference' + (e.target.value ? '/' + e.target.value : '')
          }}
        >
          <option value="">All topics</option>
          {chapters.map((c) => (
            <option value={c.id} key={c.id}>
              {idNumber(c)} · {c.title}
            </option>
          ))}
        </select>
      </div>
      <div className="row ref-mode no-print">
        <label>
          <input type="checkbox" checked={recall} onChange={(e) => hide(e.target.checked)} />
          Recall mode
        </label>
        <label>
          <input type="checkbox" checked={bookmarks} onChange={(e) => filter(e.target.checked)} />
          Bookmarked lessons
        </label>
        <span role="status">
          {count} {count === 1 ? 'entry' : 'entries'}
        </span>
      </div>
      {!count ? (
        <Empty title="No matching formulas">
          {bookmarks
            ? 'Try removing the bookmark filter or save more lessons.'
            : 'Try another search or change the topic.'}{' '}
          <button
            className="link"
            onClick={() => {
              filter(false)
              query('')
            }}
          >
            Clear filters
          </button>
        </Empty>
      ) : (
        <Suspense fallback={<p role="status">Typesetting formulas…</p>}>
          {groups.map(({ c, items }) => (
            <section className="formula-topic" key={c.id}>
              <div className="section-title">
                <div>
                  <div className="eyebrow">
                    Topic {idNumber(c)} · {c.stage}
                  </div>
                  <h2>
                    <a href={chapterUrl(c.id, s.path)}>{c.title}</a>
                  </h2>
                </div>
                {chapter ? (
                  <button className="link no-print" onClick={() => window.print()}>
                    <Printer />
                    Print {recall ? 'prompts' : 'formulas'}
                  </button>
                ) : (
                  <a className="link no-print" href={'#/reference/' + c.id}>
                    View topic <ArrowUpRight />
                  </a>
                )}
              </div>
              <div className="formula-list">
                {items.map((l) => (
                  <Formula key={l.id + '-' + recall} l={l} recall={recall} track={s.path} />
                ))}
              </div>
            </section>
          ))}
        </Suspense>
      )}
    </div>
  )
}
