import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Lightbulb,
  RotateCcw,
  Target,
} from 'lucide-react'
import { challenges } from '../challenges/index.ts'
import { matches } from '../challenges/task.ts'
import type { Lesson } from '../content/model.ts'
import { lessons } from '../content/catalog.ts'
import type { Guide } from '../guides/paper.tsx'
import { solveFigure } from '../lib/progress.ts'
import { useStudy } from '../lib/study.tsx'
import { ExpandFigure } from './ExpandFigure.tsx'

export default function Board({ lesson, g }: { lesson: Lesson; g: Guide }) {
  const { s, change } = useStudy()
  const task = challenges[lesson.id]
  const [label, min, max, step, start, labels] = g.dial
  const [value, set] = useState(start)
  const [mode, status] = useState<'working' | 'missed' | 'correct' | 'answer'>('working')
  const [hint, help] = useState(false)
  const { art, result, notice } = g.draw(value)
  const display = labels?.[Math.round((value - min) / step)] ?? String(value).replace(/^-/, '−')
  const states = [
    ...lessons.slice(lessons.indexOf(lesson) + 1),
    ...lessons.slice(0, lessons.indexOf(lesson)),
  ]
  const next = states.find((l) => !s.figures.includes(l.id))
  function move(v: number) {
    set(Number(Math.max(min, Math.min(max, v)).toFixed(6)))
    status('working')
  }
  function reset() {
    move(start)
    help(false)
  }
  function check() {
    const ok = matches(task, value)
    status(ok ? 'correct' : 'missed')
    if (ok) change((old) => solveFigure(old, lesson.id))
    else help(true)
  }
  const resolved = mode === 'correct' || mode === 'answer'
  return (
    <>
      <p className="task-prompt">{task.prompt}</p>
      <div className="task-layout">
        <figure className="study-figure">
          <figcaption>
            <h2>{g.title}</h2>
            <div className="row no-print">
              <ExpandFigure g={g} lesson={lesson} value={value} change={move} />
              <button
                type="button"
                aria-label="Reset challenge"
                className="icon-btn"
                title="Reset challenge"
                onClick={reset}
              >
                <RotateCcw />
              </button>
            </div>
          </figcaption>
          <svg
            className="sketch"
            role="img"
            aria-label={g.title + '. ' + result + '. ' + notice}
            viewBox="0 0 520 240"
          >
            {art}
          </svg>
          <div className="dial">
            <label htmlFor="challenge-dial">{label}</label>
            <output htmlFor="challenge-dial" aria-live="off">
              {display}
            </output>
            <div className="dial-track no-print">
              <button
                type="button"
                className="icon-btn"
                aria-label="Decrease setting"
                disabled={value <= min}
                onClick={() => move(value - step)}
              >
                <ChevronLeft />
              </button>
              <input
                id="challenge-dial"
                type="range"
                value={value}
                aria-valuetext={display}
                min={min}
                max={max}
                step={step}
                onChange={(e) => move(+e.target.value)}
              />
              <button
                type="button"
                className="icon-btn"
                aria-label="Increase setting"
                disabled={value >= max}
                onClick={() => move(value + step)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          <div className="meaning" aria-live="polite">
            <strong>{result}</strong>
            <p>{notice}</p>
          </div>
        </figure>
        <section className="panel task-check" aria-label="Check your diagram">
          <div className="eyebrow">
            <Target />
            Your solution
          </div>
          <div className="task-response" role="status">
            {resolved ? (
              <>
                <h2>{mode === 'correct' ? 'That works!' : 'Worked solution'}</h2>
                <p>{task.why}</p>
                {mode === 'answer' && <p>Viewing an answer gives no credit. Reset to try it yourself.</p>}
              </>
            ) : (
              <>
                <h2>{mode === 'missed' ? 'Try another setting' : 'Find a setting'}</h2>
                <p>
                  {mode === 'missed'
                    ? 'This position misses the target. Use the clue and adjust the diagram.'
                    : 'Move the slider or use the arrow buttons. Compare the result with the question, then check your setting.'}
                </p>
              </>
            )}
          </div>
          {resolved ? (
            <div className="stack">
              {mode === 'correct' && (
                <a className="btn primary" href={next ? '#/challenge/' + next.id : '#/progress'}>
                  {next ? 'Next challenge' : 'See my progress'}
                  <ArrowRight />
                </a>
              )}
              <button
                className={'btn ' + (mode === 'correct' ? 'secondary' : 'primary')}
                type="button"
                onClick={reset}
              >
                <RotateCcw />
                Try again
              </button>
            </div>
          ) : (
            <>
              <div className="stack">
                <button type="button" className="btn primary" onClick={check}>
                  <CheckCircle2 />
                  Check diagram
                </button>
                <button className="link" type="button" aria-expanded={hint} onClick={() => help(!hint)}>
                  <Lightbulb />
                  {hint ? 'Hide clue' : 'Give me a clue'}
                </button>
              </div>
              {hint && <aside className="task-hint">{task.clue}</aside>}
              <button
                type="button"
                className="link task-show"
                onClick={() => {
                  set(task.solutions[0])
                  status('answer')
                }}
              >
                <Eye />
                Show solution
              </button>
            </>
          )}
        </section>
      </div>
    </>
  )
}
