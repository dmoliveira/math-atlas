import { useState, type FormEvent } from 'react'
import { CheckCircle2, Lightbulb, RotateCcw } from 'lucide-react'
import { grade, choices } from '../lib/answers.ts'
import { type Lesson, variant } from '../content/model.ts'
import { attempt, type Kind } from '../lib/progress.ts'
import { ChoiceHelp } from './ChoiceHelp.tsx'
import { useStudy } from '../lib/study.tsx'

export function Question({
  lesson: l,
  kind,
  initial = 0,
  session = false,
  onAnswer,
}: {
  lesson: Lesson
  kind: Kind
  initial?: number
  session?: boolean
  onAnswer?: (firstTry: boolean) => void
}) {
  const { change } = useStudy()
  const [seed, set] = useState(initial)
  const [answer, input] = useState('')
  const [status, feedback] = useState<'idle' | 'invalid' | 'again' | 'correct' | 'solution'>('idle')
  const [hint, showHint] = useState(false)
  const [misses, miss] = useState(0)
  const [usedHint, markHint] = useState(false)
  const [question, value, tip, reason] = variant(l, seed)
  const [prompt, correct, a, b, why] = l.check
  const concept = kind === 'concept'
  const solved = status === 'correct'
  const finished = solved || status === 'solution'
  function submit(e: FormEvent) {
    e.preventDefault()
    if (finished) return
    const result = concept
      ? !answer
        ? 'invalid'
        : answer === correct
          ? 'correct'
          : 'again'
      : grade(answer, value)
    feedback(result)
    if (result === 'invalid') return
    change((s) => attempt(s, l.id, kind, result === 'correct'))
    if (result === 'correct') onAnswer?.(misses === 0 && !usedHint)
    else miss((n) => n + 1)
  }
  function reset() {
    set(seed + 1)
    input('')
    feedback('idle')
    miss(0)
    showHint(false)
    markHint(false)
  }
  function reveal() {
    if (!misses) change((s) => attempt(s, l.id, kind, false))
    feedback('solution')
    onAnswer?.(false)
  }
  return (
    <form className="question" onSubmit={submit}>
      <div className="eyebrow">
        {concept ? 'Concept check' : 'Calculation'}
        {solved && (
          <span className="success">
            <CheckCircle2 />
            Correct
          </span>
        )}
      </div>
      <fieldset disabled={finished}>
        <legend>{concept ? prompt : question}</legend>
        {concept ? (
          <div className="choice-list">
            {choices(l.id, [correct, a, b], seed).map((v, i) => (
              <label
                key={v}
                className={
                  (finished && v === correct
                    ? 'chosen-correct '
                    : status === 'again' && answer === v
                      ? 'chosen-wrong '
                      : '') + (answer === v ? 'chosen' : '')
                }
              >
                <input
                  type="radio"
                  value={v}
                  name={'option-' + l.id}
                  checked={answer === v}
                  onChange={() => {
                    input(v)
                    feedback('idle')
                  }}
                />
                <span>{'ABC'[i]}</span>
                {v}
              </label>
            ))}
          </div>
        ) : (
          <>
            <input
              className="answer"
              aria-label="Your answer"
              type="text"
              autoComplete="off"
              spellCheck={false}
              value={answer}
              placeholder="Enter your answer"
              onChange={(e) => {
                input(e.target.value)
                feedback('idle')
              }}
            />
            <small>
              Enter a number or fraction, such as −0.5 or −1/2. Round to three decimal places if needed.
            </small>
          </>
        )}
      </fieldset>
      {!finished && (
        <div className="row no-print">
          <button type="submit" className="btn primary small">
            Check answer
          </button>
          {!concept && (
            <button
              className="text-btn"
              type="button"
              aria-expanded={hint}
              onClick={() => {
                markHint(true)
                showHint(!hint)
              }}
            >
              <Lightbulb />
              {hint ? 'Hide hint' : 'Hint'}
            </button>
          )}
          <button className="text-btn" type="button" onClick={reveal}>
            Show solution
          </button>
        </div>
      )}
      <div aria-live="polite" aria-atomic="true">
        {status === 'invalid' && (
          <p className="warning">
            {concept
              ? 'Choose an option to check.'
              : 'Enter a finite number or a fraction with a nonzero denominator.'}
          </p>
        )}
        {status === 'again' && (
          <p className="warning">
            <strong>Try again. </strong>
            {concept ? <ChoiceHelp lesson={l} answer={answer} /> : tip}
          </p>
        )}
        {hint && !finished && status !== 'again' && <p className="hint">{tip}</p>}
        {finished && (
          <div className={'feedback ' + (solved ? 'good' : '')}>
            <strong>
              {solved ? 'Correct. ' : 'Solution. '}
              {concept ? correct : Number(value.toFixed(5))}
            </strong>
            <p>{concept ? why : reason}</p>
            {!session && (
              <button type="button" className="link" onClick={reset}>
                <RotateCcw />
                {concept ? 'Try again' : 'New numbers'}
              </button>
            )}
          </div>
        )}
      </div>
    </form>
  )
}
