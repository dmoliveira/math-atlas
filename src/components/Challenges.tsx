import { lazy, Suspense, useState } from 'react'
import { ArrowRight, CheckCircle2, Target } from 'lucide-react'
import { chapters, lessons, parent } from '../content/catalog.ts'
import type { Chapter, Lesson } from '../content/model.ts'
import { idNumber, lessonUrl } from '../content/paths.ts'
import { useStudy } from '../lib/study.tsx'
import { loadGuides } from '../lib/guides.ts'
import { Breadcrumbs, Heading } from './Elements.tsx'
import { LoadGuard } from './LoadGuard.tsx'
import './challenges.css'

const chaptersById = new Map<string, ReturnType<typeof loadTiles>>()
function loadTiles(c: Chapter) {
  return lazy(async () => {
    const guides = await loadGuides(c.id)
    return {
      default: function Tiles({ list }: { list: Lesson[] }) {
        const { s } = useStudy()
        return (
          <div className="grid3 lab-tiles task-gallery">
            {list.map((l) => {
              const g = guides[l.id]
              const done = s.figures.includes(l.id)
              return (
                <article className="lab-tile" key={l.id}>
                  <a href={'#/challenge/' + l.id}>
                    <div className="thumb">
                      <svg className="sketch" aria-hidden="true" viewBox="0 0 520 240">
                        {g.draw(g.dial[4]).art}
                      </svg>
                    </div>
                    <div className="lab-name">
                      <div className="eyebrow">
                        {done ? (
                          <>
                            <CheckCircle2 />
                            Solved
                          </>
                        ) : (
                          l.title
                        )}
                      </div>
                      <h3>
                        {g.title}
                        <ArrowRight />
                      </h3>
                    </div>
                  </a>
                </article>
              )
            })}
          </div>
        )
      },
    }
  })
}

export function Challenges({ chapter }: { chapter?: Chapter }) {
  const { s } = useStudy()
  const [filter, select] = useState('All')
  const [initial] = useState(() => parent(lessons.find((l) => !s.figures.includes(l.id)) ?? lessons[0]))
  const c = chapter ?? initial
  if (!chaptersById.has(c.id)) chaptersById.set(c.id, loadTiles(c))
  const Tiles = chaptersById.get(c.id)!
  const list = c.lessons.filter(
    (l) => filter === 'All' || s.figures.includes(l.id) === (filter === 'Solved'),
  )
  const next = c.lessons.find((l) => !s.figures.includes(l.id))
  const following = chapters[chapters.indexOf(c) + 1]
  return (
    <div className="page challenge-index">
      <Breadcrumbs items={[['Practice', '#/practice']]} />
      <Heading
        kicker="Visual practice"
        title="Figure challenges"
        description="Solve a problem by changing a diagram. Try a clue, check a setting and explain why it works. These optional problems have their own progress record."
      >
        {next && (
          <a className="btn primary" href={'#/challenge/' + next.id}>
            {s.figures.length ? 'Continue' : 'Start solving'} <ArrowRight />
          </a>
        )}
      </Heading>
      <div className="challenge-chooser">
        <label>
          Choose a topic
          <select
            value={c.id}
            onChange={(e) => {
              location.hash = '/challenges/' + e.target.value
            }}
          >
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {idNumber(ch)} · {ch.title} ({ch.lessons.filter((l) => s.figures.includes(l.id)).length}/
                {ch.lessons.length})
              </option>
            ))}
          </select>
        </label>
        <div className="challenge-count">
          <Target />
          {s.figures.length} of {lessons.length} solved
          <progress aria-label="Figure challenges solved" max={lessons.length} value={s.figures.length} />
        </div>
      </div>
      <div className="chips">
        {['All', 'To solve', 'Solved'].map((f) => (
          <button
            type="button"
            className="chip"
            aria-pressed={f === filter}
            onClick={() => select(f)}
            key={f}
          >
            {f}
          </button>
        ))}
      </div>
      {list.length ? (
        <LoadGuard notice>
          <Suspense fallback={<p>Loading figures…</p>}>
            <Tiles list={list} />
          </Suspense>
        </LoadGuard>
      ) : (
        <p className="empty">
          {filter === 'Solved'
            ? 'No challenges solved in this topic yet.'
            : 'You have solved every challenge in this topic.'}{' '}
          <button className="link" onClick={() => select('All')}>
            Show all six
          </button>
        </p>
      )}
      {following && (
        <a className="link next-topic" href={'#/challenges/' + following.id}>
          Next topic · {following.title} <ArrowRight />
        </a>
      )}
    </div>
  )
}

const boards = new Map<string, ReturnType<typeof loadBoard>>()
function loadBoard(c: Chapter) {
  return lazy(async () => {
    const [{ default: Board }, guides] = await Promise.all([
      import('./ChallengeBoard.tsx'),
      loadGuides(c.id),
    ])
    return {
      default: ({ lesson }: { lesson: Lesson }) => <Board lesson={lesson} g={guides[lesson.id]} />,
    }
  })
}
export function Challenge({ lesson }: { lesson: Lesson }) {
  const { s } = useStudy()
  const c = parent(lesson)
  if (!boards.has(c.id)) boards.set(c.id, loadBoard(c))
  const Board = boards.get(c.id)!
  const solved = s.figures.includes(lesson.id)
  return (
    <div className="page challenge-page">
      <Breadcrumbs
        items={[
          ['Figure challenges', '#/challenges'],
          [c.title, '#/challenges/' + c.id],
        ]}
      />
      <div className="challenge-heading">
        <div className="eyebrow">
          <Target /> Figure challenge {c.lessons.indexOf(lesson) + 1} of {c.lessons.length}
          {solved && (
            <span className="task-badge">
              <CheckCircle2 />
              Solved
            </span>
          )}
        </div>
        <h1>{lesson.title}</h1>
      </div>
      <LoadGuard notice>
        <Suspense fallback={<p>Loading the challenge…</p>}>
          <Board lesson={lesson} />
        </Suspense>
      </LoadGuard>
      <nav className="task-nav row" aria-label="Challenge navigation">
        <a className="link" href={lessonUrl(lesson.id, s.path)}>
          Read the lesson
          <ArrowRight />
        </a>
        <a className="link" href={'#/challenges/' + c.id}>
          More in this topic
          <ArrowRight />
        </a>
      </nav>
    </div>
  )
}
