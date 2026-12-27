import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Box, Check, CheckCircle2, Search, Waypoints } from 'lucide-react'
import { chapters } from '../content/catalog.ts'
import type { Chapter, Lesson } from '../content/model.ts'
import { idNumber, chapterUrl, FORUM } from '../content/paths.ts'
import { useStudy } from '../lib/study.tsx'
import { toggle } from '../lib/progress.ts'
import { Breadcrumbs, Empty, Heading, Notes, Save, Tools } from './Elements.tsx'
import { normalise } from './Shell.tsx'
import { ProjectPicture, ProjectPractice } from './ProjectPractice.tsx'
import { Investigation } from './Investigation.tsx'
import './projects.css'

export function Projects() {
  const { s } = useStudy()
  const [q, search] = useState('')
  const [level, choose] = useState('')
  const [filter, show] = useState('all')
  const cards = chapters.filter((c) => {
    if (level && level !== c.stage) return false
    const done = s.projects.includes(c.id)
    if (
      (filter === 'complete' && !done) ||
      (filter === 'remaining' && done) ||
      (filter === 'saved' && !s.saved.includes('project/' + c.id))
    )
      return false
    return normalise(
      [c.title, c.project[0], c.project[1], ...c.lessons.map((l) => l.title)].join(' '),
    ).includes(normalise(q))
  })
  const reset = () => {
    search('')
    choose('')
    show('all')
  }
  return (
    <div className="page">
      <Heading
        kicker="Applications"
        title="Chapter projects"
        description="Follow a guided investigation through six lessons, then try the project on paper or in code."
      >
        <a href="#/progress" className="btn secondary no-print">
          <Waypoints /> {s.projects.length} of {chapters.length} complete
        </a>
      </Heading>
      <div className="filter-row no-print">
        <label className="field">
          <Search />
          <input
            type="search"
            value={q}
            onChange={(e) => search(e.target.value)}
            placeholder="Search projects or lessons…"
            aria-label="Search projects or lessons"
          />
        </label>
        <select aria-label="Project level" value={level} onChange={(e) => choose(e.target.value)}>
          <option value="">All levels</option>
          {Array.from(new Set(chapters.map((c) => c.stage))).map((stage) => (
            <option key={stage}>{stage}</option>
          ))}
        </select>
        <select aria-label="Project status" value={filter} onChange={(e) => show(e.target.value)}>
          <option value="all">All projects</option>
          <option value="remaining">To do</option>
          <option value="complete">Completed</option>
          <option value="saved">Bookmarked</option>
        </select>
      </div>
      <div className="project-count" role="status">
        {cards.length} {cards.length === 1 ? 'project' : 'projects'}
        {(q || level || filter !== 'all') && (
          <button className="text-btn" onClick={reset}>
            Clear filters
          </button>
        )}
      </div>
      {cards.length === 0 ? (
        <Empty title="No projects match">Try a different search or clear the filters.</Empty>
      ) : (
        <div className="grid3 project-grid">
          {cards.map((c) => (
            <div className="project-card" key={c.id}>
              <a href={'#/project/' + c.id}>
                <span className="eyebrow">
                  Project {idNumber(c)} · {c.stage}
                </span>
                <ProjectPicture id={c.id} />
                <h2>{c.project[0]}</h2>
                <p>{c.title}</p>
                <span className="investigation-count">
                  {c.lessons.filter((l) => s.investigations.includes(l.id)).length} of {c.lessons.length}{' '}
                  investigation steps
                </span>
                <span className="project-card-status">
                  {s.projects.includes(c.id) ? (
                    <span>
                      <CheckCircle2 /> Project complete
                    </span>
                  ) : (
                    <span>
                      {c.lessons.filter((l) => s.applied.includes(l.id)).length} / {c.lessons.length}{' '}
                      practice problems
                    </span>
                  )}
                  <ArrowRight />
                </span>
              </a>
              <Save compact id={'project/' + c.id} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function Project({ chapter: c, start }: { chapter: Chapter; start?: Lesson }) {
  const { s, change } = useStudy()
  const [title, brief, task, solution] = c.project
  const done = s.projects.includes(c.id)
  const next = chapters[chapters.indexOf(c) + 1]
  return (
    <div className="page project">
      <div className="project-tools no-print">
        <Breadcrumbs
          items={[
            ['All projects', '#/projects'],
            [c.title, chapterUrl(c.id, s.path)],
          ]}
        />
        <Tools id={'project/' + c.id} />
      </div>
      <div className="project-hero">
        <Heading kicker={'Project ' + idNumber(c) + ' · ' + c.stage} title={title} description={brief} />
        <ProjectPicture id={c.id} />
      </div>
      <Investigation chapter={c} start={start} />
      <div className="project-body">
        <div>
          <section className="text-section">
            <h2>Try it independently</h2>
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
          <Notes id={'project/' + c.id} />
        </div>
        <ProjectPractice chapter={c} />
      </div>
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
        {next && (
          <a href={'#/project/' + next.id} className="link">
            Next project <ArrowRight />
          </a>
        )}
      </div>
    </div>
  )
}
