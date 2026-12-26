import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Box,
  Check,
  CirclePlay,
  Compass,
  Download,
  Library,
  Heart,
  Map,
  MessagesSquare,
  Printer,
  Search,
  Sigma,
  Waypoints,
} from 'lucide-react'
import type { Chapter } from '../content/model.ts'
import { chapters, getChapter, lessons, parent } from '../content/catalog.ts'
import {
  paths,
  lessonUrl,
  terms,
  getPath,
  idNumber,
  FORUM,
  REPO,
  SUPPORT,
  type Path,
} from '../content/paths.ts'
import { useStudy } from '../lib/study.tsx'
import { toggle } from '../lib/progress.ts'
import { Reading } from './Reference.tsx'
import { normalise } from './Shell.tsx'
import {
  Breadcrumbs,
  ChapterTile,
  CopyText,
  Empty,
  Heading,
  LessonRow,
  Notes,
  ProgressBar,
  Tools,
} from './Elements.tsx'

export function Topics() {
  const [q, query] = useState('')
  const [stage, choose] = useState('All levels')
  const [path, follow] = useState('')
  const list = chapters.filter(
    (c) => (stage === 'All levels' || c.stage === stage) && (!path || getPath(path)?.topics.includes(c)),
  )
  const matches = list.filter((c) =>
    normalise(c.title + ' ' + c.summary + ' ' + c.labTitle).includes(normalise(q)),
  )
  const found = q.trim()
    ? lessons.filter(
        (l) => list.includes(parent(l)) && normalise(l.title + ' ' + l.intuition).includes(normalise(q)),
      )
    : []
  return (
    <div className="page">
      <Heading
        kicker="Course library"
        title="All topics"
        description="Choose any chapter or search for a particular idea. Every chapter includes six lessons, a visual lab and a project."
      >
        <div className="topic-tools no-print">
          <a className="btn secondary" href="#/plan">
            <Map />
            Four-year plan
          </a>
          <a className="link" href="#/reference">
            <Sigma />
            Formula reference
          </a>
          <a className="link" href="#/books">
            <Library />
            Offline library
          </a>
        </div>
      </Heading>
      <div className="filter-row">
        <label className="field">
          <Search />
          <input
            type="search"
            placeholder="Search by topic or lesson…"
            aria-label="Search by topic or lesson"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        <select aria-label="Learning path" value={path} onChange={(e) => follow(e.target.value)}>
          <option value="">All paths</option>
          {paths.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
        <select aria-label="Level" value={stage} onChange={(e) => choose(e.target.value)}>
          {['All levels', 'Foundations', 'Core', 'Applied', 'Advanced'].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
      <div role="status" className="meta result-count">
        {matches.length} topics {q && ' · ' + found.length + ' matching lessons'}
      </div>
      <div className="grid3">
        {matches.map((c) => (
          <ChapterTile key={c.id} chapter={c} track={path} />
        ))}
      </div>
      {found.length > 0 && (
        <section className="block">
          <h2>Matching lessons</h2>
          {found.map((l) => (
            <LessonRow key={l.id} l={l} index={lessons.indexOf(l)} track={path} full />
          ))}
        </section>
      )}
      {!matches.length && !found.length && (
        <Empty title="No results in this selection">
          <button
            className="link"
            onClick={() => {
              query('')
              follow('')
              choose('All levels')
            }}
          >
            Clear filters
          </button>
        </Empty>
      )}
    </div>
  )
}
function Requirements({ topics }: { topics: Chapter[] }) {
  if (!topics.length) return null
  return (
    <div className="requirements">
      <strong>Useful background</strong>
      {topics.map((c) => (
        <a key={c.id} href={'#/chapter/' + c.id}>
          {c.title}
        </a>
      ))}
    </div>
  )
}
export function LearningPath({ path: p }: { path: Path }) {
  const { s } = useStudy()
  const count = p.lessons.filter((l) => s.done.includes(l.id)).length
  const next = p.lessons.find((l) => !s.done.includes(l.id))
  return (
    <div className="page">
      <Breadcrumbs items={[['Learning paths', '#/']]} />
      <div className={'path-head ' + p.id}>
        <div>
          <div className="eyebrow">
            {p.topics.length} topics · {p.lessons.length} lessons · {p.topics.length} projects
          </div>
          <h1>{p.title}</h1>
          <p className="lede">{p.intro}</p>
          <a className="btn primary" href={lessonUrl((next ?? p.lessons[0]).id, p.id)}>
            {!next ? 'Revisit path' : count ? 'Continue path' : 'Start path'} <ArrowRight />
          </a>
        </div>
        <img alt="" src={'./art/' + p.id + '.webp'} />
      </div>
      <Requirements topics={p.assumed} />
      <div className="section-title">
        <h2>Study sequence</h2>
        <div className="row">
          {count} / {p.lessons.length} <ProgressBar total={p.lessons.length} value={count} />
        </div>
      </div>
      <div className="grid3">
        {p.topics.map((t) => (
          <ChapterTile key={t.id} chapter={t} track={p.id} />
        ))}
      </div>
    </div>
  )
}
export function ChapterPage({ chapter: c, track }: { chapter: Chapter; track?: string }) {
  const { s } = useStudy()
  const path = getPath(track)
  const done = c.lessons.filter((l) => s.done.includes(l.id)).length
  const next = c.lessons.find((l) => !s.done.includes(l.id))
  return (
    <div className="page">
      <Breadcrumbs items={path ? [[path.title, '#/path/' + path.id]] : [['All topics', '#/topics']]} />
      <Heading title={c.title} kicker={'Topic ' + idNumber(c) + ' · ' + c.stage} description={c.summary}>
        <Tools id={'chapter/' + c.id} />
      </Heading>
      <Requirements topics={c.requires.map((id) => getChapter(id)!)} />
      <div className="columns">
        <section>
          <div className="section-title">
            <h2>Lessons</h2>
            <span>
              {done} of {c.lessons.length} complete
            </span>
          </div>
          {c.lessons.map((l, i) => (
            <LessonRow key={l.id} l={l} track={track} index={i} full />
          ))}
          <div className="row actions">
            <a className="btn primary" href={lessonUrl((next ?? c.lessons[0]).id, track)}>
              {!next ? 'Read again' : done ? 'Continue' : 'Start topic'} <ArrowRight />
            </a>
            <a className="btn secondary" href={'#/practice/' + c.id}>
              Practise this topic
            </a>
          </div>
          <Reading chapter={c} />
        </section>
        <aside className="resource-list">
          <a href={'#/lab/' + c.id}>
            <Box />
            <div>
              <small>Visual lab</small>
              <h3>{c.labTitle}</h3>
            </div>
            <ArrowRight />
          </a>
          <a href={'#/project/' + c.id}>
            <Waypoints />
            <div>
              <small>Project {s.projects.includes(c.id) && '· Complete'}</small>
              <h3>{c.project[0]}</h3>
            </div>
            <ArrowRight />
          </a>
          <a href={'#/film/' + c.id}>
            <CirclePlay />
            <div>
              <small>Narrated film</small>
              <h3>Watch the experiment</h3>
            </div>
            <ArrowRight />
          </a>
          <a href={'#/sheet/' + c.id + '/1'}>
            <Printer />
            <div>
              <small>Printable practice</small>
              <h3>Problem sets & keys</h3>
            </div>
            <ArrowRight />
          </a>
          <a href={'#/reference/' + c.id}>
            <Sigma />
            <div>
              <small>Revision</small>
              <h3>Formulas & examples</h3>
            </div>
            <ArrowRight />
          </a>
          <a href={'./books/' + c.id + '.html'} download={'math-atlas-' + c.id + '.html'}>
            <BookOpen />
            <div>
              <small>Offline · HTML</small>
              <h3>Save this chapter</h3>
            </div>
            <Download />
          </a>
          <Notes id={'chapter/' + c.id} />
        </aside>
      </div>
    </div>
  )
}
export function Project({ chapter: c }: { chapter: Chapter }) {
  const { s, change } = useStudy()
  const [title, brief, task, solution] = c.project
  const done = s.projects.includes(c.id)
  return (
    <div className="page reading">
      <Breadcrumbs items={[[c.title, '#/chapter/' + c.id]]} />
      <Heading kicker={'Project ' + idNumber(c) + ' · ' + c.stage} title={title} description={brief} />
      <section className="text-section">
        <h2>Investigation</h2>
        <p>{task}</p>
        <h3>What to produce</h3>
        <ol>
          <li>Define the quantities, units and assumptions in your model.</li>
          <li>Show a calculation and one diagram, table or reproducible simulation.</li>
          <li>Vary one assumption. Record what changes and one limitation of your result.</li>
        </ol>
      </section>
      <a href={'#/lab/' + c.id} className="link no-print">
        <Box />
        Open companion lab <ArrowRight />
      </a>
      <details className="solution">
        <summary>Compare your result</summary>
        <p>{solution}</p>
      </details>
      <Notes id={'chapter/' + c.id} />
      <div className="row actions no-print">
        <button
          className={'btn ' + (done ? 'secondary' : 'primary')}
          aria-pressed={done}
          onClick={() => change((old) => ({ ...old, projects: toggle(old.projects, c.id) }))}
        >
          <Check />
          {done ? 'Project complete' : 'Mark project complete'}
        </button>
        <a href={FORUM + '/categories/show-and-tell'} className="btn secondary">
          Share your work <ArrowUpRight />
        </a>
        <button className="icon-btn" aria-label="Print project" onClick={() => window.print()}>
          <Printer />
        </button>
      </div>
    </div>
  )
}
export function Plan() {
  const { s } = useStudy()
  return (
    <div className="page">
      <Heading
        kicker="A suggested pace"
        title="Four-year study plan"
        description="Work through two or three chapters each term. Allow a week for each lesson and another for each project. Slow down when a new idea needs a second pass."
      >
        <button onClick={() => window.print()} className="btn secondary no-print">
          <Printer />
          Print plan
        </button>
      </Heading>
      <div className="callout">
        <Compass />
        <div>
          <h3>A week in the atlas</h3>
          <p>
            Read or listen, reproduce the example without looking, then change an input in the lab. On
            another day, answer both checks. At the end of the week, explain one mistake and revisit due
            questions.
          </p>
        </div>
      </div>
      {[0, 1, 2, 3].map((i) => (
        <section className="block" key={i}>
          <h2>Year {i + 1}</h2>
          <div className="grid2">
            {terms.slice(2 * i, 2 * i + 2).map((term, j) => (
              <article className="panel term" key={term.title}>
                <div className="eyebrow">
                  Term {j + 1} · {term.topics.length * 6} lessons
                </div>
                <h3>{term.title}</h3>
                <p>{term.milestone}</p>
                {term.topics.map((c) => (
                  <div key={c.id} className="term-topic">
                    <a href={'#/chapter/' + c.id}>
                      {c.title}
                      <small>{c.lessons.filter((l) => s.done.includes(l.id)).length}/6</small>
                    </a>
                    <a href={'#/project/' + c.id}>
                      <Waypoints />
                      {c.project[0]}
                      {s.projects.includes(c.id) && <Check />}
                    </a>
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
export function Community() {
  const prompt =
    'I’m working on …\x0aMy prediction was …\x0aHere is the example I tried …\x0aThe step I can’t explain is …'
  const links = [
    [MessagesSquare, 'Ask a question', 'Show where you got stuck and ask for a hint.', 'q-a'],
    [
      BookOpen,
      'Share a solution',
      'Post a sketch, an alternative proof or your project report.',
      'show-and-tell',
    ],
    [
      Waypoints,
      'Suggest an experiment',
      'Describe a model, a new input or an extension you would like to try.',
      'ideas',
    ],
  ] as const
  return (
    <div className="page">
      <Heading
        kicker="Community"
        title="Learn with others"
        description="Meet fellow learners in GitHub Discussions. Anyone can read the public threads. A GitHub account lets you post, answer and follow a conversation."
      >
        <a className="btn primary" href={FORUM}>
          Open discussions <ArrowUpRight />
        </a>
      </Heading>
      <div className="grid3">
        {links.map(([Icon, title, desc, slug]) => (
          <a className="panel community-card" key={slug} href={FORUM + '/categories/' + slug}>
            <Icon />
            <h3>
              {title} <ArrowUpRight />
            </h3>
            <p>{desc}</p>
          </a>
        ))}
      </div>
      <div className="grid2 block">
        <section className="panel">
          <h2>Ask for a hint</h2>
          <p>Include the link to your lesson. Keep personal details and progress files private.</p>
          <pre>{prompt}</pre>
          <CopyText text={prompt} />
        </section>
        <section className="panel">
          <h2>Help improve the atlas</h2>
          <p>
            Be specific, credit the original idea and leave room for the learner to finish. Flag spoilers
            before presenting a complete solution.
          </p>
          <div className="stack">
            <a className="link" href={REPO + '/issues/new/choose'}>
              Report a mistake <ArrowUpRight />
            </a>
            <a className="link" href={REPO + '/blob/main/CONTRIBUTING.md'}>
              Contribute a lesson <ArrowUpRight />
            </a>
            <a className="link" href={REPO + '/blob/main/CODE_OF_CONDUCT.md'}>
              Read community guidelines <ArrowUpRight />
            </a>
            <a className="link" href={SUPPORT}>
              <Heart />
              Support via Stripe
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
