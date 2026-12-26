import { lazy, Suspense, useState, type ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  NotebookPen,
  Printer,
  Share2,
} from 'lucide-react'
import { useStudy } from '../lib/study.tsx'
import { toggle } from '../lib/progress.ts'
import type { Chapter, Lesson } from '../content/model.ts'
import { idNumber, lessonUrl } from '../content/paths.ts'

export function Logo() {
  return (
    <a href="#/" className="logo" aria-label="Math Atlas home">
      <img width="41" height="38" src="./mark.svg" alt="" />
      Math Atlas
    </a>
  )
}
export function Heading({
  kicker,
  title,
  description,
  children,
}: {
  kicker?: string
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <div className="heading">
      <div>
        {kicker && <div className="eyebrow">{kicker}</div>}
        <h1>{title}</h1>
        {description && <p className="lede">{description}</p>}
      </div>
      {children}
    </div>
  )
}
export function Breadcrumbs({ items }: { items: [string, string][] }) {
  return (
    <nav className="crumbs no-print" aria-label="Breadcrumb">
      {items.map(([name, url], i) => (
        <a href={url} key={url}>
          {i === 0 ? <ArrowLeft /> : <ChevronRight />}
          {name}
        </a>
      ))}
    </nav>
  )
}
export function SectionTitle({
  children,
  to,
  label,
}: {
  children: ReactNode
  to?: string
  label?: string
}) {
  return (
    <div className="section-title">
      <h2>{children}</h2>
      {to && (
        <a className="link" href={to}>
          {label}
          <ArrowRight />
        </a>
      )}
    </div>
  )
}
export function ProgressBar({ total, value }: { total: number; value: number }) {
  return (
    <progress aria-label="Lessons completed" value={value} max={total}>
      {value} / {total}
    </progress>
  )
}
export function Save({ id, compact = false }: { id: string; compact?: boolean }) {
  const { s, change } = useStudy()
  const on = s.saved.includes(id)
  return (
    <button
      className={compact ? 'icon-btn save' : 'btn secondary save'}
      title={on ? 'Remove bookmark' : 'Bookmark'}
      aria-label={on ? 'Remove bookmark' : 'Bookmark'}
      aria-pressed={on}
      onClick={() => change((old) => ({ ...old, saved: toggle(old.saved, id) }))}
    >
      <Bookmark fill={on ? 'currentColor' : 'none'} />
      {!compact && (on ? 'Saved' : 'Bookmark')}
    </button>
  )
}
export function Tools({ id }: { id: string }) {
  const [state, set] = useState('Copy page link')
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href)
      set('Link copied')
    } catch {
      set('Copy URL from browser')
    }
    setTimeout(() => set('Copy page link'), 2600)
  }
  return (
    <div className="tools row no-print">
      <Save id={id} />
      <button className="icon-btn" title="Copy page link" aria-label="Copy page link" onClick={copy}>
        {state === 'Link copied' ? <Check /> : <Share2 />}
      </button>
      <button
        className="icon-btn"
        title="Print study sheet"
        aria-label="Print study sheet"
        onClick={() => window.print()}
      >
        <Printer />
      </button>
      <span role="status">{state !== 'Copy page link' && state}</span>
    </div>
  )
}
export function Notes({ id }: { id: string }) {
  const { s, change } = useStudy()
  const note = s.notes[id] || ''
  return (
    <details className="notes no-print">
      <summary>
        <NotebookPen />
        My notes {note && <span>· {note.length} characters</span>}
      </summary>
      <label>
        What clicked? What still needs work?
        <textarea
          value={note}
          placeholder="Write a reminder or a question…"
          maxLength={5000}
          onChange={(e) => {
            const val = e.target.value
            change((old) => ({ ...old, notes: { ...old.notes, [id]: val } }))
          }}
        />
      </label>
      <small>
        Private to this browser. Include notes in your <a href="#/progress">progress backup</a>.
      </small>
    </details>
  )
}
export function CopyText({ text }: { text: string }) {
  const [result, set] = useState('Copy text')
  return (
    <button
      className="btn secondary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          set('Copied')
        } catch {
          set('Select the text above to copy')
        }
      }}
    >
      <Copy />
      {result}
    </button>
  )
}
const TopicArt = lazy(() => import('../art/TopicArt.tsx'))
export function ChapterTile({ chapter: c, track }: { chapter: Chapter; track?: string }) {
  const { s } = useStudy()
  const done = c.lessons.filter((l) => s.done.includes(l.id)).length
  return (
    <article className="tile">
      <a href={'#/chapter/' + c.id + (track ? '/' + track : '')} className="tile-main">
        <div className="topic-art no-print">
          <Suspense fallback={null}>
            <TopicArt id={c.id} />
          </Suspense>
        </div>
        <div className="eyebrow">
          <span className="index">{idNumber(c)}</span> {c.stage}
        </div>
        <h3>{c.title}</h3>
        <p>{c.summary}</p>
        <div className="meta">
          {done ? done + ' of ' : ''}
          {c.lessons.length} lessons <span>·</span> 1 lab <ArrowRight />
        </div>
        {done > 0 && <ProgressBar value={done} total={c.lessons.length} />}
      </a>
      <Save compact id={'chapter/' + c.id} />
    </article>
  )
}
export function LessonRow({
  l,
  index,
  track,
  active = false,
  full = false,
}: {
  l: Lesson
  index: number
  track?: string
  active?: boolean
  full?: boolean
}) {
  const { s } = useStudy()
  const done = s.done.includes(l.id)
  return (
    <div className={'lesson-row' + (active ? ' selected' : '')}>
      <a aria-current={active ? 'page' : undefined} href={lessonUrl(l.id, track)}>
        {done ? (
          <CheckCircle2 className="done" aria-label="Completed" />
        ) : (
          <span className="num">{String(index + 1).padStart(2, '0')}</span>
        )}
        <span>{l.title}</span>
        {full && <ChevronRight />}
      </a>
      {full && <Save compact id={'lesson/' + l.id} />}
    </div>
  )
}
export function Empty({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      <p>{children}</p>
    </div>
  )
}
