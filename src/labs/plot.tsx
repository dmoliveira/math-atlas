import type { ReactNode } from 'react'

export type Knob = [
  name: string,
  min: number,
  max: number,
  step: number,
  initial: number,
  options?: string[],
]
export type Pair = [string, number | string]
export type Scene = { drawing: ReactNode; readings: Pair[] }
export type Experiment = { knobs: Knob[]; draw: (values: number[]) => Scene; spatial?: boolean }
export const initial = (e: Experiment) => e.knobs.map((k) => k[4])
export const teal = '#12664f',
  orange = '#cb491c',
  blue = '#4057b5',
  ink = '#203e37',
  mist = '#d5e8df',
  axis = '#718a82'
export const range = (n: number) => Array.from({ length: n }, (_, i) => i)
export const fmt = (x: number, d = 3) => Number(x.toFixed(d)).toString()
export type XY = [number, number]
export function plot(
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  dx: number,
  dy: number,
  box = [50, 23, 526, 295],
) {
  const [l, t, w, h] = box
  const X = (x: number) => l + (w * (x - x0)) / (x1 - x0)
  const Y = (y: number) => t + h - (h * (y - y0)) / (y1 - y0)
  const ticks = (a: number, b: number, step: number) =>
    range(Math.floor(b / step) - Math.ceil(a / step) + 1).map((i) => (Math.ceil(a / step) + i) * step)
  const axes = (
    <g fontSize="14" fill="#48635b">
      {ticks(x0, x1, dx).map((x) => (
        <g key={x}>
          <line
            x1={X(x)}
            x2={X(x)}
            y1={t}
            y2={t + h}
            stroke={Math.abs(x) < 1e-8 ? axis : '#dce7e1'}
            strokeWidth={x === 0 ? 1.6 : 1}
          />
          <text x={X(x)} y={t + h + 21} textAnchor="middle">
            {fmt(x, 2)}
          </text>
        </g>
      ))}
      {ticks(y0, y1, dy).map((y) => (
        <g key={y}>
          <line
            x1={l}
            x2={l + w}
            y1={Y(y)}
            y2={Y(y)}
            stroke={Math.abs(y) < 1e-8 ? axis : '#dce7e1'}
            strokeWidth={y === 0 ? 1.6 : 1}
          />
          <text x={l - 9} y={Y(y) + 5} textAnchor="end">
            {fmt(y, 2)}
          </text>
        </g>
      ))}
    </g>
  )
  function line(x: number, y: number, u: number, v: number, color = teal, dash = false, width = 2.8) {
    return (
      <line
        x1={X(x)}
        x2={X(u)}
        y1={Y(y)}
        y2={Y(v)}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dash ? '6 5' : undefined}
        strokeLinecap="round"
      />
    )
  }
  function path(ps: XY[], color = teal, width = 3, dash = false) {
    return (
      <polyline
        fill="none"
        stroke={color}
        strokeLinejoin="round"
        strokeWidth={width}
        strokeDasharray={dash ? '6 5' : undefined}
        points={ps.map(([x, y]) => fmt(X(x), 2) + ',' + fmt(Y(y), 2)).join(' ')}
      />
    )
  }
  function curve(f: (x: number) => number, color = teal, from = x0, to = x1, width = 3, dash = false) {
    return path(
      range(241).map((i) => {
        const x = from + ((to - from) * i) / 240
        return [x, f(x)]
      }),
      color,
      width,
      dash,
    )
  }
  function mark(x: number, y: number, color = orange, r = 5) {
    return <circle cx={X(x)} cy={Y(y)} r={r} fill={color} stroke="#fff" strokeWidth="1.7" />
  }
  function rect(x: number, y: number, u: number, v: number, color = teal, opacity = 0.22) {
    return (
      <rect
        x={Math.min(X(x), X(u))}
        y={Math.min(Y(y), Y(v))}
        width={Math.abs(X(u) - X(x))}
        height={Math.abs(Y(v) - Y(y))}
        stroke={color}
        fill={color}
        fillOpacity={opacity}
      />
    )
  }
  function frame(children: ReactNode) {
    return (
      <>
        {axes}
        <svg x={l} y={t} width={w} height={h} viewBox={[l, t, w, h].join(' ')} overflow="hidden">
          {children}
        </svg>
      </>
    )
  }
  return { X, Y, axes, line, curve, path, mark, rect, frame }
}
export function Diagram({ scene, title }: { scene: Scene; title: string }) {
  return (
    <svg
      viewBox="0 0 600 360"
      role="img"
      aria-label={title + '. ' + scene.readings.map(([k, v]) => k + ' ' + v).join('. ')}
      className="diagram"
      fill={ink}
      fontFamily="Arial, sans-serif"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      {scene.drawing}
    </svg>
  )
}
