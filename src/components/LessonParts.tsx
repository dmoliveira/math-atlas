import { useState, type FormEvent } from 'react'
import { ArrowRight, ChevronDown, Lightbulb, PencilLine } from 'lucide-react'
import { getLesson } from '../content/catalog.ts'
import { lessonUrl } from '../content/paths.ts'
import { grade } from '../lib/answers.ts'
import type { Exercise, LessonText } from '../lessons/text.ts'
import { Explanation, SolutionSteps, WorkedExample } from '../lessons/Reading.tsx'
import 'katex/dist/katex.min.css'

type Part = 'start' | 'explain' | 'example' | 'problems' | 'review'
type Props = { part: Part; track?: string; text?: LessonText }

function Warmup({ text }: { text: LessonText }) {
  return (
    <div className="warmup">
      <p>
        <strong>Your goal. </strong>
        {text.goal}
      </p>
      <details>
        <summary>
          <Lightbulb />
          <span>{text.recall[0]}</span>
          <ChevronDown />
        </summary>
        <p>{text.recall[1]}</p>
      </details>
    </div>
  )
}

function AnswerBox({ answer, title }: { answer: number; title: string }) {
  const [input, enter] = useState('')
  const [result, show] = useState<ReturnType<typeof grade>>()
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    show(grade(input, answer))
  }
  return (
    <form className="exercise-input no-print" onSubmit={submit}>
      <input
        value={input}
        onChange={(event) => {
          enter(event.target.value)
          show(undefined)
        }}
        aria-label={'Answer for ' + title}
        placeholder="Number or fraction"
        autoComplete="off"
        spellCheck={false}
      />
      <button className="btn secondary small" type="submit" aria-label={'Check ' + title}>
        Check
      </button>
      <div role="status">
        {result === 'correct' && (
          <p className="correct">Correct. Compare your steps with the worked answer.</p>
        )}
        {result === 'again' && <p>Try again. Use the hint to check your setup.</p>}
        {result === 'invalid' && <p>Enter a number or a fraction such as 3/4.</p>}
      </div>
    </form>
  )
}

function Problem({ exercise }: { exercise: Exercise }) {
  const [title, question, hint, , answer] = exercise
  return (
    <li className="extra-problem">
      <h3>{title}</h3>
      <p>{question}</p>
      {answer !== undefined && <AnswerBox title={title} answer={answer} />}
      <details className="no-print">
        <summary>
          <Lightbulb /> Hint <ChevronDown />
        </summary>
        <p>{hint}</p>
      </details>
      <details className="no-print">
        <summary>
          <PencilLine /> Worked answer <ChevronDown />
        </summary>
        <SolutionSteps exercise={exercise} />
      </details>
    </li>
  )
}

function Problems({ text, track }: { text: LessonText; track?: string }) {
  const [id, why] = text.connection
  return (
    <section className="extra-practice" data-step="5" tabIndex={-1}>
      <h2>More problems</h2>
      <p>
        Enter a number or fraction, or round to three decimal places. For written answers, compare your
        reasoning with the worked solution.
      </p>
      <ol className="exercises">
        {text.exercises.map((exercise) => (
          <Problem key={exercise[0]} exercise={exercise} />
        ))}
      </ol>
      <div className="lesson-connection">
        <p>{why}</p>
        <a href={lessonUrl(id, track)} className="link">
          {getLesson(id)!.title} <ArrowRight />
        </a>
      </div>
    </section>
  )
}

export function Material({ text, part, track }: Props) {
  if (!text) return null
  if (part === 'start') return <Warmup text={text} />
  if (part === 'explain') return <Explanation text={text} interactive />
  if (part === 'example') return <WorkedExample example={text.example} />
  if (part === 'problems') return <Problems text={text} track={track} />
  return (
    <>
      <Explanation text={text} interactive />
      <WorkedExample example={text.example} />
      <Problems text={text} track={track} />
    </>
  )
}
