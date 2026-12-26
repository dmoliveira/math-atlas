import type { ReactNode } from 'react'
import { range, fmt, teal, blue, orange, ink, mist, axis } from '../labs/plot.tsx'
export { range, fmt, teal, blue, orange, ink, mist, axis }
export const gold = '#f9bd55',
  jade = '#43ad8c',
  lilac = '#b5c4fc',
  peach = '#ffab70',
  ivory = '#fffefa'
export const pi = Math.PI,
  tau = 2 * pi
export type Point = [number, number]
export type Motion = [
  caption: string,
  min: number,
  max: number,
  step: number,
  start: number,
  labels?: string[],
]
export type Sketch = { art: ReactNode; result: string; notice: string }
export const frame = (art: ReactNode, result: string, notice: string): Sketch => ({ art, result, notice })
export function guide(
  title: string,
  dial: Motion,
  draw: (x: number) => Sketch,
  start: string,
  principle: string,
  caution: string,
  challenge: string,
  hint: string,
  solution: [string, string, string],
) {
  return { title, dial, draw, start, principle, caution, challenge, hint, solution }
}
export type Guide = ReturnType<typeof guide>
export type ChapterGuides = Record<string, Guide>
export function quantity(n: number, one: string, many = one + 's') {
  return round(n, 6) + ' ' + (Math.abs(n) === 1 ? one : many)
}
export const round = (n: number, d = 2) => fmt(n, d).replace(/^-/, '−')
export const times = (n: number, fn: (i: number) => ReactNode) =>
  range(n).map((i) => <g key={i}>{fn(i)}</g>)
