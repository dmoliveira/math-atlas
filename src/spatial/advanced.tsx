import {
  blue,
  camera,
  fmt,
  gold,
  green,
  ink,
  ivory,
  leaf,
  lilac,
  mix,
  orange,
  pale,
  rectangle,
  seq,
  type Camera,
  type View,
  type XY,
  type XYZ,
} from './camera.tsx'

// A regular surface grid is sorted in the ground plane. Each cell is coloured
// by height and slope, leaving the actual vertices at their computed heights.
function surface(p: Camera, h: (x: number, y: number) => number, lo: number, hi: number, opacity = 1) {
  const n = 22,
    step = 4 / n
  const vertex = (x: number, y: number): XYZ => [x, y, h(x, y)]
  const cells = seq(n * n, (i) => {
    const x = -2 + step * (i % n),
      y = -2 + step * Math.floor(i / n)
    const points = [vertex(x, y), vertex(x + step, y), vertex(x + step, y + step), vertex(x, y + step)]
    const mean = points.reduce((s, v) => s + v[2], 0) / 4
    const illumination = (points[3][2] - points[1][2]) / step
    const t = (mean - lo) / (hi - lo)
    const tone = mean < 0 ? mix('#ffebcd', gold, mean / lo) : mix('#d6edd4', '#48b192', t)
    const fill = mix(tone, illumination > 0 ? ivory : ink, Math.abs(illumination) * 0.105)
    return { points, fill }
  })
  return (
    <g opacity={opacity}>
      {p.sorted(
        cells,
        (q) => q.points[0],
        (q) => p.face(q.points, q.fill, '#285f51', 0.78),
      )}
    </g>
  )
}

export function search(layer: number, view: View) {
  const p = camera(view, [3.25, 2.2, -0.18, 3.3])
  const vertices: XYZ[] = [
    [-2.45, 0, 0],
    [-1.15, 1, 1],
    [-0.75, -1, 1],
    [0.54, 1.45, 2],
    [0.96, 0, 2],
    [1.39, -1.45, 2],
    [2.58, -0.55, 3],
  ]
  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [4, 6],
    [5, 6],
  ]
  const nodes = vertices.map((point, i) => ({ point, id: 'ABCDEFG'[i] }))
  const current = nodes.filter((n) => n.point[2] === layer)
  return {
    drawing: (
      <>
        {p.grid(6, 4)}
        {vertices.map(([x, y, z], i) => (
          <g key={i}>
            {p.line(
              [
                [x, y, -0.18],
                [x, y, z],
              ],
              '#7ca899',
              1.5,
              true,
            )}
            {p.marker([x, y, -0.18], '#adccbc', 3)}
          </g>
        ))}
        {seq(4, (i) => (
          <g key={i}>
            {p.face(
              rectangle(
                [-2.94, -1.6, 0.17, 2.15][i],
                [-0.5, -1.5, -1.93, -1.1][i],
                [1, 1.4, 1.6, 0.88][i],
                [1, 3, 3.86, 1.1][i],
              ).map(([x, y]): XYZ => [x, y, i]),
              i === layer ? gold : pale,
              ink,
              1.3,
              0.6,
            )}
          </g>
        ))}
        {edges.map(([a, b]) => (
          <g key={a + '-' + b}>
            {p.line(
              [vertices[a], vertices[b]],
              vertices[b][2] > layer ? '#709883' : green,
              3.6,
              vertices[b][2] > layer,
            )}
          </g>
        ))}
        {p.sorted(
          nodes,
          (n) => n.point,
          (n) => (
            <>
              {p.marker(
                n.point,
                n.point[2] === layer ? orange : n.point[2] < layer ? green : '#627e76',
                17,
              )}
              {p.label(n.point, n.id, ivory, 0, 18)}
            </>
          ),
        )}
      </>
    ),
    metric: current.length,
    caption:
      'The orange frontier contains ' +
      current.map((x) => x.id).join(', ') +
      '. Each shelf is one hop above the previous shelf. The vertical dotted guides show height. Only connections between letters are graph edges.',
  }
}

