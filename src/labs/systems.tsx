import { plot, fmt, teal, orange, blue, range, axis } from './plot.tsx'
import type { Experiment, XY } from './plot.tsx'
const pi = Math.PI
const complex: Experiment = {
  knobs: [
    ['Angle A (°)', -180, 180, 1, 30],
    ['Angle B (°)', -180, 180, 1, 60],
    ['Radius A', 0.25, 2, 0.25, 1.5],
    ['Radius B', 0.25, 2, 0.25, 1],
  ],
  draw: ([a, b, r, s]) => {
    const limit = Math.max(2.25, r * s + 0.25)
    const p = plot(-limit, limit, -limit, limit, 1, 1, [140, 18, 324, 324])
    function vector(angle: number, len: number, color: string) {
      const x = len * Math.cos((angle * pi) / 180),
        y = len * Math.sin((angle * pi) / 180)
      return (
        <g>
          {p.line(0, 0, x, y, color, false, 3.5)}
          {p.mark(x, y, color, 6)}
        </g>
      )
    }
    return {
      drawing: (
        <>
          {p.axes}
          <circle cx="302" cy="180" r={162 / limit} stroke={axis} fill="none" strokeDasharray="5 4" />
          {vector(a, r, teal)}
          {vector(b, s, blue)}
          {vector(a + b, r * s, orange)}
          <text x="34" y="64" fill={teal}>
            A
          </text>
          <text x="34" y="94" fill={blue}>
            B
          </text>
          <text x="34" y="124" fill={orange}>
            A × B
          </text>
        </>
      ),
      readings: [
        ['Product radius', fmt(r * s)],
        ['Total turn', a + b + '°'],
        ['Real', fmt(r * s * Math.cos(((a + b) * pi) / 180))],
        ['Imaginary', fmt(r * s * Math.sin(((a + b) * pi) / 180))],
      ],
    }
  },
}
// Unit displacement and zero velocity at t = 0. The branches avoid a complex square root.
export function spring(t: number, z: number, w: number) {
  const a = w * t
  if (z === 1) return Math.exp(-a) * (1 + a)
  const d = Math.sqrt(Math.abs(1 - z * z))
  if (z < 1) return Math.exp(-z * a) * (Math.cos(d * a) + (z / d) * Math.sin(d * a))
  return ((1 + z / d) * Math.exp((-z + d) * a) + (1 - z / d) * Math.exp((-z - d) * a)) / 2
}
const dynamics: Experiment = {
  knobs: [
    ['Damping ratio ζ', 0, 2, 0.05, 0.2],
    ['Frequency ω₀ (rad/s)', 1, 6, 0.25, 3],
    ['Time (s)', 0, 8, 0.05, 1.5],
  ],
  draw: ([z, w, t]) => {
    const p = plot(0, 8, -1.2, 1.2, 1, 0.5),
      f = (u: number) => spring(u, z, w)
    return {
      drawing: p.frame(
        <>
          {p.curve((x) => spring(x, 1, w), axis, 0, 8, 2, true)}
          {p.curve(f)}
          {p.line(t, 0, t, f(t), orange, true)}
          {p.mark(t, f(t), orange, 6)}
        </>,
      ),
      readings: [
        ['Regime', z === 0 ? 'Undamped' : z < 1 ? 'Underdamped' : z === 1 ? 'Critical' : 'Overdamped'],
        ['Displacement', fmt(f(t), 4)],
        ['Dashed', 'Critical reference'],
      ],
    }
  },
}
export function alias(f: number, rate: number) {
  return Math.abs(f - rate * Math.round(f / rate))
}
const signals: Experiment = {
  knobs: [
    ['Signal (Hz)', 1, 15, 0.5, 7],
    ['Sample rate (Hz)', 2, 40, 1, 10],
    ['Show alias', 0, 1, 1, 1, ['Off', 'On']],
  ],
  draw: ([f, s, show]) => {
    const p = plot(0, 1, -1.3, 1.3, 0.2, 0.5),
      low = alias(f, s),
      wave = (x: number) => Math.cos(x * 2 * pi * f)
    return {
      drawing: p.frame(
        <>
          {p.curve(wave, teal, 0, 1, 2.5)}
          {show === 1 && low !== f && p.curve((x) => Math.cos(x * 2 * pi * low), blue, 0, 1, 3, true)}
          {range(s + 1).map((i) => (
            <g key={i}>
              {p.line(i / s, 0, i / s, wave(i / s), axis, false, 1)}
              {p.mark(i / s, wave(i / s), orange, 5.5)}
            </g>
          ))}
        </>,
      ),
      readings: [
        ['Source', f + ' Hz'],
        ['Nyquist', s / 2 + ' Hz'],
        ['Apparent frequency', low + ' Hz'],
        ['Sampling', f === s / 2 ? 'At limit' : f > s / 2 ? 'Aliased' : 'Above 2f'],
      ],
    }
  },
}
const control: Experiment = {
  knobs: [
    ['Gain K', 0.5, 6, 0.25, 2],
    ['Time step h', 0.05, 0.6, 0.05, 0.3],
    ['Sampled response', 0, 1, 1, 1, ['Off', 'On']],
  ],
  draw: ([k, h, show]) => {
    const eq = k / (1 + k),
      factor = 1 - h * (1 + k),
      p = plot(0, 3, -0.4, 1.8, 0.5, 0.5)
    const ps: XY[] = range(Math.floor(3 / h + 1e-8) + 1).map((i) => [i * h, eq * (1 - factor ** i)])
    return {
      drawing: p.frame(
        <>
          {p.line(0, 1, 3, 1, axis, true, 1.8)}
          {p.curve((t) => eq * (1 - Math.exp(-(1 + k) * t)))}
          {show === 1 && (
            <>
              {p.path(ps, orange, 2, true)}
              {ps.map(([x, y], i) => (
                <g key={i}>{p.mark(x, y, orange, 4.5)}</g>
              ))}
            </>
          )}
        </>,
      ),
      readings: [
        ['Final value', fmt(eq)],
        ['Error', fmt(1 - eq)],
        ['Step factor', fmt(factor)],
        [
          'Euler · orange',
          Math.abs(factor) < 1 - 1e-9
            ? 'Converges'
            : Math.abs(factor) > 1 + 1e-9
              ? 'Diverges'
              : 'Oscillates',
        ],
      ],
    }
  },
}
export function chain(a: number, b: number, p: number, n: number) {
  const list = [p]
  for (let i = 0; i < n; i++) {
    p = p * (1 - a) + (1 - p) * b
    list.push(p)
  }
  return list
}
const stochastic: Experiment = {
  knobs: [
    ['A to B', 0, 1, 0.05, 0.3],
    ['B to A', 0, 1, 0.05, 0.2],
    ['Start in A', 0, 1, 0.05, 1],
    ['Steps', 2, 30, 1, 12],
  ],
  draw: ([a, b, initial, n]) => {
    const p = plot(-0.3, n + 0.3, -0.05, 1.05, Math.ceil(n / 8), 0.2),
      ps = chain(a, b, initial, n)
    return {
      drawing: p.frame(
        <>
          {p.path(ps.map((v, i) => [i, v]))}
          {p.path(
            ps.map((v, i) => [i, 1 - v]),
            blue,
            2,
          )}
          {a + b > 0 && p.line(0, b / (a + b), n, b / (a + b), orange, true, 2)}
          {ps.map((v, i) => (
            <g key={i}>
              {p.mark(i, v, teal, 4)}
              {p.mark(i, 1 - v, blue, 4)}
            </g>
          ))}
        </>,
      ),
      readings: [
        ['P(A) · green', fmt(ps[n], 4)],
        ['P(B) · blue', fmt(1 - ps[n], 4)],
        ['Stationary A', a + b > 0 ? fmt(b / (a + b), 4) : 'Any mixture'],
      ],
    }
  },
}
export const systems = { complex, dynamics, signals, control, stochastic }
