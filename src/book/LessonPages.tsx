import { getLesson, parent } from '../content/catalog.ts'
import type { Lesson } from '../content/model.ts'
import { Explanation, WorkedExample } from '../lessons/Reading.tsx'
import { SolutionSteps } from '../lessons/SolutionSteps.tsx'
import type { LessonText } from '../lessons/text.ts'
import type { Guide } from '../guides/paper.tsx'
import { firstStage, lessonPage, url } from './pages.ts'

export type PageProps = { l: Lesson; i: number; text: LessonText; g: Guide; offset: number }

function Title({ l, i, section }: Pick<PageProps, 'l' | 'i'> & { section: string }) {
  return (
    <>
      <div className="eyebrow">
        Lesson {String(i + 1).padStart(2, '0')} · {section}
      </div>
      <h2 className="lesson-name">{l.title}</h2>
    </>
  )
}

export function Method({ l, i, text, offset }: PageProps) {
  return (
    <>
      <Title l={l} i={i} section="Understand" />
      <p className="lead">{text.goal}</p>
      <section className="recall">
        <h3>{text.recall[0]}</h3>
        <p>{text.recall[1]}</p>
      </section>
      <Explanation text={text} />
      <p className="crossref">
        <a href={'#' + l.id}>Return to the figure</a> ·{' '}
        <a href={'#examples-' + l.id}>Worked examples on page {offset + lessonPage(i) + 2}</a>
      </p>
    </>
  )
}

export function Examples({ l, i, text, offset, g }: PageProps) {
  return (
    <>
      <Title l={l} i={i} section="Worked examples" />
      <section className="example">
        <h3>{l.example[0]}</h3>
        <ol className="steps">
          {l.example.slice(1).map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <WorkedExample example={text.example} />
      <aside>
        <strong>Watch for this. </strong>
        {g.caution}
      </aside>
      <p className="crossref">
        <a href={'#method-' + l.id}>Review the method</a> ·{' '}
        <a href={'#checks-' + l.id}>Try the checks on page {offset + lessonPage(i) + 3}</a>
      </p>
    </>
  )
}

export function Problems({ l, i, text, offset }: PageProps) {
  return (
    <>
      <Title l={l} i={i} section="More problems" />
      <p className="lead">Show your working. Use the hints when you need a starting point.</p>
      <ol className="practice-list">
        {text.exercises.map(([title, question, hint], n) => (
          <li key={title} id={'problem-' + l.id + '-' + n}>
            <h3>
              <a href={'#solution-' + l.id + '-' + n}>{title}</a>
            </h3>
            <p>{question}</p>
            <p className="clue">
              <b>Hint </b>
              {hint}
            </p>
            <div className="write big" />
          </li>
        ))}
      </ol>
      <p className="crossref">
        <a href={'#examples-' + l.id}>Worked examples</a> ·{' '}
        <a href={'#solutions-' + l.id}>Solutions on page {offset + lessonPage(i) + 5}</a>
      </p>
    </>
  )
}

export function Answers({ l, i, text, offset }: PageProps) {
  const [id, explanation] = text.connection
  const related = getLesson(id)!
  const href = offset || parent(l) === parent(related) ? '#' + id : url('lesson/' + id)
  return (
    <>
      <Title l={l} i={i} section="Solutions to the additional problems" />
      <ol className="practice-list">
        {text.exercises.map((exercise, n) => (
          <li key={exercise[0]} id={'solution-' + l.id + '-' + n}>
            <h3>
              <a href={'#problem-' + l.id + '-' + n}>{exercise[0]}</a>
            </h3>
            <SolutionSteps exercise={exercise} />
          </li>
        ))}
      </ol>
      <section className="connection">
        <h3>
          <a href={href}>{related.title}</a>
        </h3>
        <p>{explanation}</p>
      </section>
      <p className="crossref">
        <a href={'#problems-' + l.id}>Back to the problems</a> ·{' '}
        <a href={'#investigate-' + l.id}>Investigation · {offset + firstStage + i}</a> ·{' '}
        <a href={'#tour-' + l.id}>Visual guide</a> · <a href={'#' + l.id}>Start of lesson</a>
      </p>
    </>
  )
}
