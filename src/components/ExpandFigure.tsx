import { useRef, useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Download, Maximize2, ZoomIn, ZoomOut, X } from 'lucide-react'
import type { Guide } from '../guides/paper.tsx'
import type { Lesson } from '../content/model.ts'
import { download } from '../lib/diagram.ts'

type Props = {
  g: Guide
  lesson: Lesson
  value: number
  change: (n: number) => void
  pause?: () => void
  text?: boolean
}
export function ExpandFigure(props: Props) {
  const [open, show] = useState(false)
  return (
    <>
      <button
        type="button"
        className={props.text ? 'link' : 'icon-btn'}
        title="Enlarge figure"
        aria-label="Enlarge figure"
        aria-haspopup="dialog"
        onClick={() => {
          props.pause?.()
          show(true)
        }}
      >
        <Maximize2 />
        {props.text ? 'Enlarge' : ''}
      </button>
      {open && createPortal(<Focused {...props} close={() => show(false)} />, document.body)}
    </>
  )
}

function Focused({ g, lesson, value, change, close }: Props & { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [zoom, magnify] = useState(false)
  const [name, min, max, step, , labels] = g.dial
  const display = labels?.[Math.round((value - min) / step)] ?? String(value).replace(/^-/, '−')
  const { result, notice, art } = g.draw(value)
  const label = g.title + '. ' + name + ' ' + display + '. ' + result + '. ' + notice
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog className="figure-screen" ref={ref} aria-label="Enlarged figure" onClose={close}>
      <div className="zoom-head">
        <h2>{g.title}</h2>
        <button
          type="button"
          aria-label="Close enlarged figure"
          title="Close enlarged figure"
          className="icon-btn"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
      </div>
      <div
        className={'zoom-canvas' + (zoom ? ' magnified' : '')}
        tabIndex={zoom ? 0 : undefined}
        role="region"
        aria-label="Figure details"
      >
        <svg className="sketch" ref={svg} viewBox="0 0 520 240" role="img" aria-label={label}>
          {art}
        </svg>
      </div>
      <div className="zoom-bottom">
        <div className="dial">
          <label htmlFor="large-value">{name}</label>
          <output aria-live="off" htmlFor="large-value">
            {display}
          </output>
          <div className="dial-track">
            <input
              type="range"
              id="large-value"
              min={min}
              max={max}
              step={step}
              value={value}
              aria-valuetext={display}
              onChange={(e) => change(+e.target.value)}
            />
          </div>
        </div>
        <div className="zoom-result" aria-live="polite">
          <strong>{result}</strong>
          <p>{notice}</p>
        </div>
        <div className="row">
          <button type="button" className="btn secondary small" onClick={() => magnify(!zoom)}>
            {zoom ? (
              <>
                <ZoomOut />
                Fit figure
              </>
            ) : (
              <>
                <ZoomIn />
                Zoom in
              </>
            )}
          </button>
          <button
            type="button"
            className="btn secondary small"
            onClick={() => download(svg.current!, label, lesson.id + '-' + value)}
          >
            <Download />
            Save diagram
          </button>
        </div>
        {zoom && <p>Scroll inside the diagram to see its edges.</p>}
      </div>
    </dialog>
  )
}
