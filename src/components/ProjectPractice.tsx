import { lazy, Suspense, useId, useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, ChevronDown, Lightbulb, RotateCcw } from 'lucide-react'
import type { ChapterTasks, Task } from '../applications/task.ts'
import type { Chapter, Lesson } from '../content/model.ts'
import { grade } from '../lib/answers.ts'
import { useStudy } from '../lib/study.tsx'
import { lessonUrl } from '../content/paths.ts'
import { LoadGuard } from './LoadGuard.tsx'
import './project-practice.css'

const Scene = lazy(() => import('../art/ProjectArt.tsx'))
export function ProjectPicture({ id }: { id: string }) {
  return (
    <LoadGuard notice={false}>
      <Suspense fallback={<div className="project-art" />}>
        <Scene id={id} />
      </Suspense>
    </LoadGuard>
  )
}

const files = import.meta.glob<ChapterTasks>(['../applications/*.ts', '!../applications/task.ts'], {
  import: 'default',
})
const content = new Map<string, ReturnType<typeof chapterSection>>()
type Props = { chapter: Chapter; lesson?: Lesson }
function chapterSection(id: string) {
  return lazy(async () => {
    const tasks = await files['../applications/' + id + '.ts']()
    return {
      default: ({ chapter, lesson }: Props) =>
        lesson ? (
          <Problem lesson={lesson} chapter={chapter} task={tasks[lesson.id]} />
        ) : (
          <ProjectList chapter={chapter} tasks={tasks} />
        ),
    }
  })
}
export function ProjectPractice(props: Props) {
  const id = props.chapter.id
  if (!content.has(id)) content.set(id, chapterSection(id))
  const Practice = content.get(id)!
  return (
    <LoadGuard notice>
      <Suspense fallback={<p className="no-print">Loading project practice…</p>}>
        <Practice {...props} />
      </Suspense>
    </LoadGuard>
  )
}
function ProjectList({ chapter: c, tasks }: { chapter: Chapter; tasks: ChapterTasks }) {
  const { s } = useStudy()
  const count = c.lessons.filter((l) => s.applied.includes(l.id)).length
  return (
    <section className="project-practice" aria-label="Project practice">
      <div className="row spread">
        <h2>Project practice</h2>
        <strong>
          {count} / {c.lessons.length} solved
        </strong>
      </div>
      <progress value={count} max={c.lessons.length} aria-label="Project problems solved" />
      <p>Try any of these optional problems. Each one uses a different lesson from this chapter.</p>
      {c.lessons.map((l, i) => (
        <Problem key={l.id} lesson={l} chapter={c} task={tasks[l.id]} index={i} />
      ))}
    </section>
  )
}
function Problem({
  lesson: l,
  chapter: c,
  task: a,
  index,
}: {
  lesson: Lesson
  chapter: Chapter
  task: Task
  index?: number
}) {
  const { s, change } = useStudy()
  const solved = s.applied.includes(l.id)
  const [answer, enter] = useState('')
  const [status, mark] = useState<'invalid' | 'again' | 'correct' | 'shown' | ''>('')
  const [hint, request] = useState(false)
  const id = useId()
  const single = index === undefined
  const finished = status === 'shown' || status === 'correct'
  const reset = () => {
    mark('')
    request(false)
    enter('')
    requestAnimationFrame(() => document.getElementById(id)?.focus())
  }
  function check(e: FormEvent) {
    e.preventDefault()
    const outcome = grade(answer, a.answer)
    mark(outcome)
    if (outcome === 'correct') {
      change((old) => (old.applied.includes(l.id) ? old : { ...old, applied: [...old.applied, l.id] }))
    }
  }
  return (
    <details className={'application' + (single ? ' lesson-application' : '')}>
      <summary>
        {single ? (
          <ProjectPicture id={c.id} />
        ) : (
          <span className="problem-number">{String(index + 1).padStart(2, '0')}</span>
        )}
        <span className="problem-title">
          <small>{single ? 'Project practice · Optional' : l.title}</small>
          <strong>{a.title}</strong>
        </span>
        {solved && <CheckCircle2 className="problem-solved" aria-label="Solved" role="img" />}
        <ChevronDown />
      </summary>
      <div className="problem-body">
        <p id={id + '-prompt'}>{a.question}</p>
        <form onSubmit={check} aria-label={a.title}>
          {!finished && (
            <>
              <div className="problem-entry">
                <input
                  className="answer"
                  id={id}
                  type="text"
                  autoComplete="off"
                  placeholder="Answer"
                  value={answer}
                  maxLength={48}
                  aria-label={'Answer for ' + a.title}
                  aria-describedby={id + '-prompt ' + id + '-unit ' + id + '-help'}
                  onChange={(e) => {
                    enter(e.target.value)
                    mark('')
                  }}
                />
                <span id={id + '-unit'}>{a.unit}</span>
              </div>
              <small id={id + '-help'}>
                Enter a number or fraction. Round to three decimal places if needed.
              </small>
              <div className="row no-print">
                <button type="submit" className="btn primary small">
                  Check result
                </button>
                <button
                  className="text-btn"
                  type="button"
                  aria-expanded={hint || status === 'again'}
                  onClick={() => {
                    request(!(hint || status === 'again'))
                    mark('')
                  }}
                >
                  <Lightbulb />
                  {hint || status === 'again' ? 'Hide clue' : 'Get a clue'}
                </button>
                <button className="text-btn" type="button" onClick={() => mark('shown')}>
                  Show reasoning
                </button>
              </div>
            </>
          )}
          <div aria-live="polite" aria-atomic="true">
            {status === 'invalid' ? (
              <p className="warning">Enter a number or a fraction with a nonzero denominator.</p>
            ) : finished ? (
              <div className={'feedback' + (status === 'correct' ? ' good' : '')}>
                <strong>{status === 'correct' ? 'Correct.' : 'Worked solution'}</strong>
                <p>{a.solution}</p>
                <button type="button" className="text-btn" onClick={reset}>
                  <RotateCcw /> Try again
                </button>
              </div>
            ) : status === 'again' || hint ? (
              <p className={status === 'again' ? 'warning' : 'hint'}>
                <strong>{status === 'again' ? 'Try again. ' : 'Clue. '}</strong>
                {a.hint}
              </p>
            ) : null}
          </div>
        </form>
        <a href={single ? '#/project/' + c.id : lessonUrl(l.id, s.path)} className="link">
          {single ? 'Project · ' + c.project[0] : 'Review · ' + l.title} <ArrowRight />
        </a>
      </div>
    </details>
  )
}