export function loops(n: number, view: View) {
  const p = camera(view, [5, 1.8, 0, 7])
  const cells = seq(n, (i) => seq(i + 1, (j) => ({ x: i - n / 2, z: j * 0.74, i, j }))).flat()
  return {
    drawing: (
      <>
        {p.grid(10, 3, 0, 5, 1.5)}
        {p.sorted(
          cells,
          (t) => [t.x + 0.5, 0],
          (t) =>
            p.solid(
              rectangle(t.x + 0.029, -0.55, 0.942, 1.1),
              t.z,
              t.z + 0.73,
              t.i === n - 1 ? gold : t.j % 2 ? leaf : pale,
            ),
        )}
      </>
    ),
    metric: cells.length,
    caption:
      'One block is one call to visit. Each tower corresponds to an outer loop iteration. The orange tower is the final row, with ' +
      n +
      (n === 1 ? ' visit.' : ' visits.'),
  }
}
export function leastSquares(slope: number, view: View) {
  const p = camera(view, [2.35, 2.35, 0, 3.75])
  const loss = (x: number, y: number) =>
    [2, 2, 5, 6, 5].reduce((s, v, i) => s + (v - (4 + y + (1 + x) * (i - 2))) ** 2, 0)
  const h = (x: number, y: number) => loss(x, y) / 18
  const z = h(slope - 1, 0)
  return {
    drawing: (
      <>
        {p.grid(8, 8, 0, 2, 2)}
        {surface(p, h, 0, 64 / 18)}
        {p.line(
          seq(81, (i) => [i / 20 - 2, 0, h(i / 20 - 2, 0)]),
          blue,
          4.3,
        )}
        {p.marker([0, 0, h(0, 0)], green, 7)}
        {p.marker([slope - 1, 0, z], orange, 8)}
      </>
    ),
    metric: loss(slope - 1, 0),
    caption:
      'The horizontal coordinates are slope and the fitted value at x = 3. The blue curve fixes that value at 4. The orange point has slope ' +
      fmt(slope) +
      ' and squared error total ' +
      fmt(z * 18) +
      '. The green dot marks the minimum.',
  }
}
export function tangent(step: number, view: View) {
  const p = camera(view, [2.15, 2.15, -1, 3.3])
  const plane = (x: number, y: number) => 0.625 + x / 2 + y / 4
  const h = (x: number, y: number) => plane(x, y) + (x * x + y * y) / 8
  const x = 2 * step
  const gap = h(x, 0) - plane(x, 0)
  return {
    drawing: (
      <>
        {p.grid(8, 8, -1, 2, 2)}
        {surface(p, h, 0, 3.125, 0.85)}
        {p.face(
          rectangle(-2, -2, 4, 4).map(([u, v]) => [u, v, plane(u, v)]),
          lilac,
          blue,
          2,
          0.55,
        )}
        {p.line(
          [
            [-2, 0, plane(-2, 0)],
            [2, 0, plane(2, 0)],
          ],
          blue,
          3,
        )}
        {p.line(
          seq(65, (i) => [i / 16 - 2, 0, h(i / 16 - 2, 0)]),
          green,
          3,
        )}
        {p.marker([0, 0, 0.625], ink, 5)}
        {p.line(
          [
            [x, 0, plane(x, 0)],
            [x, 0, h(x, 0)],
          ],
          orange,
          4,
        )}
        {p.marker([x, 0, plane(x, 0)], blue, 6)}
        {p.marker([x, 0, h(x, 0)], orange, 7)}
      </>
    ),
    metric: gap,
    caption:
      'The translucent blue plane touches the green bowl. Moving by ' +
      fmt(step) +
      ' along x produces a vertical gap of ' +
      fmt(gap, 5) +
      '. Choose the front view to compare both profiles directly.',
  }
}
export function cubature(n: number, view: View) {
  const p = camera(view, [1.14, 1.14, 0, 2.04])
  const w = 1 / n
  const cells = seq(n * n, (i) => {
    const x = ((i % n) + 0.5) * w,
      y = (Math.floor(i / n) + 0.5) * w
    return { x, y, z: x * x + y * y }
  })
  const volume = cells.reduce((s, q) => s + w * w * q.z, 0)
  return {
    drawing: (
      <>
        {p.grid(n, n, 0, 1, 1)}
        {p.sorted(
          cells,
          (q) => [q.x, q.y],
          (q) =>
            p.solid(
              rectangle(2 * q.x - 1 - w, 2 * q.y - 1 - w, 2 * w, 2 * w),
              0,
              q.z,
              mix(pale, green, q.z / 2),
              1.1,
            ),
        )}
        {p.line(
          seq(65, (i) => [(2 * i) / 64 - 1, 1, 1 + (i / 64) ** 2]),
          orange,
          2.3,
          true,
        )}
        {p.line(
          seq(65, (i) => [1, (2 * i) / 64 - 1, 1 + (i / 64) ** 2]),
          orange,
          2.3,
          true,
        )}
      </>
    ),
    metric: volume,
    caption:
      'Each top samples x² + y² at a cell centre. The dashed orange edges trace the exact surface at x = 1 and y = 1. The volume estimate falls short by ' +
      fmt(2 / 3 - volume, 5) +
      '.',
  }
}
export function curvature(a: number, view: View) {
  const p = camera(view, [2.14, 2.14, -1.48, 2.85])
  const h = (x: number, y: number) => (x * x + a * y * y) / 3
  return {
    drawing: (
      <>
        {p.grid(8, 8, -1.48, 2, 2)}
        {surface(p, h, -4 / 3, 8 / 3)}
        {p.line(
          seq(81, (i) => [i / 20 - 2, 0, h(i / 20 - 2, 0)]),
          blue,
          4,
        )}
        {p.line(
          seq(81, (i) => [0, i / 20 - 2, h(0, i / 20 - 2)]),
          orange,
          4,
        )}
        {p.marker([0, 0, 0], ink, 6)}
      </>
    ),
    metric: 4 * a,
    caption:
      'The blue profile is x². The orange profile is ' +
      (a === 0 ? 'flat' : fmt(a) + ' times y²') +
      '. The Hessian determinant is ' +
      fmt(4 * a) +
      '. ' +
      (a === 0
        ? 'The centre belongs to a whole line of minima.'
        : a > 0
          ? 'Both directions rise from a strict minimum.'
          : 'Opposite bends give a saddle at the centre.'),
  }
}
