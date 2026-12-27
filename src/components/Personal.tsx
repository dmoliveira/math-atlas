import { useRef, useState, type ChangeEvent } from 'react'
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Box,
  Download,
  NotebookPen,
  Upload,
  Waypoints,
} from 'lucide-react'
import { chapters, getLesson, getChapter, lessons } from '../content/catalog.ts'
import { getModel } from '../spatial/catalog.ts'
import { getPath, lessonUrl, chapterUrl, studyUrl } from '../content/paths.ts'
import { pathLink } from '../content/routes.ts'
import { day, ready, restore, resume, type Study } from '../lib/progress.ts'
import { useStudy } from '../lib/study.tsx'
import { Empty, Heading, ProgressBar, Save, SectionTitle } from './Elements.tsx'

function Listing({ id, note }: { id: string; note?: string }) {
  const { s } = useStudy()
  const [type, name] = id.split('/')
  const title =
    type === 'lesson'
      ? getLesson(name)?.title
      : type === 'model'
        ? getModel(name)?.title
        : type === 'lab'
          ? getChapter(name)?.labTitle
          : type === 'project'
            ? getChapter(name)?.project[0]
            : getChapter(name)?.title
  const Icon =
    type === 'project'
      ? Waypoints
      : type === 'lab' || type === 'model'
        ? Box
        : type === 'lesson'
          ? BookOpen
          : NotebookPen
  return (
    <div className="listing">
      <a href={studyUrl(id, s.path)}>
        <Icon />
        <div>
          <small>{type === 'chapter' ? 'Topic' : type === 'model' ? '3D model' : type}</small>
          <h3>{title}</h3>
          {note && <p>{note}</p>}
        </div>
      </a>
      <Save compact id={id} />
    </div>
  )
}
export function Saved() {
  const { s } = useStudy()
  const [filter, select] = useState('All')
  const notes = Object.entries(s.notes)
    .filter(([, v]) => v.trim())
    .reverse()
  const ids = [...s.saved]
    .reverse()
    .filter((id) => filter === 'All' || id.startsWith(filter.toLowerCase() + '/'))
  return (
    <div className="page reading">
      <Heading
        kicker="My atlas"
        title="Bookmarks & notes"
        description="Your personal shelf on this browser. Bookmark a lesson, lab, 3D model, project or topic to find it here."
      />
      {s.saved.length > 0 ? (
        <>
          <div className="chips">
            {['All', 'Lesson', 'Lab', 'Model', 'Project', 'Chapter'].map((f) => (
              <button key={f} className="chip" aria-pressed={f === filter} onClick={() => select(f)}>
                {f === 'All' ? f : f === 'Chapter' ? 'Topics' : f === 'Model' ? '3D models' : f + 's'}
              </button>
            ))}
          </div>
          {ids.length ? (
            ids.map((id) => <Listing key={id} id={id} />)
          ) : (
            <p>No bookmarks in this category.</p>
          )}
        </>
      ) : (
        <Empty title="Your shelf is ready">
          <Bookmark /> Use the bookmark icon while <a href="#/topics">exploring topics</a>.
        </Empty>
      )}
      <section className="block">
        <SectionTitle to="#/progress" label="Back up notes">
          My notes
        </SectionTitle>
        {notes.length ? (
          notes.map(([id, note]) => <Listing key={id} id={id} note={note} />)
        ) : (
          <p>Open “My notes” in a lesson, lab or project to start a notebook.</p>
        )}
      </section>
    </div>
  )
}
function Backup() {
  const { s, change } = useStudy()
  const [pending, review] = useState<Study>()
  const [msg, notice] = useState('')
  const ref = useRef<HTMLInputElement>(null)
  function save() {
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' }))
    link.download = 'math-atlas-' + day() + '.json'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 2000)
  }
  async function load(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    e.target.value = ''
    review(undefined)
    notice('')
    try {
      if (file.size > 9000000) throw new Error()
      review(restore(await file.text()))
    } catch {
      notice('That file is not a valid Math Atlas v1 backup. Your data is unchanged.')
    }
  }
  return (
    <section className="panel backup no-print">
      <h2>Progress backup</h2>
      <p>
        This browser stores your activity, bookmarks, notes and goal. Clearing site data removes them.
        Export a private JSON file to back up your work or move it to another device. There is no
        automatic account sync.
      </p>
      <div className="row">
        <button className="btn primary" onClick={save}>
          <Download />
          Export progress
        </button>
        <button className="btn secondary" onClick={() => ref.current?.click()}>
          <Upload />
          Import file
        </button>
        <input
          hidden
          type="file"
          accept=".json,application/json"
          aria-label="Select progress file"
          ref={ref}
          onChange={load}
        />
      </div>
      <div role="status">{msg}</div>
      {pending && (
        <div className="callout">
          <div>
            <h3>Replace this browser’s progress?</h3>
            <p>
              The file contains {pending.done.length} completed lessons and {pending.saved.length}{' '}
              bookmarks, plus {pending.applied.length} solved project problems and{' '}
              {pending.investigations.length} investigation steps. Importing will replace all local data,
              including notes. Export your current progress first if you want to keep it.
            </p>
            <div className="row">
              <button
                className="btn primary"
                onClick={() => {
                  change(() => pending)
                  review(undefined)
                  notice('Progress imported.')
                }}
              >
                Replace progress
              </button>
              <button className="btn secondary" onClick={() => review(undefined)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
export function Progress() {
  const { s, change } = useStudy()
  const due = ready(s)
  const next = resume(s)
  const path = getPath(s.path)
  const finished = path?.lessons.filter((l) => s.done.includes(l.id)).length ?? 0
  const tries = Object.values(s.cards).reduce((acc, card) => acc + card.attempts, 0)
  const correct = Object.values(s.cards).reduce((acc, card) => acc + card.correct, 0)
  const days = Array.from({ length: 7 }, (_, i) => day(new Date(), i - 6))
  const active = days.filter((d) => s.days[d]).length
  const nearest = Object.values(s.cards)
    .map((c) => c.due)
    .sort()[0]
  return (
    <div className="page">
      <Heading
        kicker="My atlas"
        title="My progress"
        description="See what you’ve completed, what’s due for review and how often you’ve practised."
      >
        <a className="btn primary" href={lessonUrl(next.id, s.path)}>
          {s.last ? 'Resume' : 'Start learning'}
          <ArrowRight />
        </a>
      </Heading>
      {path && (
        <a className="study-path" href={pathLink(path)}>
          <div>
            <div className="eyebrow">
              {finished === path.lessons.length ? 'Path complete' : 'Current path'}
            </div>
            <h2>{path.title}</h2>
          </div>
          <div className="study-count">
            <span>
              {finished} of {path.lessons.length} lessons
            </span>
            <ProgressBar value={finished} total={path.lessons.length} />
          </div>
          <ArrowRight />
        </a>
      )}
      <div className="grid3 stats">
        <div className="panel">
          <div className="eyebrow">Lessons completed</div>
          <h2>
            {s.done.length} <small>/ {lessons.length}</small>
          </h2>
          <ProgressBar total={lessons.length} value={s.done.length} />
          <p>
            <a href="#/projects">
              {s.projects.length} of {chapters.length} projects complete
            </a>
          </p>
          <p>
            {s.applied.length} of {lessons.length} project problems solved
          </p>
          <p>
            <a href="#/projects">
              {s.investigations.length} of {lessons.length} investigation steps solved
            </a>
          </p>
          <p>
            <a href="#/challenges">
              {s.figures.length} of {lessons.length} figure challenges solved
            </a>
          </p>
        </div>
        <div className="panel">
          <div className="eyebrow">Practice attempts</div>
          <h2>{tries}</h2>
          {tries ? (
            <>
              <p>
                {correct} correct · {Math.round((100 * correct) / tries)}% accuracy
              </p>
              <p>Includes retries and revealed answers.</p>
            </>
          ) : (
            <p>
              Answer a question in a lesson or <a href="#/practice">start a practice session</a> to see
              your accuracy.
            </p>
          )}
        </div>
        <div className="panel">
          <div className="eyebrow">Ready to review</div>
          <h2>{due.length}</h2>
          {due.length ? (
            <a href="#/practice/review" className="link">
              Review now <ArrowRight />
            </a>
          ) : (
            <p>{nearest ? 'Next review on ' + nearest : 'Try a lesson to start a review schedule.'}</p>
          )}
        </div>
      </div>
      <div className="grid2 block">
        <section className="panel">
          <h2>Last seven days</h2>
          <div className="week">
            {days.map((d) => (
              <div key={d} title={d + ' · ' + (s.days[d] || 0) + ' attempts'}>
                <span>{new Date(d + 'T12:00:00').toLocaleDateString('en', { weekday: 'short' })}</span>
                <strong className={s.days[d] ? 'lit' : ''}>{s.days[d] || 0}</strong>
              </div>
            ))}
          </div>
          <p>
            {active} active {active === 1 ? 'day' : 'days'} out of a goal of {s.goal}. Each answer counts
            as an attempt.
          </p>
          <label className="row">
            Weekly goal{' '}
            <select
              value={s.goal}
              onChange={(e) => {
                const goal = Number(e.target.value)
                change((old) => ({ ...old, goal }))
              }}
            >
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'day' : 'days'}
                </option>
              ))}
            </select>
          </label>
        </section>
        <section className="panel">
          <h2>How review works</h2>
          <p>
            An incorrect attempt or revealed answer puts a lesson in today’s queue. After correct answers
            on successive review days, the gaps grow to 1, 3, 7, 14 and 30 days.
          </p>
          <p>
            Finish both question types to complete a lesson automatically. You can also mark paper study
            complete.
          </p>
          <a href="#/saved" className="link">
            My bookmarks & notes <ArrowRight />
          </a>
        </section>
      </div>
      <section className="block">
        <SectionTitle to="#/plan" label="Study plan">
          Topic progress
        </SectionTitle>
        <div className="grid2 compact">
          {chapters.map((c) => {
            const n = c.lessons.filter((l) => s.done.includes(l.id)).length
            return (
              <a href={chapterUrl(c.id, s.path)} className="topic-link" key={c.id}>
                <span>{c.title}</span>
                <ProgressBar value={n} total={c.lessons.length} />
                <small>
                  {n}/{c.lessons.length}
                </small>
              </a>
            )
          })}
        </div>
      </section>
      <Backup />
    </div>
  )
}
