import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Target,
  Printer,
  PencilLine,
  RefreshCw,
  RotateCcw,
} from 'lucide-react'
import { chapters, lessons, parent, getChapter } from '../content/catalog.ts'
import { diagnostic, lessonUrl } from '../content/paths.ts'
import type { Lesson } from '../content/model.ts'
import { choices } from '../lib/answers.ts'
import { useStudy } from '../lib/study.tsx'
import { ready } from '../lib/progress.ts'
import { ChoiceHelp } from './ChoiceHelp.tsx'
import { StudyAid } from './LessonMaterial.tsx'
import { Question } from './Questions.tsx'
import { Breadcrumbs, Empty, Heading, ProgressBar, SectionTitle } from './Elements.tsx'

export function Placement() {
  const [answers, record] = useState<string[]>([])
  const l = diagnostic[answers.length]
  const correct = answers.map((x, i) => x === diagnostic[i].check[1])
  const gaps = diagnostic.filter((_, i) => !correct[i])
  const [prompt, good, a, b] = l?.check ?? []
  return (
    <div className="page reading">
      <Breadcrumbs items={[['Home', '#/']]} />
      {!l ? (
        <>
          <Heading
            kicker="Your starting point"
            title={gaps.length ? 'Begin with ' + gaps[0].title.toLowerCase() : 'Try a specialist path'}
            description={
              correct.filter(Boolean).length +
              ' of ' +
              diagnostic.length +
              ' correct. This quick check samples one idea per core topic and does not change your progress.'
            }
          />
          <div className="row">
            <a
              href={gaps.length ? lessonUrl(gaps[0].id, 'foundations') : '#/topics'}
              className="btn primary"
            >
              {gaps.length ? 'Open lesson' : 'Browse topics'}
              <ArrowRight />
            </a>
            <button className="btn secondary" onClick={() => record([])}>
              <RotateCcw />
              Retake
            </button>
          </div>
          <section className="block">
            <h2>Review your results</h2>
            {diagnostic.map((item, i) => (
              <div className="review-line" key={item.id}>
                <span>
                  {correct[i] ? (
                    <CheckCircle2 aria-label="Correct" />
                  ) : (
                    <RefreshCw aria-label="Revisit" />
                  )}
                </span>
                <div>
                  <a href={lessonUrl(item.id, 'foundations')}>{item.title}</a>
                  <p>{item.check[0]}</p>
                  {!correct[i] && (
                    <p className="warning">
                      {answers[i] === 'I’m not sure' ? (
                        'You flagged this for review.'
                      ) : (
                        <>
                          <strong>You chose {answers[i]}. </strong>
                          <ChoiceHelp lesson={item} answer={answers[i]} />
                        </>
                      )}
                    </p>
                  )}
                  <p>
                    <strong>{item.check[1]}.</strong> {item.check[4]}
                  </p>
                </div>
              </div>
            ))}
          </section>
        </>
      ) : (
        <>
          <Heading
            title="Find my level"
            description="Eight quick questions suggest a place to start. Choose “I’m not sure” to flag a topic to revisit."
          />
          <div className="panel placement" key={l.id}>
            <div className="eyebrow">
              {answers.length + 1} / {diagnostic.length} · {parent(l).title}
            </div>
            <ProgressBar total={diagnostic.length} value={answers.length} />
            <h2 aria-live="polite">{prompt}</h2>
            <div className="choice-list">
              {[...choices(l.id, [good, a, b]), 'I’m not sure'].map((x) => (
                <button key={x} onClick={() => record([...answers, x])}>
                  {x}
                </button>
              ))}
            </div>
            {answers.length > 0 && (
              <button className="link" onClick={() => record(answers.slice(0, -1))}>
                Previous question
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
export function Practice() {
  const { s } = useStudy()
  const due = ready(s)
  const saved = s.saved.filter((x) => x.startsWith('lesson/')).length
  return (
    <div className="page">
      <Heading
        kicker="Practice"
        title="Test your understanding"
        description="Solve a short set, reveal the reasoning, then try fresh numbers. Questions you miss go into your review queue."
      >
        <div className="topic-tools">
          <a className="btn secondary" href="#/challenges">
            <Target />
            Figure challenges
          </a>
          <a className="btn secondary" href="#/sheet/numbers/1">
            <Printer />
            Problem sets
          </a>
        </div>
      </Heading>
      <div className="grid3">
        <a href="#/practice/mixed" className="panel practice-link">
          <PencilLine />
          <h3>Mixed practice</h3>
          <p>Ten questions from topics you’ve visited. New here? Start with the basics.</p>
          <span className="link">
            Start a set <ArrowRight />
          </span>
        </a>
        <a href="#/practice/review" className="panel practice-link">
          <Clock3 />
          <h3>Review queue</h3>
          <p>
            {due.length
              ? due.length + ' lessons due for review. Revisit up to ten in this session.'
              : 'Nothing due today. Review questions appear after your first attempts.'}
          </p>
          <span className="link">
            View reviews <ArrowRight />
          </span>
        </a>
        <a href={saved ? '#/practice/saved' : '#/saved'} className="panel practice-link">
          <RefreshCw />
          <h3>Bookmarked lessons</h3>
          <p>
            {saved
              ? saved + ' saved lessons available for focused practice.'
              : 'Bookmark individual lessons to build a personal question set.'}
          </p>
          <span className="link">
            {saved ? 'Practise bookmarks' : 'See bookmarks'} <ArrowRight />
          </span>
        </a>
      </div>
      <section className="block">
        <SectionTitle to="#/level" label="Find my level">
          Practise by topic
        </SectionTitle>
        <div className="grid2 compact">
          {chapters.map((c) => (
            <a className="topic-link" key={c.id} href={'#/practice/' + c.id}>
              {c.title}
              <ArrowRight />
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
type Task = { lesson: Lesson; concept: boolean; seed: number }
function shuffle(items: Lesson[]) {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[list[i], list[j]] = [list[j], list[i]]
  }
  return list
}
export function Session({ mode }: { mode: string }) {
  const { s } = useStudy()
  const c = getChapter(mode)
  const make = (): Task[] => {
    const tried = lessons.filter((l) => s.cards[l.id] || s.done.includes(l.id))
    const mixed = tried.length >= 5 ? tried : lessons.slice(0, 12)
    const pool = c
      ? c.lessons
      : mode === 'review'
        ? ready(s)
        : mode === 'saved'
          ? lessons.filter((l) => s.saved.includes('lesson/' + l.id))
          : mixed
    const picked = mode === 'review' ? pool.slice(0, 10) : shuffle(pool).slice(0, 10)
    return picked
      .flatMap((lesson, i) => {
        const card = s.cards[lesson.id]
        const seed = Math.floor(Math.random() * 40)
        if (mode === 'review' && card?.retry?.length) {
          return card.retry.map((k) => ({ lesson, concept: k === 'concept', seed }))
        }
        const concept = mode === 'review' ? !!card?.calculation && !card?.concept : i % 2 === 0
        const first = { lesson, concept, seed }
        return c || mode === 'saved' || (mode === 'mixed' && picked.length < 10)
          ? [first, { lesson, concept: !concept, seed }]
          : [first]
      })
      .slice(0, mode === 'mixed' ? 10 : 20)
  }
  const [queue, start] = useState(make)
  const [results, add] = useState<boolean[]>([])
  const [at, go] = useState(0)
  const [run, restart] = useState(0)
  const task = queue[at]
  const title =
    c?.title ??
    (mode === 'review' ? 'Review queue' : mode === 'saved' ? 'Bookmarked lessons' : 'Mixed practice')
  return (
    <div className="page reading">
      <Breadcrumbs items={[['Practice', '#/practice']]} />
      {!queue.length ? (
        <>
          <h1>{title}</h1>
          <Empty title={mode === 'review' ? 'All caught up' : 'No bookmarked lessons'}>
            Try <a href="#/practice/mixed">mixed practice</a> or <a href="#/topics">explore a topic</a>.
          </Empty>
        </>
      ) : !task ? (
        <>
          <Heading
            title="Session complete"
            description={
              results.filter(Boolean).length +
              ' of ' +
              queue.length +
              ' correct without help on the first try. Revisit any question listed below.'
            }
          />
          <div className="row">
            <button
              className="btn primary"
              onClick={() => {
                restart(run + 1)
                go(0)
                add([])
                start(make())
              }}
            >
              Another set <RotateCcw />
            </button>
            <a href="#/progress" className="link">
              My progress <ArrowRight />
            </a>
          </div>
          <div className="block">
            {queue.map(
              (q, i) =>
                !results[i] && (
                  <a key={i} className="topic-link" href={lessonUrl(q.lesson.id, s.path)}>
                    {q.lesson.title} · {q.concept ? 'Concept' : 'Calculation'} <ArrowRight />
                  </a>
                ),
            )}
          </div>
        </>
      ) : (
        <>
          <div className="section-title">
            <h1 className="h2">{title}</h1>
            <span>
              {at + 1} / {queue.length}
            </span>
          </div>
          <ProgressBar total={queue.length} value={at} />
          <div className="session" key={run + '-' + at}>
            <a href={lessonUrl(task.lesson.id, s.path)} className="link">
              {task.lesson.title}
            </a>
            <Question
              lesson={task.lesson}
              kind={task.concept ? 'concept' : 'calculation'}
              initial={task.seed}
              session
              onAnswer={(correct) => add((old) => [...old, correct])}
            />
            <StudyAid lesson={task.lesson} track={s.path} />
            {results.length > at && (
              <button
                className="btn primary"
                onClick={() => {
                  go(at + 1)
                  window.scrollTo(0, 0)
                }}
              >
                {at === queue.length - 1 ? 'See results' : 'Next question'} <ArrowRight />
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}
