import type { Experiment, Knob, XY } from './plot.tsx'
import { ink, orange, fmt, range } from './plot.tsx'

export function height(type: number, x: number, y: number) {
  switch (type) {
    case 0:
      return (x * x - y * y) / 2
    case 1:
      return (x * x + y * y) / 2
    case 2:
      return (
        2.55 * Math.exp(-1.65 * ((x - 0.8) ** 2 + (y + 0.55) ** 2)) +
        1.65 * Math.exp(-2 * ((x + 1) ** 2 + (y - 0.3) ** 2))
      )
    case 3:
      return Math.cos(2.4 * Math.hypot(x, y))
    default:
      return (x * x + 3 * y * y) / 2
  }
}
export function gradient(type: number, x: number, y: number): XY {
  if (type === 0) return [x, -y]
  if (type === 1) return [x, y]
  if (type === 4) return [x, 3 * y]
  const h = 0.00001,
    z = (a: number, b: number) => height(type, a, b)
  return [(z(x + h, y) - z(x - h, y)) / (2 * h), (z(x, y + h) - z(x, y - h)) / (2 * h)]
}
export function descent(eta: number, n: number) {
  let x = 1.5,
    y = 1
  const steps: XY[] = [[x, y]]
  for (let i = 0; i < n; i++) {
    x *= 1 - eta
    y *= 1 - 3 * eta
    steps.push([x, y])
  }
  return steps
}
const radians = Math.PI / 180
// Orthographic camera. v increases towards the viewer. Sort cells back to front.
function surface(type: number, yaw: number, pitch: number, points: XY[]) {
  const cs = Math.cos(yaw * radians),
    sn = Math.sin(yaw * radians)
  const tilt = Math.sin(pitch * radians),
    up = Math.cos(pitch * radians)
  const [centre, scale] = [
    [0, 43],
    [1.65, 38],
    [1, 64],
    [0, 53],
    [3, 18],
  ][type]
  const size = 76
  function project(x: number, y: number, z: number) {
    const u = x * cs - y * sn,
      v = x * sn + y * cs
    return { x: 300 + u * size, y: 182 + v * size * 0.73 * tilt - (z - centre) * scale * up, depth: v }
  }
  const n = 24
  const vertices = range(n + 1).map((i) =>
    range(n + 1).map((j) => {
      const x = (4 * i) / n - 2,
        y = (4 * j) / n - 2,
        z = height(type, x, y)
      return { ...project(x, y, z), z }
    }),
  )
  const cells = range(n * n)
    .map((k) => {
      const i = Math.floor(k / n),
        j = k % n
      const corners = [vertices[i][j], vertices[i + 1][j], vertices[i + 1][j + 1], vertices[i][j + 1]]
      const light = Math.min(
        92,
        Math.max(38, 74 + 5 * (corners[0].z - centre) + 27 * (corners[3].z - corners[0].z)),
      )
      return {
        k,
        depth: corners[0].depth,
        light,
        pts: corners.map((p) => fmt(p.x, 1) + ',' + fmt(p.y, 1)).join(' '),
      }
    })
    .sort((a, b) => a.depth - b.depth)
  const floor = [-2, 0, 0, -1, 0][type]
  const track = points
    .filter(([x, y]) => Math.abs(x) <= 2 && Math.abs(y) <= 2)
    .map(([x, y]) => project(x, y, height(type, x, y)))
  const last = track.at(-1)!
  return (
    <g>
      <g stroke="#9bb4a6" strokeWidth=".85">
        {range(9).map((i) => (
          <g key={i}>
            {[0, 1].map((j) => {
              const a = project(j ? i / 2 - 2 : -2, j ? -2 : i / 2 - 2, floor),
                b = project(j ? i / 2 - 2 : 2, j ? 2 : i / 2 - 2, floor)
              return <line key={j} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
            })}
          </g>
        ))}
      </g>
      {cells.map((c) => (
        <polygon
          key={c.k}
          points={c.pts}
          stroke="#22604f"
          strokeWidth=".8"
          fill={`hsl(${149 + Math.round(c.light / 6)},40%,${Math.round(c.light)}%)`}
        />
      ))}
      {['x', 'y'].map((name, i) => {
        const q = project(i ? 0 : 2.35, i ? 2.35 : 0, floor)
        return (
          <text key={name} x={q.x} y={Math.min(349, q.y)} fontSize="18" fill={ink} fontStyle="italic">
            {name}
          </text>
        )
      })}
      <polyline
        points={track.map((p) => p.x + ',' + p.y).join(' ')}
        fill="none"
        stroke={orange}
        strokeWidth="3"
      />
      {track.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill={orange} stroke="white" strokeWidth="1.5" />
      ))}
      <circle cx={last.x} cy={last.y} r="7" fill={orange} stroke="white" strokeWidth="2" />
      {track.length !== points.length && (
        <text x="20" y="28" fill={orange}>
          Path left the grid
        </text>
      )}
    </g>
  )
}
const camera: Knob[] = [
  ['Rotation (°)', -180, 180, 1, -32],
  ['Tilt (°)', 10, 80, 1, 34],
]
const fields: Experiment = {
  spatial: true,
  knobs: [
    ['Surface', 0, 3, 1, 0, ['Saddle', 'Bowl', 'Terrain', 'Ripples']],
    ['x position', -2, 2, 0.05, 0.65],
    ['y position', -2, 2, 0.05, -0.5],
    ...camera,
  ],
  draw: ([type, x, y, yaw, tilt]) => {
    const [dx, dy] = gradient(type, x, y)
    return {
      drawing: surface(type, yaw, tilt, [[x, y]]),
      readings: [
        ['Height', fmt(height(type, x, y))],
        ['Gradient', `(${fmt(dx)}, ${fmt(dy)})`],
        ['Steepest rate', fmt(Math.hypot(dx, dy))],
      ],
    }
  },
}
const optimization: Experiment = {
  spatial: true,
  knobs: [['Step size η', 0.05, 0.8, 0.01, 0.55], ['Iterations', 0, 12, 1, 5], ...camera],
  draw: ([eta, n, yaw, tilt]) => {
    const steps = descent(eta, n),
      [x, y] = steps.at(-1)!
    return {
      drawing: surface(4, yaw, tilt, steps),
      readings: [
        ['Current x, y', fmt(x) + ', ' + fmt(y)],
        ['Loss', fmt(height(4, x, y), 5)],
        ['y factor', fmt(1 - 3 * eta)],
      ],
    }
  },
}
export const surfaces = { fields, optimization }
