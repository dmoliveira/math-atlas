import {
  camera,
  blue,
  gold,
  green,
  ink,
  ivory,
  leaf,
  lilac,
  orange,
  pale,
  radians,
  rectangle,
  seq,
  fmt,
  type View,
  type XY,
  type XYZ,
} from './camera.tsx'

export function fractions(n: number, view: View) {
  const p = camera(view, [3.35, 1.95, 0, 1.15])
  const bars = [
    { count: 3, y: 0.25, color: leaf },
    { count: 3 * n, y: -1.65, color: lilac },
  ]
  const pieces = bars.flatMap(({ count, y, color }) =>
    seq(count, (i) => ({
      x: -3 + (6 * i) / count,
      y,
      w: 6 / count,
      color: i < (count * 2) / 3 ? color : '#e1e8df',
    })),
  )
  return {
    drawing: (
      <>
        {p.grid(6, 4)}
        {p.sorted(
          pieces,
          ({ x, y, w }) => [x + w / 2, y + 0.7],
          ({ x, y, w, color }) => p.solid(rectangle(x, y, w, 1.4), 0, 0.73, color),
        )}
        {p.line(
          [
            [1, -1.85, 0.74],
            [1, 1.85, 0.74],
          ],
          orange,
          3,
          true,
        )}
        {p.marker([1, 0, 0.74])}
      </>
    ),
    metric: (2 * n) / (3 * n),
    caption:
      'The upper faces have equal area. The orange line marks the same fraction of both bars, even when the number of divisions changes.',
  }
}

export function measurement(offset: number, view: View) {
  const p = camera(view, [3.25, 2, 0, 2.3])
  const shape: XY[] = [
    [-3, -1.5],
    [3, -1.5],
    [offset, 1.5],
  ]
  return {
    drawing: (
      <>
        {p.grid(6, 4, 0, 3, 2)}
        {p.solid(shape, 0, 2, leaf)}
        {p.line(
          [
            [-3, -1.5, 2],
            [3, -1.5, 2],
          ],
          blue,
          4,
        )}
        {p.line(
          [
            [offset, -1.5, 2],
            [offset, 1.5, 2],
          ],
          orange,
          3,
          true,
        )}
        {p.marker([offset, 1.5, 2], orange, 7)}
        {p.marker([offset, -1.5, 2], ivory, 4, orange)}
      </>
    ),
    metric: ((6 * 3) / 2) * 2,
    caption:
      'The blue base is 6 units across. The dashed altitude is 3. Extend the triangle by 2 units and its volume is 9 × 2 = 18 cubic units.',
  }
}

export function helix(deg: number, view: View) {
  const p = camera(view, [1.17, 1.17, 0, 1.12])
  const point = (t: number): XYZ => [Math.cos(t * radians), Math.sin(t * radians), t / 360]
  const curve = seq(91, (i) => point(4 * i))
  const end = point(deg)
  const flat: XYZ = [end[0], end[1], 0]
  return {
    drawing: (
      <>
        {p.grid(8, 8, 0, 1.1, 1.1)}
        {p.face(
          curve.map(([x, y]) => [x, y, 0]),
          pale,
          green,
          2,
          0.75,
        )}
        {p.arrow([0, -1.09, 0], [0, 1.09, 0], ink, 1.6)}
        {p.arrow([-1.09, 0, 0], [1.09, 0, 0], ink, 1.6)}
        {p.line(curve, '#8aaea4', 2, true)}
        {p.line(
          [
            [0, 0, 0],
            [0, 0, 1.07],
          ],
          ink,
          1.7,
          true,
        )}
        {p.line([[0, 0, 0], [flat[0], 0, 0], flat], blue, 2.3, true)}
        {p.line([[0, 0, 0], flat], green, 3)}
        {p.line([flat, end], orange, 2.7, true)}
        {p.line(
          seq(85, (i) => point((deg * i) / 84)),
          blue,
          4,
        )}
        {p.line([[0, 0, end[2]], end], orange, 2.5)}
        {p.marker(flat, green, 6)}
        {p.marker(end, orange, 8)}
      </>
    ),
    metric: end[2],
    caption:
      'The orange tip climbs one unit per revolution. Its shadow on the green disk has coordinates (' +
      fmt(end[0]) +
      ', ' +
      fmt(end[1]) +
      '). Height in turns is ' +
      fmt(end[2]) +
      '.',
  }
}

