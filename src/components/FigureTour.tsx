import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Headphones, Pause, RotateCcw } from 'lucide-react'
import { parent } from '../content/catalog.ts'
import type { Lesson } from '../content/model.ts'
import { clock, playSolo } from '../lib/audio.ts'
import './figure-tour.css'

type Stop = [value: number, text: string]
type Script = { steps: Stop[]; times?: number[] }
type Props = {
  lesson: Lesson
  active: boolean
  show: (value: number) => void
  close: () => void
}
const scripts = import.meta.glob<Record<string, Stop[]>>('../tours/*.json', { import: 'default' })
const cues = import.meta.glob<Record<string, { times: number[] }>>('../tours/timing/*.json', {
  import: 'default',
})

export function FigureTour(props: Props) {
  const [script, ready] = useState<Script>()
  const { lesson } = props
  useEffect(() => {
    const file = parent(lesson).id + '.json'
    let disposed = false
    const words = scripts['../tours/' + file]()
    const timing = cues['../tours/timing/' + file]?.().catch(() => undefined)
    Promise.all([words, timing])
      .then(([chapter, time]) => {
        if (!disposed && chapter[lesson.id])
          ready({ steps: chapter[lesson.id], times: time?.[lesson.id]?.times })
      })
      .catch(() => {
        // A chapter with an unavailable transcript still has its full interactive diagram.
      })
    return () => {
      disposed = true
    }
  }, [lesson])
  return script ? <Controls {...props} {...script} /> : null
}

function Controls({ lesson, active, show, close, steps, times }: Props & Script) {
  const ref = useRef<HTMLAudioElement>(null)
  const pending = useRef<number | null>(0)
  const [position, at] = useState(0)
  const [elapsed, time] = useState(0)
  const [playing, play] = useState(false)
  const [waiting, buffer] = useState(false)
  const [finished, end] = useState(false)
  const [failed, fail] = useState(false)
  const [speed, rate] = useState(1)
  const duration = times?.at(-1) ?? 0

  useEffect(() => {
    if (!active) {
      ref.current?.pause()
      pending.current = 0
      time(0)
      at(0)
      end(false)
    }
  }, [active])
  useEffect(() => {
    const el = ref.current
    return () => el?.pause()
  }, [])

  function select(i: number) {
    // Reading a step never needs a media request, including when the audio is offline.
    ref.current?.pause()
    pending.current = times?.[i] ?? 0
    time(pending.current)
    at(i)
    end(false)
    show(steps[i][0])
  }
  function seek(el: HTMLAudioElement) {
    if (pending.current !== null && el.readyState >= 1) {
      el.currentTime = pending.current
      pending.current = null
    }
    el.playbackRate = speed
  }
  function sync(el: HTMLAudioElement) {
    if (!active || !times || el.paused || pending.current !== null) return
    const t = el.currentTime
    time(t)
    const i = t >= times[2] ? 2 : t >= times[1] ? 1 : 0
    if (i !== position) {
      at(i)
      show(steps[i][0])
    }
  }
  function toggle() {
    const el = ref.current!
    if (!el.paused) {
      el.pause()
      return
    }
    if (!active || finished) select(0)
    seek(el)
    void el.play().catch((e) => {
      if (e.name !== 'AbortError') fail(true)
    })
  }
  return (
    <div className="figure-tour no-print" role="group" aria-label="Guided figure">
      <div className="tour-bar">
        {times && (
          <audio
            ref={ref}
            src={'./tours/' + lesson.id + '.mp3'}
            preload="none"
            onPlay={(e) => {
              playSolo(e.currentTarget)
              play(true)
            }}
            onWaiting={() => buffer(true)}
            onPlaying={() => buffer(false)}
            onPause={() => {
              play(false)
              buffer(false)
            }}
            onEnded={() => {
              end(true)
              time(duration)
              play(false)
            }}
            onLoadedMetadata={(e) => seek(e.currentTarget)}
            onTimeUpdate={(e) => sync(e.currentTarget)}
            onError={() => {
              fail(true)
              play(false)
              buffer(false)
            }}
          />
        )}
        {times && !failed ? (
          <button type="button" className="tour-speak" aria-busy={waiting} onClick={toggle}>
            {playing ? <Pause /> : finished ? <RotateCcw /> : <Headphones />}
            {playing ? 'Pause tour' : finished ? 'Replay tour' : active ? 'Play tour' : 'Explain figure'}
            <span aria-hidden="true">
              {waiting ? 'Loading…' : clock(Math.ceil(duration - Math.min(duration, elapsed)))}
            </span>
          </button>
        ) : (
          <span role="status">{failed ? 'Audio unavailable' : 'Figure guide'}</span>
        )}
        <button
          type="button"
          className="tour-read"
          aria-expanded={active}
          aria-controls="tour-steps"
          onClick={() => (active ? close() : select(0))}
        >
          {active ? 'Close steps' : 'Read steps'} <ChevronDown />
        </button>
      </div>
      <div id="tour-steps" hidden={!active}>
        <div className="tour-options">
          {steps.map(([v], i) => (
            <button type="button" key={v} aria-pressed={position === i} onClick={() => select(i)}>
              Step {i + 1}
            </button>
          ))}
          {times && !failed && (
            <select
              aria-label="Tour speed"
              value={speed}
              onChange={(e) => {
                rate(+e.target.value)
                ref.current!.playbackRate = +e.target.value
              }}
            >
              {[0.75, 1, 1.25, 1.5].map((n) => (
                <option key={n} value={n}>
                  {n}×
                </option>
              ))}
            </select>
          )}
        </div>
        <p aria-live={playing ? 'off' : 'polite'}>{steps[position][1]}</p>
        {times && !failed && <progress value={elapsed} max={duration} aria-label="Tour progress" />}
      </div>
    </div>
  )
}
