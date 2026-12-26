import type { ReactNode } from 'react'

export type XY = [number, number]
export type XYZ = [number, number, number]
export type View = [azimuth: number, elevation: number]
export type Bounds = [halfWidth: number, halfDepth: number, bottom: number, top: number]
export const ink = '#16483e',
  green = '#178366',
  leaf = '#73c8a5',
  pale = '#c6e5d7',
  ivory = '#fffef5',
  gold = '#ffb467',
  orange = '#ce4a1c',
  blue = '#3f58af',
  lilac = '#9eb3f1',
  mist = '#e7f2e9'
export const radians = Math.PI / 180
export const seq = <T,>(n: number, fn: (i: number) => T) => Array.from({ length: n }, (_, i) => fn(i))
export const fmt = (v: number, places = 3) => String(Number(v.toFixed(places))).replace(/^-/, '−')
export function rectangle(x: number, y: number, w: number, h: number): XY[] {
  return [
    [x, y],
    [x + w, y],
    [x + w, y + h],
    [x, y + h],
  ]
}
export const elevated = ([x, y]: XY, z = 0): XYZ => [x, y, z]
export function ring(x: number, y: number, z: number, r: number, n = 72): XYZ[] {
  return seq(n + 1, (i) => [
    x + r * Math.cos((2 * Math.PI * i) / n),
    y + r * Math.sin((2 * Math.PI * i) / n),
    z,
  ])
}
export function mix(from: string, to: string, t: number) {
  const u = Math.max(0, Math.min(t, 1))
  const a = parseInt(from.slice(1), 16),
    b = parseInt(to.slice(1), 16)
  return (
    '#' +
    [16, 8, 0]
      .map((shift) =>
        Math.round(((a >> shift) & 255) * (1 - u) + ((b >> shift) & 255) * u)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}

// Orthographic projection. The horizontal ground coordinates turn together
// about z. More positive depth is further from the viewer. Fit a fixed
// bounding box so changing a model input never rescales its axes.
export function camera([yaw, pitch]: View, [width, depth, lo, hi]: Bounds) {
  const c = Math.cos(yaw * radians),
    s = Math.sin(yaw * radians)
  const a = Math.sin(pitch * radians),
    b = Math.cos(pitch * radians)
  const w = width * Math.abs(c) + depth * Math.abs(s)
  const h = (width * Math.abs(s) + depth * Math.abs(c)) * a + ((hi - lo) / 2) * b
  const scale = Math.min(278 / w, 162 / h, 322 / Math.max(width, depth))
  const far = ([x, y]: XY | XYZ) => x * s + y * c
  const xy = ([x, y, z]: XYZ): XY => [
    320 + (x * c - y * s) * scale,
    200 - ((x * s + y * c) * a + (z - (lo + hi) / 2) * b) * scale,
  ]
  const points = (ps: XYZ[]) =>
    ps
      .map((p) =>
        xy(p)
          .map((x) => x.toFixed(2))
          .join(','),
      )
      .join(' ')
  const face = (ps: XYZ[], fill: string, stroke = ink, weight = 1.3, opacity = 1) => (
    <polygon points={points(ps)} fill={fill} stroke={stroke} strokeWidth={weight} opacity={opacity} />
  )
  const line = (ps: XYZ[], stroke = ink, weight = 2, dashed = false) => (
    <polyline
      points={points(ps)}
      fill="none"
      stroke={stroke}
      strokeWidth={weight}
      strokeDasharray={dashed ? '5 6' : undefined}
    />
  )
  function marker(p: XYZ, fill = orange, r = 6, stroke = ivory) {
    const [cx, cy] = xy(p)
    return <circle {...{ cx, cy, r, fill, stroke }} strokeWidth={1.8} />
  }
  function label(p: XYZ, text: string, fill = ink, dy = 0, size = 17) {
    const [x, y] = xy(p)
    return (
      <text
        x={x}
        y={y + dy}
        fontSize={size}
        fill={fill}
        textAnchor="middle"
        dominantBaseline="central"
        fontWeight={670}
      >
        {text}
      </text>
    )
  }
  function arrow(p: XYZ, q: XYZ, stroke = orange, width = 3.4) {
    const [u, v] = xy(p),
      [x, y] = xy(q)
    const d = Math.hypot(x - u, y - v)
    if (d < 2) return marker(q, stroke, 4)
    const angle = Math.atan2(y - v, x - u) / radians
    return (
      <>
        {line([p, q], stroke, width)}
        <path
          transform={
            'translate(' + x + ' ' + y + ') rotate(' + angle + ') scale(' + Math.min(1, d / 15) + ')'
          }
          d="M2 0L-11 -6L-8 0L-11 6Z"
          fill={stroke}
        />
      </>
    )
  }
  // A convex prism may be specified clockwise or anticlockwise. Only the
  // outward-facing sides can be visible from an elevated camera.
  function solid(plan: XY[], base: number, top: number, fill = leaf, weight = 1.4) {
    const at = (i: number, z: number) => elevated(plan[i % plan.length], z)
    const area = plan.reduce((sum, [x, y], i) => {
      const [u, v] = plan[(i + 1) % plan.length]
      return sum + x * v - y * u
    }, 0)
    return (
      <>
        {top > base &&
          plan.map(([x, y], i) => {
            const [u, v] = plan[(i + 1) % plan.length]
            const dx = u - x,
              dy = v - y
            const facing = Math.sign(area) * (dx * c - dy * s)
            if (facing <= 1e-8) return null
            const shade = 0.27 + (0.14 * (Math.sign(area) * (dx * s + dy * c))) / Math.hypot(dx, dy)
            return (
              <g key={i}>
                {face(
                  [at(i, base), at(i + 1, base), at(i + 1, top), at(i, top)],
                  mix(fill, ink, shade),
                  ink,
                  weight,
                )}
              </g>
            )
          })}
        {face(
          plan.map((v) => elevated(v, top)),
          fill,
          ink,
          weight,
        )}
      </>
    )
  }
  // Draw far ground cells first. Vertical columns have disjoint footprints.
  function sorted<T>(items: T[], center: (item: T) => XY | XYZ, draw: (item: T) => ReactNode) {
    return items
      .map((item, i) => ({ item, i, d: far(center(item)) }))
      .sort((p, q) => q.d - p.d)
      .map(({ item, i }) => <g key={i}>{draw(item)}</g>)
  }
  function grid(nx: number, ny: number, z = lo, dx = width, dy = depth) {
    return (
      <g>
        {face(
          rectangle(-dx, -dy, dx * 2, dy * 2).map((p) => elevated(p, z)),
          '#edf3eb',
          '#a1bfb2',
          1.4,
        )}
        {seq(nx - 1, (i) => {
          const x = dx * ((2 * (i + 1)) / nx - 1)
          return (
            <g key={'x' + i}>
              {line(
                [
                  [x, -dy, z],
                  [x, dy, z],
                ],
                '#bad0c4',
                1,
              )}
            </g>
          )
        })}
        {seq(ny - 1, (i) => {
          const y = dy * ((2 * (i + 1)) / ny - 1)
          return (
            <g key={'y' + i}>
              {line(
                [
                  [-dx, y, z],
                  [dx, y, z],
                ],
                '#bad0c4',
                1,
              )}
            </g>
          )
        })}
      </g>
    )
  }
  return { xy, far, face, line, marker, label, arrow, solid, sorted, grid, scale }
}
export type Camera = ReturnType<typeof camera>