export function stairs(n: number, view: View) {
  const p = camera(view, [2.35, 1.15, 0, 3.65])
  const w = 2 / n
  // Horizontal units are enlarged in the drawing. The volume uses the original width.
  const segments = seq(n, (i) => ({ x: 2 * (w * i - 1), z: (w * i) ** 2, i }))
  const exact = (y: number) => seq<XYZ>(81, (i) => [(4 * i) / 80 - 2, y, 3.6 * (i / 80) ** 2])
  const volume = segments.reduce((s, cell) => s + cell.z * w, 0)
  return {
    drawing: (
      <>
        {p.grid(8, 4, 0, 2.25, 1)}
        {p.line(exact(0.85), green, 2.3, true)}
        {p.sorted(
          segments,
          ({ x }) => [x + w, 0],
          ({ x, z, i }) => p.solid(rectangle(x, -0.85, 2 * w, 1.7), 0, 0.9 * z, i % 2 ? lilac : leaf, 1),
        )}
        {p.line(exact(-0.85), green, 3.2)}
        {segments.map(({ x, z, i }) => (
          <g key={i}>{p.marker([x, -0.85, 0.9 * z], orange, n > 20 ? 3.5 : 5)}</g>
        ))}
      </>
    ),
    metric: volume,
    caption:
      'The staircase uses the left edge of each slice. The first height is zero. With unit depth, the volume is ' +
      fmt(volume, 4) +
      ' and the gap to 8/3 is ' +
      fmt(8 / 3 - volume, 4) +
      '.',
  }
}

export function orientation(h: number, view: View) {
  const p = camera(view, [2.4, 2.15, 0, 1.5])
  const plan: XY[] = [
    [-2, 0],
    [1, 0],
    [2, h],
    [-1, h],
  ]
  return {
    drawing: (
      <>
        {p.grid(8, 8)}
        {h === 0
          ? p.face(
              [
                [-2, 0, 0],
                [2, 0, 0],
                [2, 0, 1],
                [-2, 0, 1],
              ],
              pale,
            )
          : p.solid(plan, 0, 1, h < 0 ? gold : leaf)}
        {p.arrow([-2, 0, 1], [1, 0, 1], blue, 4.5)}
        {p.arrow([-2, 0, 1], [-1, h, 1], orange, 4)}
        {p.line(
          [
            [-1, 0, 1],
            [-1, h, 1],
          ],
          ink,
          1.6,
          true,
        )}
        {p.marker([-2, 0, 1], ink)}
      </>
    ),
    metric: 3 * h,
    caption:
      h === 0
        ? 'The base collapses to a line. All that remains is a vertical sheet with zero volume.'
        : 'The blue and orange arrows span the top. With unit depth, the ordinary volume is ' +
          fmt(3 * Math.abs(h)) +
          '. Its signed value is ' +
          fmt(3 * h) +
          '.',
  }
}

export function dice(n: number, view: View) {
  const p = camera(view, [3.85, 3.85, 0, 1.4])
  const cells = seq(36, (i) => ({
    x: (i % 6) - 2.5,
    y: Math.floor(i / 6) - 2.5,
    hit: (i % 6) + Math.floor(i / 6) + 2 === n,
  }))
  const hits = cells.filter((q) => q.hit).length
  // Keep labels on the near edges. At low elevations the two axes overlap.
  const nearY = Math.cos(view[0] * radians) >= 0 ? -3.54 : 3.54
  const nearX = Math.sin(view[0] * radians) >= 0 ? -3.55 : 3.55
  return {
    drawing: (
      <>
        {p.grid(6, 6, 0, 3, 3)}
        {p.sorted(
          cells,
          (q) => [q.x, q.y],
          (q) =>
            p.solid(
              rectangle(q.x - 0.46, q.y - 0.46, 0.92, 0.92),
              0,
              q.hit ? 1.18 : 0.22,
              q.hit ? gold : pale,
              1.1,
            ),
        )}
        {view[1] >= 28 &&
          seq(6, (i) => (
            <g key={i}>
              {p.label([i - 2.5, nearY, 0], String(i + 1), green)}
              {p.label([nearX, i - 2.5, 0], String(i + 1), blue)}
            </g>
          ))}
      </>
    ),
    metric: hits / 36,
    caption:
      'The raised orange tiles show every ordered pair with sum ' +
      n +
      '. There ' +
      (hits === 1 ? 'is 1 winning pair' : 'are ' + hits + ' winning pairs') +
      ' among 36 equally likely outcomes. Choose the top view to read both dice.',
  }
}
