import { useState } from 'react'
import { ArrowRight, ChevronDown, Lightbulb } from 'lucide-react'
import { getLesson } from '../content/catalog.ts'
import { lessonUrl } from '../content/paths.ts'
import { ExerciseBody } from './ExerciseBody.tsx'
import type { LessonText } from '../lessons/text.ts'
import { Explanation, WorkedExample } from '../lessons/Reading.tsx'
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
          <li className="extra-problem" key={exercise[0]}>
            <h3>{exercise[0]}</h3>
            <ExerciseBody exercise={exercise} />
          </li>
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
