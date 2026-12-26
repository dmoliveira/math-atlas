import type { Experiment, XY } from './plot.tsx'
import { plot, range, fmt, teal, orange, blue, ink, mist, axis } from './plot.tsx'

export const gates = ['P AND Q', 'P OR Q', 'P XOR Q', 'P ⇒ Q', 'NOT P OR Q', 'NOT (P AND Q)']
export function logicValue(p: number, q: number, gate: number) {
  return [p * q, Math.max(p, q), Math.abs(p - q), p <= q ? 1 : 0, Math.max(1 - p, q), 1 - p * q][gate]
}
const logic: Experiment = {
  knobs: [
    ['P', 0, 1, 1, 1, ['False', 'True']],
    ['Q', 0, 1, 1, 0, ['False', 'True']],
    ['Operation', 0, 5, 1, 3, gates],
  ],
  draw: ([p, q, gate]) => {
    const out = logicValue(p, q, gate)
    return {
      drawing: (
        <g fontSize="20" textAnchor="middle">
          {[p, q].map((v, i) => (
            <g key={i}>
              <path
                d={`M80 ${100 + i * 160} H125 V${160 + i * 40} H168`}
                fill="none"
                stroke={v ? teal : axis}
                strokeWidth="3"
              />
              <circle cx="60" cy={100 + i * 160} r="29" fill={v ? teal : '#e2e8df'} />
              <text x="60" y={107 + i * 160} fill={v ? 'white' : ink}>
                {v}
              </text>
              <text x="60" y={54 + i * 160}>
                {i ? 'Q' : 'P'}
              </text>
            </g>
          ))}
          <rect
            x="168"
            y="130"
            width="149"
            height="100"
            rx="12"
            fill={mist}
            stroke={teal}
            strokeWidth="2"
          />
          <text x="242" y="186" fontSize="16">
            {gates[gate]}
          </text>
          <path d="M317 180H384" stroke={out ? teal : axis} strokeWidth="3" />
          <circle cx="375" cy="180" r="24" fill={out ? teal : '#e2e8df'} />
          <text x="375" y="187" fill={out ? 'white' : ink}>
            {out}
          </text>
          <text x="500" y="74" fontSize="17">
            P　 Q　 Out
          </text>
          {range(4).map((i) => (
            <g key={i}>
              <rect
                x="419"
                y={90 + 48 * i}
                width="160"
                height="45"
                rx="4"
                fill={p * 2 + q === i ? '#f9d6be' : '#edf3eb'}
              />
              <text x="500" y={119 + i * 48}>
                {Math.floor(i / 2)}　 {i % 2}　 {logicValue(Math.floor(i / 2), i % 2, gate)}
              </text>
            </g>
          ))}
        </g>
      ),
      readings: [
        ['Inputs', p + ', ' + q],
        ['Output', out ? 'True · 1' : 'False · 0'],
        ['True rows', range(4).filter((i) => logicValue(i >> 1, i % 2, gate)).length + ' / 4'],
      ],
    }
  },
}
export function bestRoute(top: number, bottom: number, middle: number, direct: number) {
  return [
    { nodes: 'AD', cost: direct },
    { nodes: 'ABD', cost: 2 + top },
    { nodes: 'ACD', cost: 5 + bottom },
    { nodes: 'ABCD', cost: 2 + middle + bottom },
    { nodes: 'ACBD', cost: 5 + middle + top },
  ].sort((a, b) => a.cost - b.cost)[0]
}
const graphs: Experiment = {
  knobs: [
    ['B–D cost', 1, 10, 1, 6],
    ['C–D cost', 1, 10, 1, 2],
    ['B–C cost', 1, 10, 1, 1],
    ['A–D cost', 1, 15, 1, 9],
  ],
  draw: ([u, l, m, d]) => {
    const best = bestRoute(u, l, m, d)
    const pos: Record<string, XY> = { A: [67, 180], B: [300, 52], C: [300, 310], D: [533, 180] }
    const edges: [string, number][] = [
      ['AB', 2],
      ['AC', 5],
      ['BD', u],
      ['CD', l],
      ['BC', m],
      ['AD', d],
    ]
    return {
      drawing: (
        <g textAnchor="middle" fontWeight="bold">
          {edges.map(([pair, cost]) => {
            const [a, b] = pair,
              [x, y] = pos[a],
              [t, z] = pos[b]
            const ok = best.nodes.includes(pair) || best.nodes.includes(b + a)
            return (
              <g key={pair}>
                <path
                  d={`M${x} ${y} L${t} ${z}`}
                  fill="none"
                  stroke={ok ? teal : '#adbbb4'}
                  strokeWidth={ok ? 5 : 2}
                  strokeDasharray={ok ? undefined : '7 6'}
                />
                <g
                  transform={`translate(${(x + t) / 2 + (pair === 'AD' ? 87 : 0)},${(y + z) / 2 - (pair === 'BC' ? 54 : 0)})`}
                >
                  <circle r="17" stroke={ok ? teal : axis} fill="white" />
                  <text y="6">{cost}</text>
                </g>
              </g>
            )
          })}
          {Object.entries(pos).map(([id, [x, y]]) => (
            <g key={id}>
              <circle cx={x} cy={y} r="26" fill={best.nodes.includes(id) ? teal : mist} />
              <text x={x} y={y + 7} fontSize="20" fill={best.nodes.includes(id) ? 'white' : ink}>
                {id}
              </text>
            </g>
          ))}
        </g>
      ),
      readings: [
        ['Cheapest route', best.nodes.split('').join(' → ')],
        ['Cost', best.cost],
        ['Fewest hops', 'A → D · cost ' + d],
      ],
    }
  },
}
const algorithms: Experiment = {
  knobs: [
    ['Input size n', 2, 128, 1, 64],
    ['Log term multiplier', 1, 16, 1, 8],
  ],
  draw: ([n, m]) => {
    const max = Math.min(128, Math.max(16, Math.ceil(n / 16) * 16)),
      top = Math.ceil(Math.max(max * max, m * max * Math.log2(max)) / 400) * 400
    const p = plot(0, max, 0, top * 1.05, max / 8, top / 4, [68, 24, 500, 295])
    const log = (x: number) => m * x * Math.log2(Math.max(1, x))
    return {
      drawing: p.frame(
        <>
          {p.curve((x) => x * x, orange)}
          {p.curve(log, teal, 1, max)}
          {p.line(n, 0, n, top, blue, true, 1.5)}
          {p.mark(n, log(n), teal, 6)}
          {p.mark(n, n * n, orange, 5)}
        </>,
      ),
      readings: [
        ['n² · orange', n * n],
        [m + 'n log₂ n · green', fmt(log(n), 1)],
        [
          'Smaller count',
          Math.abs(log(n) - n * n) < 1e-8 ? 'Equal' : log(n) < n * n ? 'Log-linear' : 'Quadratic',
        ],
      ],
    }
  },
}
export function newtonSteps(x: number, c: number, n: number) {
  const steps = [x]
  for (let k = 0; k < n; k++) {
    x = (x + c / x) / 2
    steps.push(x)
  }
  return steps
}
const numerical: Experiment = {
  knobs: [
    ['Initial guess', 0.25, 4, 0.05, 3.4],
    ['Target c', 1, 6, 0.25, 2],
    ['Steps', 1, 6, 1, 2],
  ],
  draw: ([x, c, n]) => {
    const xs = newtonSteps(x, c, n),
      end = xs[n],
      max = Math.max(4, ...xs) * 1.08
    const p = plot(
      0,
      max,
      -c - 1,
      Math.max(9, max * max - c),
      Math.ceil(max / 7),
      Math.ceil((max * max) / 6),
    )
    return {
      drawing: p.frame(
        <>
          {p.curve((t) => t * t - c)}
          {xs.slice(1).map((v, i) => {
            const prev = xs[i],
              height = prev * prev - c
            return (
              <g key={i}>
                {p.line(prev, 0, prev, height, axis, true, 1.6)}
                {p.line(prev, height, v, 0, orange, false, 2.3)}
                {p.mark(prev, height, orange, 4)}
              </g>
            )
          })}
          {p.mark(end, 0, blue, 6)}
        </>,
      ),
      readings: [
        ['Root of x² − ' + c, fmt(Math.sqrt(c), 6)],
        ['Current x', fmt(end, 6)],
        ['|Residual|', fmt(Math.abs(end * end - c), 6)],
      ],
    }
  },
}
const data: Experiment = {
  knobs: [
    ['Slope', -1, 3, 0.05, 1.25],
    ['Intercept', -2, 5, 0.1, 1.3],
    ['Last observation', 0, 11, 0.25, 8],
  ],
  draw: ([m, b, last]) => {
    const samples = [1, 3, 3, 6, 5, 7, last]
    const f = (x: number) => m * x + b
    const p = plot(-0.5, 6.5, -2, 12, 1, 2)
    const sse = samples.reduce((sum, y, x) => sum + (y - f(x)) ** 2, 0)
    const best = samples.reduce((sum, y, x) => sum + (x - 3) * y, 0) / 28
    const intercept = samples.reduce((a, b) => a + b) / 7 - 3 * best
    return {
      drawing: p.frame(
        <>
          {p.curve(f)}
          {samples.map((y, x) => (
            <g key={x}>
              {p.line(x, f(x), x, y, orange, true, 2.5)}
              {p.mark(x, y, blue, 6)}
            </g>
          ))}
        </>,
      ),
      readings: [
        ['Sum of squares', fmt(sse)],
        ['Mean squared error', fmt(sse / 7)],
        ['Best m, b', fmt(best) + ', ' + fmt(intercept)],
      ],
    }
  },
}
export const computing = { logic, graphs, algorithms, numerical, data }