export function text(
  x: number,
  y: number,
  value: ReactNode,
  color = ink,
  size = 19,
  anchor: 'start' | 'middle' | 'end' = 'middle',
  bold = 600,
) {
  return (
    <text
      x={x}
      y={y}
      fill={color}
      fontWeight={bold}
      fontSize={size}
      textAnchor={anchor}
      dominantBaseline="middle"
    >
      {value}
    </text>
  )
}
export function box(x: number, y: number, w: number, h: number, fill = mist, r = 7, stroke = 'none') {
  return <rect x={x} y={y} width={w} height={h} fill={fill} rx={r} stroke={stroke} strokeWidth={1.5} />
}
export function ball(x: number, y: number, r: number, fill = teal, stroke = 'none', width = 2) {
  return <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={width} />
}
export function line(
  x: number,
  y: number,
  u: number,
  v: number,
  color = teal,
  width = 3,
  dashed = false,
) {
  return (
    <line
      x1={x}
      y1={y}
      x2={u}
      y2={v}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray={dashed ? '6 6' : undefined}
    />
  )
}
export function arrow(x: number, y: number, u: number, v: number, color = teal, width = 3) {
  const a = Math.atan2(v - y, u - x),
    l = Math.min(12, Math.hypot(v - y, u - x) * 0.55)
  return (
    <>
      {line(x, y, u, v, color, width)}
      {[-0.46, 0.46].map((t) => (
        <g key={t}>{line(u, v, u - l * Math.cos(a + t), v - l * Math.sin(a + t), color, width)}</g>
      ))}
    </>
  )
}
export function poly(points: Point[], color = teal, fill = 'none', width = 3, dash = false) {
  return (
    <polyline
      points={points.map((p) => p.map((x) => fmt(x, 2)).join(',')).join(' ')}
      fill={fill}
      stroke={color}
      strokeWidth={width}
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeDasharray={dash ? '6 5' : undefined}
    />
  )
}
export function arc(x: number, y: number, r: number, angle: number, color = orange, from = 0) {
  return poly(
    range(65).map((i) => [
      x + r * Math.cos(from + (angle * i) / 64),
      y - r * Math.sin(from + (angle * i) / 64),
    ]),
    color,
    'none',
    4,
  )
}
export function strip(
  x: number,
  y: number,
  width: number,
  height: number,
  n: number,
  filled: number,
  color = jade,
) {
  const w = width / n
  return times(n, (i) =>
    box(x + i * w + 1, y, w - 2, height, i < filled ? color : '#e4eae4', Math.min(5, w / 5)),
  )
}
export function numberLine(lo: number, hi: number, at = 145, step = 1) {
  const X = (x: number) => 40 + ((x - lo) * 440) / (hi - lo)
  const axisLine = (
    <>
      {arrow(26, at, 499, at, axis, 2)}
      {times(Math.round((hi - lo) / step) + 1, (i) => {
        const v = lo + i * step
        return (
          <>
            {line(X(v), at - 6, X(v), at + 6, ink, 1.6)}
            {text(X(v), at + 26, round(v), v === 0 ? teal : ink, 16)}
          </>
        )
      })}
    </>
  )
  return { X, axisLine }
}
export function graph(
  x0: number,
  x1: number,
  y0: number,
  y1: number,
  dx: number,
  dy: number,
  box = [54, 17, 434, 184],
) {
  const [left, top, w, h] = box
  const X = (x: number) => left + (w * (x - x0)) / (x1 - x0)
  const Y = (y: number) => top + h - (h * (y - y0)) / (y1 - y0)
  const pt = (x: number, y: number): Point => [X(x), Y(y)]
  const path = (p: Point[], color = teal, fill = 'none', width = 3, dashed = false) =>
    poly(
      p.map(([x, y]) => pt(x, y)),
      color,
      fill,
      width,
      dashed,
    )
  function curve(fn: (v: number) => number, color = teal, from = x0, to = x1, dash = false, width = 3.5) {
    return path(
      range(181).map((i) => {
        const v = from + ((to - from) * i) / 180
        return [v, fn(v)]
      }),
      color,
      'none',
      width,
      dash,
    )
  }
  const ray = (x: number, y: number, u: number, v: number, color = teal, dashed = false, width = 3) =>
    line(X(x), Y(y), X(u), Y(v), color, width, dashed)
  const dot = (x: number, y: number, color = orange, r = 6) => ball(X(x), Y(y), r, color, ivory, 2)
  const bar = (x: number, y: number, u: number, v: number, c = mist) => (
    <rect
      x={X(Math.min(x, u))}
      y={Y(Math.max(y, v))}
      width={Math.abs(X(x) - X(u))}
      height={Math.abs(Y(v) - Y(y))}
      fill={c}
      stroke={ivory}
      strokeWidth={1}
    />
  )
  const area = (f: (x: number) => number, a: number, b: number, color = mist, base = 0) =>
    path(
      [
        [a, base],
        ...range(91).map((i) => {
          const x = a + (i * (b - a)) / 90
          return [x, f(x)] as Point
        }),
        [b, base],
      ],
      'none',
      color,
      0,
    )
  const axes = (
    <>
      {times(Math.floor(x1 / dx) - Math.ceil(x0 / dx) + 1, (i) => {
        const v = (Math.ceil(x0 / dx) + i) * dx
        return (
          <>
            {line(X(v), top, X(v), top + h, v === 0 ? axis : '#dbe6df', v === 0 ? 1.8 : 1)}
            {text(X(v), top + h + 21, round(v), ink, 15, 'middle', 500)}
          </>
        )
      })}
      {times(Math.floor(y1 / dy) - Math.ceil(y0 / dy) + 1, (i) => {
        const v = (Math.ceil(y0 / dy) + i) * dy
        return (
          <>
            {line(left, Y(v), left + w, Y(v), v === 0 ? axis : '#dbe6df', v === 0 ? 1.8 : 1)}
            {text(left - 9, Y(v), round(v), ink, 15, 'end', 500)}
          </>
        )
      })}
    </>
  )
  const draw = (kids: ReactNode) => (
    <>
      {axes}
      <svg
        x={left - 7}
        y={top - 7}
        width={w + 14}
        height={h + 14}
        viewBox={[left - 7, top - 7, w + 14, h + 14].join(' ')}
        overflow="hidden"
      >
        {kids}
      </svg>
    </>
  )
  return { X, Y, pt, curve, ray, dot, bar, path, area, draw }
}
export function columns(
  values: number[],
  labels: (string | number)[],
  active = -1,
  ceiling = Math.max(...values, 1),
  digits = 2,
) {
  const w = 456 / values.length
  return (
    <>
      {line(27, 187, 493, 187, axis, 1.5)}
      {times(values.length, (i) => {
        const v = values[i],
          x = 32 + w * (i + 0.5),
          h = (142 * v) / ceiling
        const rounded = round(v, digits)
        // A rare possible outcome must read differently from an impossible one.
        const value =
          v > 1e-12 && rounded === '0' && digits > 0
            ? '<.' + '0'.repeat(digits - 1) + '1'
            : v < 1 - 1e-12 && rounded === '1'
              ? '≈1'
              : rounded
        return (
          <>
            {box(x - w * 0.34, 187 - h, 0.68 * w, h, i === active ? peach : jade, Math.min(6, w * 0.12))}
            {text(
              x,
              171 - h,
              value,
              i === active ? orange : ink,
              Math.min(19, w / Math.max(2.6, value.length * 0.66)),
            )}
            {text(x, 212, labels[i], ink, Math.min(17, w / 2.6))}
          </>
        )
      })}
    </>
  )
}
export function chain(items: (string | number)[], captions: string[], active = -1) {
  const w = 472 / items.length
  return times(items.length, (i) => {
    const x = 24 + w * (i + 0.5)
    return (
      <>
        {i > 0 && arrow(x - w * 0.61, 102, x - w * 0.4, 102, axis, 2)}
        {box(x - w * 0.36, 68, w * 0.72, 68, i === active ? '#ffdfbc' : mist, 12)}
        {text(
          x,
          103,
          items[i],
          i === active ? orange : teal,
          Math.min(29, (1.08 * w) / Math.max(String(items[i]).length, 1)),
        )}
        {text(x, 163, captions[i], ink, Math.min(18, (1.6 * w) / Math.max(captions[i].length, 1)))}
      </>
    )
  })
}
