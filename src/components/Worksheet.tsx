import { useState, useEffect } from 'react'
import { ArrowRight, Eye, EyeOff, Link2, Printer, Sparkles } from 'lucide-react'
import { chapters } from '../content/catalog.ts'
import { idNumber, lessonUrl, chapterUrl } from '../content/paths.ts'
import { useStudy } from '../lib/study.tsx'
import type { Chapter } from '../content/model.ts'
import { loadGuides } from '../lib/guides.ts'
import type { Guide } from '../guides/paper.tsx'
import { printedAnswer, versions, worksheet } from '../lib/worksheet.ts'
import { Breadcrumbs } from './Elements.tsx'
import './worksheet.css'

export function Worksheet({ chapter: c, version: v }: { chapter: Chapter; version: number }) {
  const { s } = useStudy()
  const { rows, stretch } = worksheet(c, v)
  const [key, toggle] = useState(false)
  const [guide, update] = useState<Guide | null>()
  const [share, note] = useState('')
  const url = (id: string, n: number) => '#/sheet/' + id + '/' + n
  const number = 'Topic ' + idNumber(c) + ' · Set ' + String(v).padStart(2, '0')
  useEffect(() => {
    let active = true
    loadGuides(c.id)
      .then((g) => {
        if (active) update(g[stretch.id] ?? null)
      })
      .catch(() => {
        if (active) update(null)
      })
    return () => {
      active = false
    }
  }, [c, stretch])
  async function copy() {
    try {
      await navigator.clipboard.writeText(new URL(url(c.id, v), location.href).href)
      note('Link copied. The answer key starts hidden.')
    } catch {
      note('Copy the link from your browser’s address bar.')
    }
  }
  return (
    <div className="page reading worksheet">
      <Breadcrumbs
        items={[
          [c.title, chapterUrl(c.id, s.path)],
          ['Practice', '#/practice'],
        ]}
      />
      <div className="paper-picker no-print">
        <label>
          Topic
          <select
            value={c.id}
            onChange={(e) => {
              location.hash = url(e.target.value, v)
            }}
          >
            {chapters.map((t) => (
              <option key={t.id} value={t.id}>
                {idNumber(t)} · {t.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Set
          <select
            value={v}
            onChange={(e) => {
              location.hash = url(c.id, +e.target.value)
            }}
          >
            {Array.from({ length: versions }, (_, i) => (
              <option key={i} value={i + 1}>
                {i + 1} / {versions}
              </option>
            ))}
          </select>
        </label>
        <a className="btn secondary" href={url(c.id, (v % versions) + 1)}>
          Next set <ArrowRight />
        </a>
      </div>
      <div className="row paper-actions no-print">
        <button
          type="button"
          className="btn primary"
          disabled={guide === undefined}
          onClick={() => window.print()}
        >
          <Printer />
          Print {key ? 'with key' : 'questions'}
        </button>
        <button type="button" className="btn secondary" aria-expanded={key} onClick={() => toggle(!key)}>
          {key ? <EyeOff /> : <Eye />}
          {key ? 'Hide solutions' : 'Show solutions'}
        </button>
        <button type="button" className="text-btn" onClick={copy}>
          <Link2 />
          Copy link
        </button>
      </div>
      <div className="share-notice no-print" role="status">
        {share}
      </div>
      <article className="paper-body">
        <div className="eyebrow">Problem set · {number}</div>
        <h1>{c.title}</h1>
        <div className="write-name">
          <span>Name</span>
          <span>Date</span>
        </div>
        <p>
          Show your reasoning and include units where needed. Round only the final answer to three decimal
          places if necessary.
        </p>
        <ol className="paper-list prompts">
          {rows.map(({ lesson: l, exercise: [question] }) => (
            <li key={l.id}>
              <a href={lessonUrl(l.id, s.path)}>{l.title}</a>
              <p>{question}</p>
              <div className="working" aria-hidden="true" />
            </li>
          ))}
        </ol>
        {guide ? (
          <section className="paper-challenge">
            <h2>
              <Sparkles /> Stretch problem
            </h2>
            <p>{guide.challenge}</p>
            <div className="working" aria-hidden="true" />
          </section>
        ) : (
          <p role="status">
            {guide === null ? 'Refresh to load the stretch problem.' : 'Loading the stretch problem…'}
          </p>
        )}
      </article>
      {key && (
        <article className="paper-body answer-key">
          <div className="eyebrow">Answer key · {number}</div>
          <h2>{c.title}</h2>
          <ol className="paper-list">
            {rows.map(({ lesson: l, exercise: [, answer, , why] }) => (
              <li key={l.id}>
                <a href={lessonUrl(l.id, s.path)}>{l.title}</a> <strong>{printedAnswer(answer)}</strong>
                <p>{why}</p>
              </li>
            ))}
          </ol>
          {guide && (
            <section className="paper-challenge">
              <h3>
                <Sparkles /> Stretch solution
              </h3>
              {guide.solution.map((step) => (
                <p key={step}>{step}</p>
              ))}
              <a href={lessonUrl(stretch.id, s.path)} className="link no-print">
                Revisit {stretch.title} <ArrowRight />
              </a>
            </section>
          )}
        </article>
      )}
      <div className="row actions no-print">
        <button
          type="button"
          className="btn secondary"
          onClick={() => {
            toggle(!key)
            if (!key) requestAnimationFrame(() => document.querySelector('.answer-key')?.scrollIntoView())
          }}
        >
          {key ? 'Close answer key' : 'Check your work'}
        </button>
        <a href={'#/practice/' + c.id} className="link">
          Practise online <ArrowRight />
        </a>
      </div>
    </div>
  )
}
