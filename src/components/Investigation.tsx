import { lazy, Suspense, useId, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, PencilLine } from 'lucide-react'
import type { Chapter, Lesson } from '../content/model.ts'
import { lessonUrl } from '../content/paths.ts'
import type { Approach, Investigation as StudyCase, Stage } from '../investigations/model.ts'
import { choices } from '../lib/answers.ts'
import { solveStage } from '../lib/progress.ts'
import { useStudy } from '../lib/study.tsx'
import { ExerciseBody } from './ExerciseBody.tsx'
import { LoadGuard } from './LoadGuard.tsx'
import './investigation.css'

type Props = { chapter: Chapter; lesson?: Lesson; start?: Lesson }
const cases = import.meta.glob<StudyCase>(['../investigations/*.ts', '!../investigations/model.ts'], {
  import: 'default',
})

function load(id: string) {
  return lazy(async () => {
    const data = await cases['../investigations/' + id + '.ts']()
    return {
      default: ({ chapter, lesson, start }: Props) =>
        lesson ? (
          <section className="investigation single-step">
            <div className="eyebrow">Project · {chapter.project[0]}</div>
            <Activity lesson={lesson} stage={data.stages[lesson.id]} />
            <a href={'#/project/' + chapter.id + '/' + lesson.id} className="link no-print">
              Explore all six steps <ArrowRight />
            </a>
          </section>
        ) : (
          <Guide chapter={chapter} data={data} start={start} />
        ),
    }
  })
}
const readers = new Map<string, ReturnType<typeof load>>()

export function Investigation(props: Props) {
  const id = props.chapter.id
  if (!readers.has(id)) readers.set(id, load(id))
  const Reader = readers.get(id)!
  return (
    <LoadGuard notice>
      <Suspense fallback={<p role="status">Loading the investigation…</p>}>
        <Reader key={props.lesson?.id ?? props.start?.id ?? id} {...props} />
      </Suspense>
    </LoadGuard>
  )
}

function Activity({ lesson, stage }: { lesson: Lesson; stage: Stage }) {
  const { s, change } = useStudy()
  const id = useId()
  const [selected, select] = useState<Approach>()
  const [verified, verify] = useState(false)
  const [prompt, ...options] = stage.decision
  const [correct] = options
  const solved = s.investigations.includes(lesson.id)

  function choose(option: Approach) {
    select(option)
    if (option === correct && verified) change((old) => solveStage(old, lesson.id))
  }

  function check(right: boolean) {
    verify(right)
    if (right && selected === correct) change((old) => solveStage(old, lesson.id))
  }

  return (
    <div className="investigation-step">
      <div className="step-method">
        <h3>{stage.task[0]}</h3>
        <p>{stage.idea}</p>
        <fieldset>
          <legend>{prompt}</legend>
          <div className="choice-list no-print">
            {choices(
              lesson.id,
              options.map(([method]) => method),
            ).map((method, i) => {
              const option = options.find(([label]) => method === label)!
              return (
                <label
                  key={method}
                  className={
                    selected === option ? (option === correct ? 'chosen-correct' : 'chosen-wrong') : ''
                  }
                >
                  <input
                    type="radio"
                    name={id}
                    aria-label={method}
                    checked={selected === option}
                    onChange={() => choose(option)}
                  />
                  <span>{'ABC'[i]}</span>
                  {method}
                </label>
              )
            })}
          </div>
          <p className="print-method">
            <strong>Suggested approach. </strong>
            {correct[0]}
            <br />
            {correct[1]}
          </p>
        </fieldset>
        <div role="status" className="no-print">
          {selected && (
            <p className={selected === correct ? 'feedback good' : 'warning'}>
              <strong>{selected === correct ? 'Good choice. ' : 'Try another approach. '}</strong>
              {selected[1]}
            </p>
          )}
        </div>
      </div>
      <div className="step-question">
        <h4>Use the method</h4>
        <ExerciseBody exercise={stage.task} onCheck={check} />
        <div role="status" className="no-print">
          {solved ? (
            <p className="stage-solved">
              <CheckCircle2 /> Step solved
            </p>
          ) : (
            <p className="step-instruction">Choose a method and check your answer to save this step.</p>
          )}
        </div>
      </div>
    </div>
  )
}

function Guide({ chapter, data, start }: { chapter: Chapter; data: StudyCase; start?: Lesson }) {
  const { s } = useStudy()
  const lessons = chapter.lessons
  const count = lessons.filter((lesson) => s.investigations.includes(lesson.id)).length
  const [active, set] = useState(() => {
    if (start) return lessons.indexOf(start)
    const next = lessons.findIndex((lesson) => !s.investigations.includes(lesson.id))
    return next === -1 ? lessons.length : next
  })
  const current = lessons[active]
  const heading = useRef<HTMLHeadingElement>(null)

  function move(index: number) {
    set(index)
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <section className="investigation guided">
      <div className="section-title">
        <h2>Guided investigation</h2>
        <span>
          {count} of {lessons.length} solved
        </span>
      </div>
      <p>{data.introduction}</p>
      <nav aria-label="Investigation steps" className="stage-nav no-print">
        {lessons.map((lesson, i) => (
          <button key={lesson.id} aria-pressed={i === active} onClick={() => move(i)}>
            {s.investigations.includes(lesson.id) ? (
              <CheckCircle2 aria-label="Solved" role="img" />
            ) : (
              <span>{i + 1}</span>
            )}
            {lesson.title}
          </button>
        ))}
        <button aria-pressed={!current} onClick={() => move(lessons.length)}>
          <PencilLine /> Final question
        </button>
      </nav>
      <h3 className="stage-heading no-print" ref={heading} tabIndex={-1}>
        {current ? 'Step ' + (active + 1) + ' · ' + current.title : 'Put the results together'}
      </h3>
      {lessons.map((lesson, i) => (
        <div key={lesson.id} hidden={active !== i} className="stage-panel">
          <Activity lesson={lesson} stage={data.stages[lesson.id]} />
        </div>
      ))}
      <div className="stage-panel conclusion" hidden={!!current}>
        <h3>{data.conclusion[0]}</h3>
        <ExerciseBody exercise={data.conclusion} />
      </div>
      <div className="stage-actions no-print">
        {active > 0 && (
          <button className="link" onClick={() => move(active - 1)}>
            <ArrowLeft /> Previous step
          </button>
        )}
        {current && (
          <>
            <a className="link" href={lessonUrl(current.id, s.path)}>
              Review lesson <ArrowRight />
            </a>
            <button className="btn primary small" onClick={() => move(active + 1)}>
              {active + 1 === lessons.length ? 'Final question' : 'Next step'} <ArrowRight />
            </button>
          </>
        )}
      </div>
    </section>
  )
}
