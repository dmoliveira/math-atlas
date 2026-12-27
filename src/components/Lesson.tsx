import { useEffect, useState, lazy, Suspense } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  CheckCircle2,
  Download,
  MessageCircle,
  Pause,
  Play,
  Sigma,
  Waypoints,
} from 'lucide-react'
import { useRef } from 'react'
import type { Lesson } from '../content/model.ts'
import { parent } from '../content/catalog.ts'
import { pathLink } from '../content/routes.ts'
import { getPath, lessonUrl, chapterUrl, sequence, FORUM } from '../content/paths.ts'
import { useStudy } from '../lib/study.tsx'
import { toggle } from '../lib/progress.ts'
import { Breadcrumbs, LessonRow, Notes, Tools } from './Elements.tsx'
import { clock, playSolo } from '../lib/audio.ts'
import { Investigation } from './Investigation.tsx'
import { LessonMaterial } from './LessonMaterial.tsx'
import { Insight } from './Insight.tsx'
import { ProjectPractice } from './ProjectPractice.tsx'
import { Question } from './Questions.tsx'

const FormulaReader = lazy(() => import('./FormulaReader.tsx'))
function Listen({ id }: { id: string }) {
  const ref = useRef<HTMLAudioElement>(null)
  const [playing, play] = useState(false)
  const [length, duration] = useState(0)
  const [elapsed, time] = useState(0)
  const [failed, fail] = useState(false)
  const url = './media/' + id + '.mp3'
  return (
    <div className="listen no-print">
      <audio
        src={url}
        preload="none"
        ref={ref}
        onPlay={(e) => {
          playSolo(e.currentTarget)
          play(true)
        }}
        onPause={() => play(false)}
        onError={() => fail(true)}
        onLoadedMetadata={(e) => duration(e.currentTarget.duration)}
        onTimeUpdate={(e) => time(e.currentTarget.currentTime)}
      />
      <button
        className="round"
        aria-label={playing ? 'Pause introduction' : 'Play introduction'}
        onClick={() => {
          const el = ref.current!
          if (el.paused) void el.play().catch(() => fail(true))
          else el.pause()
        }}
      >
        {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      </button>
      <span>{failed ? 'Transcript below' : 'Listen to the introduction'}</span>
      <input
        type="range"
        min={0}
        max={length}
        step={0.01}
        value={elapsed}
        disabled={!length}
        aria-label="Audio position"
        onChange={(e) => {
          ref.current!.currentTime = Number(e.target.value)
        }}
      />
      <small>
        {clock(elapsed)}
        {length > 0 ? ' / ' + clock(length) : ''}
      </small>
      <a href={url} className="icon-btn" title="Download audio" aria-label="Download audio" download>
        <Download />
      </a>
    </div>
  )
}
export default function StudyLesson({ lesson: l, track }: { lesson: Lesson; track?: string }) {
  const { s, change } = useStudy()
  const c = parent(l)
  const path = getPath(track)
  const list = sequence(track)
  const i = list.indexOf(l),
    prev = list[i - 1],
    next = list[i + 1]
  const pos = c.lessons.indexOf(l)
  const chapterLink = chapterUrl(c.id, track)
  const done = s.done.includes(l.id)
  const id = 'lesson/' + l.id
  const [seed] = useState(() => s.cards[l.id]?.attempts ?? 0)
  useEffect(() => {
    change((old) =>
      old.last === l.id && old.path === (track ?? '') ? old : { ...old, last: l.id, path: track ?? '' },
    )
  }, [l.id, track, change])
  const nav = (
    <>
      {c.lessons.map((item, n) => (
        <LessonRow key={item.id} l={item} index={n} track={track} active={l === item} />
      ))}
    </>
  )
  return (
    <div className="page">
      <Breadcrumbs
        items={[
          [path?.title ?? 'All topics', path ? pathLink(path) : '#/topics'],
          [c.title, chapterLink],
        ]}
      />
      <div className="lesson-layout">
        <aside className="syllabus no-print">
          <a href={chapterLink} className="aside-name">
            {c.title}
          </a>
          {nav}
          <div className="stack">
            <a href={'#/lab/' + c.id}>
              <Box />
              Visual lab
            </a>
            <a href={'#/project/' + c.id}>
              <Waypoints />
              Project
            </a>
            <a href={'#/reference/' + c.id}>
              <Sigma />
              Formula reference
            </a>
            <a href={FORUM + '/categories/q-a'}>
              <MessageCircle />
              Ask for a hint
            </a>
          </div>
        </aside>
        <article className="lesson">
          <details className="mobile-syllabus no-print">
            <summary>Lessons in this topic</summary>
            {nav}
          </details>
          <div className="lesson-tools">
            <div className="eyebrow">
              Lesson {pos + 1} of {c.lessons.length} {done && <CheckCircle2 aria-label="Completed" />}
            </div>
            <Tools id={id} />
          </div>
          <h1 data-step="0" tabIndex={-1}>
            {l.title}
          </h1>
          <Insight lesson={l} part="nav" />
          <Listen id={l.id} />
          <p className="intro">{l.intuition}</p>
          <LessonMaterial lesson={l} part="start" />
          <Insight lesson={l} part="visual" />
          <Insight lesson={l} part="reason" />
          <p>{l.explanation}</p>
          <Suspense fallback={<div className="equation">Loading equation…</div>}>
            <FormulaReader lesson={l} />
          </Suspense>
          <LessonMaterial lesson={l} part="explain" />
          <section className="example" data-step="3" tabIndex={-1}>
            <div className="eyebrow">Worked example</div>
            <h2>{l.example[0]}</h2>
            <ol>
              {l.example.slice(1).map((step, n) => (
                <li key={n}>{step}</li>
              ))}
            </ol>
          </section>
          <LessonMaterial lesson={l} part="example" />
          <Insight lesson={l} part="mistake" />
          <a href={'#/lab/' + c.id} className="lab-strip no-print">
            <Box />
            <div>
              <small>Companion lab · {c.title}</small>
              <strong>{c.labTitle}</strong>
            </div>
            <ArrowRight />
          </a>
          <Notes id={id} />
          <section className="lesson-questions" data-step="4" tabIndex={-1}>
            <h2>Try it yourself</h2>
            <p>
              Answer both questions to complete this lesson, or mark it complete after working on paper.
            </p>
            <Question lesson={l} kind="concept" initial={seed} />
            <Question lesson={l} kind="calculation" initial={seed} />
          </section>
          <LessonMaterial lesson={l} part="problems" track={track} />
          <section data-step="6" tabIndex={-1}>
            <Investigation chapter={c} lesson={l} />
            <ProjectPractice lesson={l} chapter={c} />
          </section>
          <Insight lesson={l} part="extension" />
          <div className="row actions no-print">
            <button
              className={'btn ' + (done ? 'secondary' : 'primary')}
              aria-pressed={done}
              onClick={() => change((old) => ({ ...old, done: toggle(old.done, l.id) }))}
            >
              {done ? <CheckCircle2 /> : <Check />}
              {done ? 'Lesson complete' : 'Mark complete'}
            </button>
            {pos === c.lessons.length - 1 && (
              <a className="link" href={'#/project/' + c.id}>
                Try the project <ArrowRight />
              </a>
            )}
          </div>
          <nav className="lesson-footer no-print" aria-label="Lesson navigation">
            {prev ? (
              <a href={lessonUrl(prev.id, track)}>
                <ArrowLeft />
                <span>
                  <small>Previous lesson</small>
                  {prev.title}
                </span>
              </a>
            ) : (
              <span />
            )}
            {next ? (
              <a href={lessonUrl(next.id, track)}>
                <span>
                  <small>Next lesson</small>
                  {next.title}
                </span>
                <ArrowRight />
              </a>
            ) : (
              <a href="#/progress">
                See my progress <ArrowRight />
              </a>
            )}
          </nav>
        </article>
      </div>
    </div>
  )
}
