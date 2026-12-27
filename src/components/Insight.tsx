import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import {
  Box,
  Target,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  TriangleAlert,
} from 'lucide-react'
import { getModel, modelLink } from '../spatial/catalog.ts'
import { loadGuides } from '../lib/guides.ts'
import type { Guide } from '../guides/paper.tsx'
import type { Lesson } from '../content/model.ts'
import { parent } from '../content/catalog.ts'
import { LoadGuard } from './LoadGuard.tsx'
import { ExpandFigure } from './ExpandFigure.tsx'
import { FigureTour } from './FigureTour.tsx'
import './insight.css'

const chapters = new Map<string, ReturnType<typeof make>>()
function make(id: string) {
  return lazy(async () => {
    const set = await loadGuides(id)
    return {
      default: ({ lesson, part }: Props) =>
        set[lesson.id] ? <Piece lesson={lesson} g={set[lesson.id]} part={part} /> : null,
    }
  })
}
type Props = { lesson: Lesson; part: 'visual' | 'reason' | 'mistake' | 'extension' | 'nav' }
export function Insight(props: Props) {
  const id = parent(props.lesson).id
  if (!chapters.has(id)) chapters.set(id, make(id))
  const Part = chapters.get(id)!
  const visual = props.part === 'visual'
  return (
    <LoadGuard notice={visual}>
      <Suspense fallback={visual ? <div className="figure-load">Loading diagram…</div> : null}>
        <Part {...props} />
      </Suspense>
    </LoadGuard>
  )
}

function Figure({ g, lesson }: { g: Guide; lesson: Lesson }) {
  const [label, min, max, step, initial, labels] = g.dial
  const [value, set] = useState(initial)
  const [mode, setMode] = useState<'dial' | 'motion' | 'tour'>('dial')
  const play = mode === 'motion'
  const direction = useRef(1)
  const { art, result, notice } = g.draw(value)
  const display = labels?.[Math.round((value - min) / step)] ?? String(value).replace(/^-/, '−')
  const safe = (v: number) => Number(Math.min(max, Math.max(min, v)).toFixed(6))
  const change = (v: number) => {
    setMode('dial')
    set(safe(v))
  }
  useEffect(() => {
    if (!play) return
    const handle = setInterval(
      () => {
        set((old) => {
          if (old >= max) direction.current = -1
          if (old <= min) direction.current = 1
          return safe(old + direction.current * step)
        })
      },
      Math.min(1100, Math.max(100, (5500 * step) / (max - min))),
    )
    return () => clearInterval(handle)
  }, [play, min, max, step])
  return (
    <figure className="study-figure" data-diagram="">
      <figcaption>
        <div>
          <div className="eyebrow">
            <span className="live-dot" /> Interactive figure
          </div>
          <h2>{g.title}</h2>
        </div>
        <div className="row no-print">
          <button
            className="icon-btn"
            type="button"
            title="Reset figure"
            aria-label="Reset figure"
            onClick={() => {
              direction.current = 1
              change(initial)
            }}
          >
            <RotateCcw />
          </button>
          <button
            className="round"
            type="button"
            title={play ? 'Pause figure' : 'Play figure'}
            aria-label={play ? 'Pause figure' : 'Play figure'}
            onClick={() => setMode(play ? 'dial' : 'motion')}
          >
            {play ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
        </div>
      </figcaption>
      <svg
        role="img"
        aria-label={g.title + '. ' + label + ' ' + display + '. ' + result + '. ' + notice}
        viewBox="0 0 520 240"
        className="sketch"
      >
        <title>{g.title}</title>
        {art}
      </svg>
      <div className="dial">
        <label htmlFor="visual-value">{label}</label>
        <output htmlFor="visual-value" aria-live="off">
          {display}
        </output>
        <div className="dial-track no-print">
          <button
            type="button"
            className="icon-btn"
            disabled={value <= min}
            aria-label="Decrease figure value"
            onClick={() => change(value - step)}
          >
            <ChevronLeft />
          </button>
          <input
            id="visual-value"
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            aria-valuetext={display}
            onChange={(e) => change(+e.target.value)}
          />
          <button
            type="button"
            className="icon-btn"
            disabled={value >= max}
            aria-label="Increase figure value"
            onClick={() => change(value + step)}
          >
            <ChevronRight />
          </button>
        </div>
      </div>
      <LoadGuard notice={false}>
        <FigureTour
          key={lesson.id}
          lesson={lesson}
          active={mode === 'tour'}
          show={(v) => {
            setMode('tour')
            set(v)
          }}
          close={() => setMode('dial')}
        />
      </LoadGuard>
      <div className="meaning" aria-live={mode !== 'dial' ? 'off' : 'polite'}>
        <strong>{result}</strong>
        <p>{notice}</p>
        <div className="figure-links row no-print">
          <a className="link" href={'#/challenge/' + lesson.id}>
            <Target />
            Figure challenge
          </a>
          <ExpandFigure
            g={g}
            lesson={lesson}
            value={value}
            change={change}
            pause={() => setMode('dial')}
            text
          />
          {getModel(lesson.id) && (
            <a className="link" href={modelLink(lesson.id, value)}>
              <Box />
              Open in 3D
            </a>
          )}
        </div>
      </div>
    </figure>
  )
}
function Jump() {
  return (
    <nav className="reading-nav no-print" aria-label="In this lesson">
      {['Idea', 'Figure', 'Rule', 'Examples', 'Checks', 'Problems', 'Project', 'Stretch'].map(
        (label, i) => (
          <button
            key={label}
            onClick={() => {
              const el = document.querySelector<HTMLElement>('[data-step="' + i + '"]')
              if (el) {
                el.focus({ preventScroll: true })
                el.scrollIntoView({
                  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'instant'
                    : 'smooth',
                  block: 'start',
                })
              }
            }}
          >
            {label}
          </button>
        ),
      )}
    </nav>
  )
}
function Piece({ g, part, lesson }: Props & { g: Guide }) {
  if (part === 'nav') return <Jump />
  if (part === 'visual')
    return (
      <div data-step="1" tabIndex={-1}>
        <Figure g={g} lesson={lesson} />
      </div>
    )
  if (part === 'reason')
    return (
      <section className="lesson-why" data-step="2" tabIndex={-1}>
        <div className="eyebrow">
          <span className="rule" /> From observation to rule
        </div>
        <h2>Why it works</h2>
        <p>{g.start}</p>
        <p>{g.principle}</p>
      </section>
    )
  if (part === 'mistake')
    return (
      <aside className="mistake">
        <TriangleAlert />
        <div>
          <strong>Watch for this</strong>
          <p>{g.caution}</p>
        </div>
      </aside>
    )
  return (
    <section data-step="7" tabIndex={-1} className="stretch">
      <div className="eyebrow">
        <Sparkles />
        Stretch problem
      </div>
      <h2>Take it further</h2>
      <p>{g.challenge}</p>
      <details className="nudge">
        <summary>
          <Lightbulb />
          Give me a clue <ChevronDown />
        </summary>
        <p>{g.hint}</p>
      </details>
      <details className="proof">
        <summary>
          Work through the solution <ChevronDown />
        </summary>
        <ol>
          {g.solution.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
      </details>
    </section>
  )
}
