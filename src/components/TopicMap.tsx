import { lazy, Suspense, useState, useSyncExternalStore } from 'react'
import { ArrowRight, BookOpen, Check, ChevronRight, Flag, Map, Printer } from 'lucide-react'
import { chapters, getChapter } from '../content/catalog.ts'
import type { Chapter } from '../content/model.ts'
import { getRoute, routeTo, mapLink, type Route } from '../content/routes.ts'
import { idNumber, lessonUrl } from '../content/paths.ts'
import { connections } from '../content/connections.ts'
import { useStudy } from '../lib/study.tsx'
import { diagram, width, card, height } from '../lib/map.ts'
import { Breadcrumbs } from './Elements.tsx'
import './topic-map.css'

const ProjectArt = lazy(() => import('../art/ProjectArt.tsx'))
const small = window.matchMedia('(max-width: 1020px)')
function subscribe(listener: () => void) {
  small.addEventListener('change', listener)
  return () => small.removeEventListener('change', listener)
}
function count(c: Chapter, done: string[]) {
  return c.lessons.filter((l) => done.includes(l.id)).length
}
function ChapterInfo({
  item,
  route,
  onChoose,
}: {
  item: Chapter
  route: Route
  onChoose: (c: Chapter) => void
}) {
  const { s } = useStudy()
  const c = connections[item.id]
  const index = route.topics.indexOf(item)
  const next = item.lessons.find((l) => !s.done.includes(l.id))
  return (
    <section className="map-info panel" aria-label="Selected topic" aria-live="polite">
      <div className="map-illustration">
        <Suspense fallback={null}>
          <ProjectArt id={item.id} />
        </Suspense>
      </div>
      <div className="info-text">
        <div className="eyebrow">
          {route.goal === item ? (
            <>
              <Flag />
              Destination
            </>
          ) : (
            <>
              Step {index + 1} of {route.topics.length}
            </>
          )}
        </div>
        <h2>{item.title}</h2>
        <p>{item.summary}</p>
        <div className="row info-actions">
          <a className="link" href={'#/chapter/' + item.id + '/' + route.id}>
            <BookOpen />
            Open chapter
            <ArrowRight />
          </a>
          <span>
            {count(item, s.done)} / {item.lessons.length} lessons
          </span>
        </div>
        <div className="map-why">
          <h3>{item.requires.length ? 'What leads here' : 'Start here'}</h3>
          {item.requires.length ? (
            item.requires.map((id) => {
              const prior = getChapter(id)!
              const done = count(prior, s.done) === prior.lessons.length
              return (
                <div key={id}>
                  <button type="button" className="link" onClick={() => onChoose(prior)}>
                    {done && <Check aria-label="Completed" />}
                    {connections[id].label}
                    <ChevronRight />
                  </button>
                  <p>{c.from[id]}</p>
                </div>
              )
            })
          ) : (
            <p>
              Work through place value, then grouping, negative numbers and fractions. This chapter
              assumes no earlier topics.
            </p>
          )}
        </div>
        {next && (
          <a className="link map-jump" href={lessonUrl(next.id, route.id)}>
            Go to {next.title}
            <ArrowRight />
          </a>
        )}
      </div>
    </section>
  )
}
function RouteMap({ route }: { route: Route }) {
  const { s } = useStudy()
  const [focus, select] = useState(route.goal)
  const compact = useSyncExternalStore(subscribe, () => small.matches)
  const { nodes, lines, h } = diagram(route)
  const slots = route.topics
  const next = route.lessons.find((l) => !s.done.includes(l.id))
  function choose(c: Chapter, scroll = false) {
    select(c)
    if (scroll || compact)
      requestAnimationFrame(() => {
        const el = document.getElementById('stop-' + c.id)
        el?.focus({ preventScroll: true })
        el?.scrollIntoView({ block: compact ? 'start' : 'nearest', behavior: 'instant' })
      })
  }
  const info = <ChapterInfo item={focus} route={route} onChoose={(c) => choose(c, true)} />
  return (
    <div className="map-columns no-print">
      <div className="map-paper">
        <div className="map-caption">
          <span className="eyebrow">
            <Map /> {slots.length} {slots.length === 1 ? 'topic' : 'topics'} · {route.lessons.length}{' '}
            lessons
          </span>
          <span>{route.lessons.filter((l) => s.done.includes(l.id)).length} completed</span>
        </div>
        <p className="map-instructions">
          {slots.length === 1
            ? 'Start with place value. These six lessons need no earlier maths.'
            : compact
              ? 'Select a topic to see its prerequisites and next lesson.'
              : 'Follow the arrows down. Select a topic to see how its prerequisites help.'}
        </p>
        <div className="map-surface" style={compact ? undefined : { height: h }}>
          {!compact && (
            <svg
              viewBox={'0 0 ' + width + ' ' + h}
              width="100%"
              height={h}
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <defs>
                {['plain', 'selected'].map((id) => (
                  <marker
                    id={'route-' + id}
                    key={id}
                    orient="auto"
                    markerWidth="9"
                    markerHeight="9"
                    refX="8"
                    refY="4.5"
                    markerUnits="userSpaceOnUse"
                  >
                    <path d="M0 0 L9 4.5 L0 9 L2 4.5 Z" fill={id === 'plain' ? '#6c9787' : '#b64819'} />
                  </marker>
                ))}
              </defs>
              {[false, true].map((group) => (
                <g key={String(group)}>
                  {lines
                    .filter((l) => (l.to === focus.id) === group)
                    .map((l) => (
                      <path
                        key={l.from + '/' + l.to}
                        d={l.d}
                        fill="none"
                        stroke={group ? '#bb4f1d' : '#80a596'}
                        strokeWidth={group ? 2.7 : 1.9}
                        vectorEffect="non-scaling-stroke"
                        markerEnd={'url(#route-' + (group ? 'selected' : 'plain') + ')'}
                      />
                    ))}
                </g>
              ))}
            </svg>
          )}
          <ol className="map-stops" aria-label="Suggested topic order">
            {slots.map((c, i) => {
              const point = nodes.get(c.id)!
              const selected = c === focus
              const done = count(c, s.done)
              const current = next && c.lessons.includes(next)
              const dependency = focus.requires.includes(c.id)
              return (
                <li
                  key={c.id}
                  style={
                    compact
                      ? undefined
                      : {
                          left: (100 * (point.x - card / 2)) / width + '%',
                          width: (100 * card) / width + '%',
                          top: point.y - height / 2,
                        }
                  }
                >
                  <button
                    id={'stop-' + c.id}
                    className={'map-stop' + (current ? ' up-next' : '') + (dependency ? ' direct' : '')}
                    key={c.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => choose(c)}
                    aria-label={
                      connections[c.id].label +
                      (c.title === connections[c.id].label ? '' : ', ' + c.title) +
                      ', ' +
                      done +
                      ' of ' +
                      c.lessons.length +
                      ' complete' +
                      (current ? ', next to study' : '')
                    }
                  >
                    <span className="stop-number">
                      {done === c.lessons.length ? <Check /> : String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="stop-title">
                      {connections[c.id].label}
                      <small>
                        {current
                          ? 'Up next'
                          : done === c.lessons.length
                            ? 'Complete'
                            : c === route.goal
                              ? 'Destination'
                              : done + ' / ' + c.lessons.length + ' lessons'}
                      </small>
                    </span>
                    {c === route.goal ? (
                      <Flag className="stop-flag" />
                    ) : compact ? (
                      <ChevronRight />
                    ) : null}
                  </button>
                  {compact && selected && info}
                </li>
              )
            })}
          </ol>
        </div>
        {slots.length <= 3 && (
          <section className="short-route" aria-label="Lessons in selected topic">
            <h2>Inside {focus.title.toLowerCase()}</h2>
            <ol>
              {focus.lessons.map((lesson, index) => (
                <li key={lesson.id}>
                  <a href={lessonUrl(lesson.id, route.id)}>
                    {s.done.includes(lesson.id) ? (
                      <Check aria-label="Completed" />
                    ) : (
                      <span>{String(index + 1).padStart(2, '0')}</span>
                    )}
                    {lesson.title}
                    <ArrowRight />
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}
        {!compact && focus !== route.goal && (
          <button type="button" className="link map-back" onClick={() => choose(route.goal, true)}>
            <Flag />
            Show destination
          </button>
        )}
      </div>
      {!compact && info}
    </div>
  )
}

export function TopicMap({ chapter }: { chapter?: Chapter }) {
  const { s } = useStudy()
  const goal = chapter ?? getRoute(s.path)?.goal ?? getChapter('algorithms')!
  const route = routeTo(goal)
  const next = route.lessons.find((l) => !s.done.includes(l.id))
  const beyond = chapters.filter((c) => c.requires.includes(goal.id))
  return (
    <div className="page topic-map">
      <Breadcrumbs items={[['All topics', '#/topics']]} />
      <div className="map-heading">
        <div>
          <div className="eyebrow">From the basics</div>
          <h1>Topic map</h1>
        </div>
        <div className="map-setup no-print">
          <label>
            What do you want to learn?
            <select
              value={goal.id}
              onChange={(e) => {
                location.hash = mapLink(getChapter(e.target.value)!)
              }}
            >
              {chapters.map((c) => (
                <option value={c.id} key={c.id}>
                  {idNumber(c)} · {c.title}
                </option>
              ))}
            </select>
          </label>
          <a className="btn primary" href={lessonUrl((next ?? route.lessons[0]).id, route.id)}>
            {next ? (next === route.lessons[0] ? 'Start route' : 'Continue route') : 'Revisit route'}
            <ArrowRight />
          </a>
          <button
            type="button"
            className="icon-btn"
            title="Print route"
            aria-label="Print route"
            onClick={() => window.print()}
          >
            <Printer />
          </button>
        </div>
      </div>
      <RouteMap key={route.id} route={route} />
      <div className="map-print">
        <h2>{route.title}</h2>
        <p>
          {route.lessons.length} lessons · Study in order or revisit the topics listed under each step.
        </p>
        <ol>
          {route.topics.map((c) => (
            <li key={c.id}>
              <h3>
                {c.title} · {count(c, s.done)} of {c.lessons.length}
              </h3>
              <p>{c.lessons.map((l) => (s.done.includes(l.id) ? '✓ ' : '□ ') + l.title).join(' · ')}</p>
              {c.requires.length > 0 && (
                <small>Builds on {c.requires.map((id) => connections[id].label).join(', ')}</small>
              )}
            </li>
          ))}
        </ol>
      </div>
      {beyond.length > 0 && (
        <div className="map-beyond no-print">
          <h2>After {goal.title.toLowerCase()}</h2>
          <p>Choose another destination to see what this topic prepares you for.</p>
          <div className="row">
            {beyond.map((c) => (
              <a key={c.id} className="btn secondary small" href={mapLink(c)}>
                {c.title}
                <ArrowRight />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
