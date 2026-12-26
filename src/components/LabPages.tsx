import { lazy, Suspense, useRef, useState, type PointerEvent } from 'react'
import {
  ArrowRight,
  Box,
  ChevronDown,
  ChevronLeft,
  CodeXml,
  CirclePlay,
  Clapperboard,
  Copy,
  Download,
  FlaskConical,
  Move,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react'
import { chapters } from '../content/catalog.ts'
import { films } from '../content/films.ts'
import { idNumber, chapterUrl } from '../content/paths.ts'
import { useStudy } from '../lib/study.tsx'
import type { Chapter } from '../content/model.ts'
import { experiments, guide } from '../labs/index.ts'
import { Diagram, initial, type Knob } from '../labs/plot.tsx'
import { Breadcrumbs, Heading, Notes, Save, Tools } from './Elements.tsx'

import { SpatialGrid } from './Spatial.tsx'
import { LoadGuard } from './LoadGuard.tsx'

const CodeWalk = lazy(() => import('./CodeWalk.tsx'))

function Thumbnail({ c }: { c: Chapter }) {
  const exp = experiments[c.id]
  const v = initial(exp)
  if (c.id === 'fields') {
    v[0] = 2
    v[3] = 22
  }
  return (
    <div className="thumb">
      <Diagram scene={exp.draw(v)} title={c.labTitle} />
    </div>
  )
}
export function LabTiles({ list, film = false }: { list: Chapter[]; film?: boolean }) {
  return (
    <div className="grid3 lab-tiles">
      {list.map((c) => (
        <article className="lab-tile" key={c.id}>
          <a href={(film ? '#/film/' : '#/lab/') + c.id}>
            <Thumbnail c={c} />
            {film && <CirclePlay className="play-icon" />}
            <div className="lab-name">
              <div className="eyebrow">
                {film ? 'Film ' + idNumber(c) : experiments[c.id].spatial ? '3D' : '2D'} · {c.title}
              </div>
              <h3>
                {c.labTitle}
                <ArrowRight />
              </h3>
            </div>
          </a>
          {!film && <Save compact id={'lab/' + c.id} />}
        </article>
      ))}
    </div>
  )
}
export function Labs() {
  const [filter, select] = useState('All labs')
  const list = chapters.filter(
    (c) =>
      filter === 'All labs' || filter === (experiments[c.id].spatial ? '3D' : '2D') || c.stage === filter,
  )
  return (
    <div className="page">
      <Heading
        kicker="Experiment"
        title="Visual labs"
        description="Move a point, change a rate or turn a surface. Each lab includes a guided experiment, a short film and JavaScript you can run."
      >
        <div className="topic-tools">
          <a className="btn secondary" href="#/models">
            <Box />
            3D lesson models
          </a>
          <a className="btn secondary" href="#/films">
            <Clapperboard />
            Video library
          </a>
        </div>
      </Heading>
      <div className="chips">
        {['All labs', '2D', '3D', 'Foundations', 'Core', 'Applied', 'Advanced'].map((text) => (
          <button className="chip" key={text} aria-pressed={filter === text} onClick={() => select(text)}>
            {text}
          </button>
        ))}
      </div>
      <LabTiles list={list} />
      {filter === '3D' && (
        <section className="block">
          <h2>3D lesson models</h2>
          <SpatialGrid />
        </section>
      )}
    </div>
  )
}
function clamp(v: number, k: Knob) {
  return Number(Math.max(k[1], Math.min(k[2], k[1] + Math.round((v - k[1]) / k[3]) * k[3])).toFixed(6))
}
export function LabPage({ chapter: c, terrain }: { chapter: Chapter; terrain: boolean }) {
  const { s } = useStudy()
  const exp = experiments[c.id]
  const cues = films[c.id]
  const defaults = initial(exp)
  if (terrain && c.id === 'fields') defaults.splice(0, 5, 2, 0.8, -0.55, 22, 35)
  const [values, update] = useState(() => {
    const hash = location.hash.split('/')[3]
    if (!hash?.startsWith('v=')) return defaults
    const given = hash.slice(2).split(',').map(Number)
    if (given.length !== defaults.length || !given.every(Number.isFinite)) return defaults
    return given.map((v, i) => clamp(v, exp.knobs[i]))
  })
  const [step, show] = useState(-1)
  const [coding, toggleCode] = useState(false)
  const [link, copied] = useState('')
  const scene = exp.draw(values)
  function apply(v: number[], index = -1) {
    update(v)
    show(index)
    copied('')
  }
  const drag = useRef<{ x: number; y: number; values: number[] } | null>(null)
  function start(e: PointerEvent<HTMLDivElement>) {
    if (!exp.spatial) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, values: [...values] }
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current || !exp.spatial) return
    const { x, y, values: v } = drag.current
    const a = v.length - 2
    const angle = v[a] + (e.clientX - x) * 0.65
    apply([
      ...v.slice(0, a),
      Math.round(((((angle + 540) % 360) + 360) % 360) - 180),
      clamp(v[a + 1] - (e.clientY - y) * 0.4, exp.knobs[a + 1]),
    ])
  }
  async function share() {
    const url = location.href.split('#')[0] + '#/lab/' + c.id + '/v=' + values.join(',')
    try {
      await navigator.clipboard.writeText(url)
      copied('Copied')
    } catch {
      copied(url)
    }
  }
  return (
    <div className="page lab-page">
      <Breadcrumbs
        items={[
          ['Visual labs', '#/labs'],
          [c.title, chapterUrl(c.id, s.path)],
        ]}
      />
      <Heading title={c.labTitle} kicker={(exp.spatial ? '3D' : '2D') + ' lab ' + idNumber(c)}>
        <Tools id={'lab/' + c.id} />
      </Heading>
      <div className="lab-grid">
        <div className="stage">
          <div
            className={'canvas ' + (exp.spatial ? 'spatial' : '')}
            onPointerDown={start}
            onPointerMove={move}
            onLostPointerCapture={() => (drag.current = null)}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
          >
            <Diagram scene={scene} title={c.labTitle} />
          </div>
          {exp.spatial && (
            <div className="rotate">
              <Move />
              Drag to rotate or use the rotation and tilt sliders
            </div>
          )}
          <div className="measurements" aria-live="polite">
            {scene.readings.map(([key, value]) => (
              <div key={key}>
                <small>{key}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="controls panel">
          <div className="mode">
            <button aria-pressed={step < 0} onClick={() => show(-1)}>
              <SlidersHorizontal /> Explore
            </button>
            <button
              aria-pressed={step >= 0}
              onClick={() => {
                apply(cues[0][1], 0)
                document.querySelector('.lab-grid')?.scrollIntoView({ block: 'nearest' })
              }}
            >
              <FlaskConical /> Guided steps
            </button>
          </div>
          {step >= 0 ? (
            <section className="steps">
              <div className="eyebrow">
                Guided experiment {step >= 0 && ' · ' + (step + 1) + ' / ' + cues.length}
              </div>
              <p aria-live="polite">{cues[step][0]}</p>
              <div className="row">
                {step > 0 && (
                  <button
                    className="icon-btn"
                    aria-label="Previous step"
                    onClick={() => apply(cues[step - 1][1], step - 1)}
                  >
                    <ChevronLeft />
                  </button>
                )}
                <button
                  className="btn primary small advance"
                  onClick={() => {
                    const n = (step + 1) % cues.length
                    apply(cues[n][1], n)
                  }}
                >
                  {step === cues.length - 1 ? 'Start again' : 'Next step'} <ArrowRight />
                </button>
                <a className="link" href={'#/film/' + c.id}>
                  <CirclePlay />
                  Watch film
                </a>
              </div>
            </section>
          ) : (
            <>
              {' '}
              <div className="row spread">
                <h2>Controls</h2>
                <button className="link" onClick={() => apply(defaults)}>
                  <RotateCcw />
                  Reset
                </button>
              </div>
              {exp.knobs.map(([name, min, max, delta, , options], i) => (
                <label className="control" key={name}>
                  <span>
                    {name}
                    {!options && <b className="number">{values[i]}</b>}
                  </span>
                  {options ? (
                    <select
                      value={values[i]}
                      onChange={(e) =>
                        apply(values.map((v, j) => (i === j ? Number(e.target.value) : v)))
                      }
                    >
                      {options.map((label, n) => (
                        <option value={n} key={label}>
                          {label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      aria-label={name}
                      type="range"
                      min={min}
                      max={max}
                      step={delta}
                      value={values[i]}
                      onChange={(e) =>
                        apply(values.map((v, j) => (i === j ? Number(e.target.value) : v)))
                      }
                    />
                  )}
                </label>
              ))}
            </>
          )}
          <button onClick={share} className="btn secondary small">
            <Copy />
            {link === 'Copied' ? 'Settings link copied' : 'Copy link with settings'}
          </button>
          {link && link !== 'Copied' && (
            <input
              aria-label="Link with settings"
              readOnly
              value={link}
              onFocus={(e) => e.target.select()}
            />
          )}
        </div>
      </div>
      <details className="code-walk" onToggle={(e) => toggleCode(e.currentTarget.open)}>
        <summary>
          <CodeXml />
          See the JavaScript
          <span>Compare two inputs and download the program</span>
          <ChevronDown />
        </summary>
        {coding && (
          <LoadGuard notice>
            <Suspense fallback={<p role="status">Loading the program…</p>}>
              <CodeWalk id={c.id} values={values} apply={apply} />
            </Suspense>
          </LoadGuard>
        )}
      </details>
      <div className="grid2 block">
        <div>
          <h2>Read the diagram</h2>
          <p>{guide[c.id]}</p>
          <h3>Try it yourself</h3>
          <p>{c.experiment}</p>
          <Notes id={'lab/' + c.id} />
        </div>
        <section className="panel applications">
          <h2>Take it further</h2>
          <div className="stack">
            <a className="link" href={'#/film/' + c.id}>
              <CirclePlay />
              Watch the narrated film
            </a>
            <a className="link" href={chapterUrl(c.id, s.path)}>
              {c.title} lessons <ArrowRight />
            </a>
            <a className="link" href={'#/project/' + c.id}>
              Project · {c.project[0]} <ArrowRight />
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
export function Films() {
  return (
    <div className="page">
      <Heading
        kicker="Watch & listen"
        title="Video library"
        description="Twenty short, narrated experiments. Turn on English captions, follow the transcript or open a lab to test the idea yourself."
      >
        <a className="btn secondary" href="#/labs">
          <Box />
          Visual labs
        </a>
      </Heading>
      <LabTiles list={chapters} film />
    </div>
  )
}
export function Film({ chapter: c }: { chapter: Chapter }) {
  const [failed, fail] = useState(false)
  const path = './media/' + c.id
  const next = chapters[chapters.indexOf(c) + 1]
  return (
    <div className="page reading wide">
      <Breadcrumbs items={[['Video library', '#/films']]} />
      <Heading kicker={'Film ' + idNumber(c) + ' · ' + c.title} title={c.labTitle} />
      <video controls playsInline preload="metadata" aria-label={c.labTitle} onError={() => fail(true)}>
        <source src={path + '.mp4'} type='video/mp4; codecs="avc1.64001f, mp4a.40.2"' />
        <source src={path + '.webm'} type='video/webm; codecs="vp9, opus"' onError={() => fail(true)} />
        <track kind="captions" src={path + '.vtt'} srcLang="en" label="English" default />
      </video>
      {failed && (
        <p className="warning">
          This browser could not play the video. Download the MP4 or follow the transcript and experiment
          below.
        </p>
      )}
      <div className="row actions">
        <a className="btn primary" href={'#/lab/' + c.id}>
          <Box />
          Open interactive lab
        </a>
        <a className="btn secondary" download href={path + '.mp4'}>
          <Download />
          Download video
        </a>
      </div>
      <section className="text-section">
        <h2>Transcript</h2>
        {films[c.id].map(([text, v], i) => (
          <p key={i}>
            <a href={'#/lab/' + c.id + '/v=' + v.join(',')}>Step {i + 1}</a> · {text}
          </p>
        ))}
      </section>
      {next && (
        <a className="link" href={'#/film/' + next.id}>
          Next film · {next.labTitle} <ArrowRight />
        </a>
      )}
    </div>
  )
}
