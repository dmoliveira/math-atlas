import type { Experiment, XY } from './plot.tsx'
import { plot, range, fmt, teal, orange, blue, ink, axis } from './plot.tsx'
const pi = Math.PI
const numbers: Experiment = {
  knobs: [
    ['Numerator', 0, 16, 1, 3],
    ['Denominator', 1, 16, 1, 4],
    ['Scale both by', 1, 3, 1, 2],
  ],
  draw: ([n, d, k]) => {
    const whole = Math.max(1, Math.ceil(n / d))
    const count = whole * d
    const bar = (a: number, b: number, qty: number, y: number, color: string) => (
      <g>
        <text x="42" y={y - 14} fontSize="21" fontWeight="bold" fill={color}>
          {a} / {b}
        </text>
        {range(qty).map((i) => (
          <rect
            key={i}
            x={42 + (i * 516) / qty}
            y={y}
            width={516 / qty}
            height="62"
            fill={i < a ? color : '#f1f4ee'}
            stroke="#fff"
            strokeWidth="2"
          />
        ))}
        {range(whole + 1).map((i) => (
          <g key={i}>
            <path d={`M${42 + (516 * i) / whole} ${y}v71`} stroke={ink} />
            <text textAnchor="middle" x={42 + (i * 516) / whole} y={y + 90} fontSize="15">
              {i}
            </text>
          </g>
        ))}
      </g>
    )
    return {
      drawing: (
        <>
          {bar(n, d, count, 73, teal)}
          {bar(n * k, d * k, count * k, 223, blue)}
        </>
      ),
      readings: [
        ['Original', n + '/' + d],
        ['Equivalent', n * k + '/' + d * k],
        ['Decimal', fmt(n / d, 4)],
      ],
    }
  },
}
const algebra: Experiment = {
  knobs: [
    ['Slope A', -4, 4, 0.5, 1],
    ['Intercept A', -6, 6, 1, 1],
    ['Slope B', -4, 4, 0.5, -1],
    ['Intercept B', -6, 6, 1, 5],
  ],
  draw: ([a, b, c, d]) => {
    const x = a === c ? 0 : (d - b) / (a - c),
      y = a * x + b
    const p = plot(-8, 8, -8, 8, 2, 2)
    return {
      drawing: p.frame(
        <>
          {p.curve((x) => a * x + b)}
          {p.curve((x) => c * x + d, orange)}
          {a !== c && p.mark(x, y, blue, 7)}
        </>,
      ),
      readings: [
        ['A · green', `${a}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}`],
        ['B · orange', `${c}x ${d < 0 ? '−' : '+'} ${Math.abs(d)}`],
        [
          'Intersection',
          a === c ? (b === d ? 'Same line' : 'Parallel') : '(' + fmt(x) + ', ' + fmt(y) + ')',
        ],
      ],
    }
  },
}
const geometry: Experiment = {
  knobs: [['Angle (°)', 0, 360, 1, 42]],
  draw: ([a]) => {
    const r = (a * pi) / 180,
      x = Math.cos(r),
      y = Math.sin(r)
    const p = plot(-1.2, 1.2, -1.2, 1.2, 0.5, 0.5, [64, 30, 300, 300])
    const w = plot(0, 360, -1.2, 1.2, 90, 1, [415, 60, 162, 240])
    return {
      drawing: (
        <>
          {p.axes}
          <circle
            cx={p.X(0)}
            cy={p.Y(0)}
            r="125"
            stroke={teal}
            strokeWidth="2"
            fill="#e1f2e6"
            fillOpacity=".38"
          />
          {p.line(0, 0, x, 0, blue, false, 4)}
          {p.line(x, 0, x, y, orange, false, 4)}
          {p.line(0, 0, x, y, teal)}
          {p.path(
            range(81).map((i) => [0.2 * Math.cos((r * i) / 80), 0.2 * Math.sin((r * i) / 80)]),
            teal,
            2,
          )}
          {p.mark(x, y, teal, 6)}
          {w.axes}
          {w.curve((t) => Math.sin((t * pi) / 180), orange)}
          {w.curve((t) => Math.cos((t * pi) / 180), blue)}
          {w.line(a, -1.12, a, 1.12, axis, true, 1.5)}
          {w.mark(a, y, orange)}
          {w.mark(a, x, blue)}
          <text x="414" y="42" fill={orange}>
            sin θ
          </text>
          <text x="495" y="42" fill={blue}>
            cos θ
          </text>
        </>
      ),
      readings: [
        ['Radians', fmt(r)],
        ['cos θ · x', fmt(x)],
        ['sin θ · y', fmt(y)],
        ['tan θ', Math.abs(x) < 1e-9 ? 'Undefined' : fmt(y / x)],
      ],
    }
  },
}
const functions: Experiment = {
  knobs: [
    ['Scale', -3, 3, 0.25, 1],
    ['Shift right', -4, 4, 0.25, 1],
    ['Shift up', -4, 4, 0.25, -1],
    ['Base curve', 0, 3, 1, 0, ['Square', 'Absolute value', 'Sine', 'Exponential']],
  ],
  draw: ([s, h, k, i]) => {
    const f = [(x: number) => x * x, Math.abs, Math.sin, (x: number) => 2 ** x][i]
    const p = plot(-6, 6, -6, 6, 1, 2)
    const g = (x: number) => s * f(x - h) + k
    return {
      drawing: p.frame(
        <>
          {p.curve(f, axis, -6, 6, 2, true)}
          {p.curve(g)}
          {p.mark(h, g(h))}
        </>,
      ),
      readings: [
        ['Dashed', ['x²', '|x|', 'sin x', '2ˣ'][i]],
        ['Green', `${s} f(x ${h < 0 ? '+' : '−'} ${Math.abs(h)}) ${k < 0 ? '−' : '+'} ${Math.abs(k)}`],
        ['At x = ' + h, fmt(g(h))],
      ],
    }
  },
}
const derivatives: Experiment = {
  knobs: [
    ['Starting x', -2.5, 2.5, 0.05, 1],
    ['Gap h', -2, 2, 0.01, 1.5],
  ],
  draw: ([x, h]) => {
    const p = plot(-4.8, 4.8, -2, 12, 1, 2)
    const a = x * x,
      b = x + h
    return {
      drawing: p.frame(
        <>
          {p.curve((t) => t * t)}
          {p.curve((t) => a + 2 * x * (t - x), blue, -4.8, 4.8, 2.5, true)}
          {h !== 0 && p.curve((t) => a + (2 * x + h) * (t - x), orange)}
          {p.mark(x, a, blue, 6)}
          {h !== 0 && p.mark(b, b * b, orange, 6)}
        </>,
      ),
      readings: [
        ['Curve', 'x²'],
        ['Secant · orange', h === 0 ? 'Undefined' : fmt(2 * x + h)],
        ['Tangent · blue', fmt(2 * x)],
        ['Slope gap', h === 0 ? '—' : fmt(Math.abs(h))],
      ],
    }
  },
}
const integrals: Experiment = {
  knobs: [
    ['Slices', 1, 50, 1, 6],
    ['Sample point', 0, 2, 1, 0, ['Left', 'Midpoint', 'Right']],
    ['Upper bound', 1, 4, 0.1, 3],
  ],
  draw: ([n, s, b]) => {
    const width = b / n
    const p = plot(0, b * 1.05, 0, b * b * 1.08, b / 4, (b * b) / 4)
    const heights = range(n).map((i) => ((i + s / 2) * width) ** 2)
    const area = width * heights.reduce((a, v) => a + v, 0)
    return {
      drawing: p.frame(
        <>
          {heights.map((y, i) => (
            <g key={i}>
              {p.rect(i * width, 0, (i + 1) * width, y, teal, 0.33)}
              {p.mark((i + s / 2) * width, y, teal, n < 16 ? 4 : 2)}
            </g>
          ))}
          {p.curve((x) => x * x, orange, 0, b, 3)}
        </>,
      ),
      readings: [
        ['Estimate', fmt(area, 5)],
        ['Exact · b³/3', fmt(b ** 3 / 3, 5)],
        ['Absolute error', fmt(Math.abs(area - b ** 3 / 3), 5)],
      ],
    }
  },
}
const linear: Experiment = {
  knobs: [
    ['a · top left', -3, 3, 0.25, 2],
    ['b · top right', -3, 3, 0.25, 1],
    ['c · bottom left', -3, 3, 0.25, 0.5],
    ['d · bottom right', -3, 3, 0.25, 2],
  ],
  draw: ([a, b, c, d]) => {
    const p = plot(-6.5, 6.5, -6.5, 6.5, 2, 2, [140, 20, 320, 320])
    const map = (x: number, y: number): XY => [a * x + b * y, c * x + d * y]
    const det = a * d - b * c
    return {
      drawing: p.frame(
        <>
          {range(11).map((i) => (
            <g key={i}>
              {p.line(...map(i - 5, -6), ...map(i - 5, 6), '#99bcae', false, 1)}
              {p.line(...map(-6, i - 5), ...map(6, i - 5), '#99bcae', false, 1)}
            </g>
          ))}
          <polygon
            points={[
              [0, 0],
              [1, 0],
              [1, 1],
              [0, 1],
            ]
              .map(([x, y]) => {
                const [u, v] = map(x, y)
                return p.X(u) + ',' + p.Y(v)
              })
              .join(' ')}
            stroke={teal}
            fill={teal}
            fillOpacity=".23"
          />
          {p.line(0, 0, a, c, blue, false, 4)}
          {p.line(0, 0, b, d, orange, false, 4)}
          {p.mark(a, c, blue, 6)}
          {p.mark(b, d, orange, 6)}
        </>,
      ),
      readings: [
        ['Determinant', fmt(det, 4)],
        ['Area', fmt(Math.abs(det), 4)],
        ['Orientation', det === 0 ? 'Collapsed' : det > 0 ? 'Preserved' : 'Reversed'],
      ],
    }
  },
}
export function binomial(n: number, k: number, p: number) {
  let value = 1
  for (let i = 0; i < k; i++) value *= (n - i) / (i + 1)
  return value * p ** k * (1 - p) ** (n - k)
}
const probability: Experiment = {
  knobs: [
    ['Trials', 1, 30, 1, 10],
    ['Success probability', 0, 1, 0.01, 0.5],
    ['Highlight count', 0, 30, 1, 5],
  ],
  draw: ([n, p, k]) => {
    const bars = range(n + 1).map((i) => binomial(n, i, p))
    const chance = bars[k] ?? 0
    const top = Math.ceil(Math.max(...bars) * 10) / 10
    const g = plot(-0.6, n + 0.6, 0, top * 1.05, n > 18 ? 3 : n > 10 ? 2 : 1, top / 4, [62, 23, 510, 295])
    return {
      drawing: g.frame(
        <>
          {bars.map((v, i) => (
            <g key={i}>{g.rect(i - 0.42, 0, i + 0.42, v, i === k ? orange : teal, 0.85)}</g>
          ))}
          {g.line(n * p, 0, n * p, top, blue, true, 2)}
        </>,
      ),
      readings: [
        ['P(X = ' + k + ')', chance > 0 && chance < 1e-5 ? chance.toExponential(2) : fmt(chance, 5)],
        ['Mean · dashed', fmt(n * p)],
        ['Variance', fmt(n * p * (1 - p))],
      ],
    }
  },
}
export const fundamentals = {
  numbers,
  algebra,
  geometry,
  functions,
  derivatives,
  integrals,
  linear,
  probability,
}
