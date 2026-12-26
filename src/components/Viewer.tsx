import { useRef, useState, type PointerEvent } from 'react'
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Download,
  Move,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react'
import { type Guide } from '../guides/paper.tsx'
import { models, modelLink, type Model } from '../spatial/catalog.ts'
import { fmt, type View } from '../spatial/camera.tsx'
import { parseView, turn, type ModelSettings } from '../spatial/settings.ts'
import { drawings, Stage } from '../spatial/render.tsx'
import { Notes } from './Elements.tsx'

function download(svg: SVGSVGElement, label: string, name: string) {
  const output = svg.cloneNode(true) as SVGSVGElement
  output.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  output.setAttribute('width', '1280')
  output.setAttribute('height', '800')
  output.setAttribute('font-family', 'sans-serif')
  const title = document.createElementNS(output.namespaceURI, 'title')
  title.textContent = label
  output.prepend(title)
  const link = document.createElement('a')
  const url = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(output)], { type: 'image/svg+xml' }),
  )
  link.href = url
  link.download = 'math-atlas-' + name + '.svg'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

export default function Viewer({ m, g, raw, back }: { m: Model; g: Guide; raw?: string; back: string }) {
  const [label, min, max, step, start] = g.dial
  const [[value, yaw, tilt], set] = useState<ModelSettings>(() => parseView(raw, g.dial, m.view))
  const [link, message] = useState('')
  const space = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; id: number; start: View } | null>(null)
  function update(v: number = value, view: View = [yaw, tilt]) {
    set([v, ...view])
    message('')
  }
  const { drawing, caption } = drawings[m.id](value, [yaw, tilt])
  const { art, result, notice } = g.draw(value)
  const fullLabel = m.title + '. ' + label + ' ' + fmt(value) + '. ' + caption
  function down(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, start: [yaw, tilt] }
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const data = drag.current
    if (!data || data.id !== e.pointerId) return
    const azimuth = turn(data.start[0] + (e.clientX - data.x) * 0.65)
    const pitch = Math.round(Math.max(0, Math.min(90, data.start[1] - (e.clientY - data.y) * 0.38)))
    update(value, [azimuth, pitch])
  }
  async function copy() {
    const href = location.href.split('#')[0] + modelLink(m.id, value, [yaw, tilt])
    try {
      await navigator.clipboard.writeText(href)
      message('Copied')
    } catch {
      message(href)
    }
  }
  const cameras: [string, View][] = [
    ['Angled', m.view],
    ['Top', [0, 90]],
    ['Front', [0, 0]],
  ]
  const next = models[models.indexOf(m) + 1]
  return (
    <>
      <div className="spatial-pair">
        <section className="solid panel" aria-label="Interactive 3D model">
          <div className="model-tools no-print">
            <div className="viewpoints" role="group" aria-label="Viewpoint">
              {cameras.map(([name, v]) => (
                <button
                  type="button"
                  key={name}
                  onClick={() => update(value, v)}
                  aria-pressed={yaw === v[0] && tilt === v[1]}
                >
                  {name}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="Reset 3D model"
              title="Reset model"
              onClick={() => update(start, m.view)}
            >
              <RotateCcw />
            </button>
          </div>
          <div
            className="orbit"
            ref={space}
            onPointerDown={down}
            onPointerMove={move}
            onLostPointerCapture={() => {
              drag.current = null
            }}
          >
            <Stage drawing={drawing} label={fullLabel} />
          </div>
          <div className="camera-tools no-print">
            <span>
              <Move />
              Drag to rotate
            </span>
            <details>
              <summary>
                <SlidersHorizontal /> Camera angles <ChevronDown />
              </summary>
              <div className="camera-angles">
                <label>
                  Rotation{' '}
                  <input
                    type="range"
                    min={-180}
                    max={180}
                    value={yaw}
                    onChange={(e) => update(value, [+e.target.value, tilt])}
                    aria-label="Camera rotation"
                  />
                  <output aria-live="off">{fmt(yaw)}°</output>
                </label>
                <label>
                  Tilt{' '}
                  <input
                    type="range"
                    min={0}
                    max={90}
                    value={tilt}
                    onChange={(e) => update(value, [yaw, +e.target.value])}
                    aria-label="Camera tilt"
                  />
                  <output aria-live="off">{tilt}°</output>
                </label>
              </div>
            </details>
          </div>
          <div className="model-input">
            <label htmlFor="model-value">
              <b>{label}</b>
              <output aria-live="off" htmlFor="model-value">
                {fmt(value)}
              </output>
            </label>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={value}
              className="no-print"
              id="model-value"
              onChange={(e) => update(+e.target.value)}
            />
            <div className="model-presets row no-print">
              <span>Compare</span>
              {m.values.map((v) => (
                <button type="button" key={v} aria-pressed={value === v} onClick={() => update(v)}>
                  {fmt(v)}
                </button>
              ))}
            </div>
          </div>
        </section>
        <section className="spatial-reading">
          <div className="panel">
            <div className="eyebrow">2D · Same setting</div>
            <svg
              className="sketch"
              role="img"
              aria-label={g.title + '. ' + result + '. ' + notice}
              viewBox="0 0 520 240"
            >
              {art}
            </svg>
            <div className="spatial-result" aria-live="polite">
              <strong>{result}</strong>
              <p>{caption}</p>
            </div>
            <details>
              <summary>
                Check your prediction
                <ChevronDown />
              </summary>
              <p>{m.explanation}</p>
            </details>
          </div>
          <a href={back} className="link">
            <BookOpen />
            Read the lesson
            <ArrowRight />
          </a>
        </section>
      </div>
      <div className="model-actions row no-print">
        <button type="button" className="btn secondary small" onClick={copy}>
          {link === 'Copied' ? <Check /> : <Copy />} {link === 'Copied' ? 'Copied' : 'Copy view link'}
        </button>
        <button
          type="button"
          className="btn secondary small"
          onClick={() => download(space.current!.querySelector('svg')!, fullLabel, m.id + '-' + value)}
        >
          <Download />
          Save diagram
        </button>
        <a className="link" href={next ? modelLink(next.id) : '#/models'}>
          {next ? 'Next model' : 'All 3D models'} <ArrowRight />
        </a>
      </div>
      {link && link !== 'Copied' && (
        <label className="manual-copy">
          Copy this view link
          <input
            type="text"
            aria-label="View link"
            readOnly
            value={link}
            onFocus={(e) => e.target.select()}
          />
        </label>
      )}
      <Notes id={'lesson/' + m.id} />
    </>
  )
}
