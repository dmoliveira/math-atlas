import { memo, useId } from 'react'
import {
  type Point,
  arc,
  arrow,
  ball,
  blue,
  box,
  ink,
  ivory,
  line,
  orange,
  pi,
  poly,
  range,
  tau,
  teal,
  times,
} from '../guides/paper.tsx'

// Miniature illustrations for the catalogue. All positions are local to a 400 × 142 plate.
const pale = '#c2e6cf',
  mint = '#72c4a6',
  gold = '#ffc189',
  coral = '#ef692e',
  periwinkle = '#9dace6',
  steel = '#5a6f9b',
  faint = '#84a89b'
const point = (x: number, y: number, c = coral, r = 5) => ball(x, y, r, c, ivory, 1.6)
const samples = (n: number, fn: (t: number) => Point) => range(n + 1).map((i) => fn(i / n))
const wave = (fn: (x: number) => number, x0 = 78, x1 = 322, c = teal, w = 2.8, dash = false) =>
  poly(
    samples(160, (t) => {
      const x = x0 + t * (x1 - x0)
      return [x, fn(x)]
    }),
    c,
    'none',
    w,
    dash,
  )
function axes(x = 200, y = 106) {
  return (
    <>
      {arrow(66, y, 334, y, faint, 1.25)}
      {arrow(x, 127, x, 12, faint, 1.25)}
    </>
  )
}
function fractions() {
  const rim = (i: number, x = 191, y = 61) =>
    samples(14, (t) => [
      x + 84 * Math.cos(pi + ((i + t) * pi) / 4),
      y + 43 * Math.sin(pi + ((i + t) * pi) / 4),
    ])
  const lifted: Point[] = [[227, 47], ...rim(3, 227, 47), [227, 47]]
  const side = (points: Point[], colour: string) => {
    const lower = points.map(([x, y]): Point => [x, y + 16])
    return poly([...points, ...lower.reverse(), points[0]], ink, colour, 1.15)
  }
  return (
    <>
      <ellipse cx="200" cy="84" rx="89" ry="44" fill="#2f645a" opacity=".09" />
      {times(4, (i) => side(rim(i + 4), i % 2 ? '#459479' : '#348d73'))}
      {side([[191, 61], rim(2).at(-1)!], '#55967a')}
      {times(8, (i) =>
        i === 3 ? null : poly([[191, 61], ...rim(i), [191, 61]], ink, i % 2 ? pale : mint, 1.15),
      )}
      {side([lifted.at(-2)!, lifted[0]], orange)}
      {poly(lifted, ink, gold, 1.15)}
      {line(289, 26, 324, 26, orange, 1.4, true)}
      {point(327, 26, orange, 3)}
    </>
  )
}
function balance() {
  return (
    <>
      {line(147, 120, 253, 120, ink, 1.8)}
      {poly(
        [
          [176, 120],
          [200, 34],
          [224, 120],
          [176, 120],
        ],
        ink,
        mint,
        1.6,
      )}
      {line(91, 33, 309, 33, ink, 3)}
      {ball(200, 33, 9, ivory, teal, 2)}
      {point(200, 33, coral, 4.5)}
      {times(2, (i) => {
        const x = i ? 279 : 121
        return (
          <>
            {line(x, 33, x - 44, 94, ink, 1.5)}
            {line(x, 33, x + 44, 94, ink, 1.5)}
            {i ? (
              box(x - 17, 60, 34, 34, gold, 3, orange)
            ) : (
              <>
                {ball(x - 11, 83, 10.5, mint, ink, 1.4)}
                {ball(x + 11, 83, 10.5, mint, ink, 1.4)}
                {ball(x, 65, 10.5, pale, ink, 1.4)}
              </>
            )}
            <path
              d={'M' + (x - 46) + ' 94 h92 q-9 18 -46 18 t-46 -18Z'}
              stroke={ink}
              strokeWidth="1.5"
              fill="#599e87"
            />
            {ball(x, 33, 4, ink)}
          </>
        )
      })}
    </>
  )
}
function triangle() {
  return (
    <g transform="translate(200 71) rotate(-12)">
      {ball(0, 0, 55, 'none', faint, 1.15)}
      {line(-121, 0, 121, 0, faint, 1, true)}
      {line(0, -67, 0, 67, faint, 1, true)}
      {poly(
        [
          [-55, 0],
          [0, -55],
          [55, 0],
          [-55, 0],
        ],
        teal,
        pale,
        2.2,
      )}
      {poly(
        [
          [-8, -47],
          [0, -39],
          [8, -47],
        ],
        ink,
        'none',
        1.5,
      )}
      {arc(-55, 0, 26, pi / 4, orange)}
      {line(0, -55, 0, 0, teal, 1.3, true)}
      {line(0, -55, 55, 0, orange, 2.8)}
      {point(-55, 0, teal)}
      {point(0, -55, coral)}
      {point(55, 0, teal)}
    </g>
  )
}
function curve() {
  const f = (x: number) => 71 + 0.64 * (x - 200) - 0.000092 * (x - 200) ** 3
  return (
    <>
      {axes(200, 71)}
      {wave(f, 88, 312, blue, 3)}
      {times(3, (i) => {
        const x = 115 + 91 * i
        return (
          <>
            {line(x, 71, x, f(x), steel, 1.5, true)}
            {point(x, f(x), i === 1 ? teal : coral, 5.6)}
          </>
        )
      })}
    </>
  )
}
function tangent() {
  const f = (x: number) => 111 - 0.006 * (x - 178) ** 2
  const slope = -0.72
  return (
    <>
      {axes(121, 111)}
      {poly(
        [
          [238, f(238)],
          [298, f(238)],
          [298, f(238) + 60 * slope],
          [238, f(238)],
        ],
        'none',
        '#f59b5c48',
        1,
      )}
      {wave(f, 69, 299)}
      {wave((x) => f(238) + slope * (x - 238), 183, 330, orange, 2)}
      {line(238, f(238), 238, 111, steel, 1.6, true)}
      {line(238, f(238), 298, f(238), teal, 1.5, true)}
      {line(298, f(238), 298, f(238) + 60 * slope, teal, 1.5, true)}
      {point(238, f(238), coral, 6)}
    </>
  )
}
function area() {
  const f = (x: number) => 70 - 33 * Math.sin((x - 100) / 42) - 0.1 * (x - 200)
  return (
    <>
      {axes(80, 117)}
      {times(12, (i) => {
        const x = 82 + i * 20,
          y = f(x + 10)
        return box(x, y, 20, 117 - y, i === 7 ? gold : i % 2 ? mint : pale, 0, i === 7 ? orange : ivory)
      })}
      {wave(f, 80, 324, teal)}
      {point(232, f(232), coral)}
    </>
  )
}
function lattice() {
  return (
    <>
      {times(2, (i) => {
        const xy = (x: number, y: number): Point => [
          i ? 203 + 23 * x + 12 * y : 89 + 19 * x,
          i ? 116 - 20 * y - 3 * x : 108 - 19 * y,
        ]
        return (
          <>
            {poly(
              [xy(0, 0), xy(4, 0), xy(4, 4), xy(0, 4), xy(0, 0)],
              teal,
              i ? '#8ddcbd88' : '#ffffff66',
              1,
            )}
            {times(5, (j) => (
              <>
                {line(...xy(j, 0), ...xy(j, 4), teal, 1)}
                {line(...xy(0, j), ...xy(4, j), teal, 1)}
              </>
            ))}
            {arrow(...xy(0, 0), ...xy(0, 4), orange, 2.8)}
            {arrow(...xy(0, 0), ...xy(4, 0), blue, 2.8)}
            {point(...xy(0, 0), teal)}
          </>
        )
      })}
      {arrow(176, 70, 210, 70, ink, 1.6)}
    </>
  )
}
function density() {
  const f = (x: number) => 116 - 92 * Math.exp(-((x - 200) ** 2) / 3350)
  return (
    <>
      {times(26, (i) => {
        const x = 70 + i * 10,
          y = f(x + 5)
        return box(x, y, 10, 116 - y, i >= 16 ? gold : i >= 10 ? mint : pale, 0, ivory)
      })}
      {line(60, 116, 340, 116, ink, 1.5)}
      {wave(f, 63, 337, teal, 2.3)}
      {line(200, 16, 200, 123, blue, 1.35, true)}
      {line(230, f(230), 230, 117, orange, 2)}
      {point(230, f(230), coral)}
    </>
  )
}
function sets(id: string) {
  return (
    <>
      <defs>
        <clipPath id={id}>
          <circle cx="165" cy="70" r="52" />
        </clipPath>
      </defs>
      {ball(165, 70, 52, '#89c7b3a3', teal, 2)}
      {ball(235, 70, 52, '#98acf198', blue, 2)}
      <g clipPath={'url(#' + id + ')'}>{ball(235, 70, 52, gold, orange, 1.8)}</g>
      {arc(165, 70, 52, 2 * Math.acos(35 / 52), orange, -Math.acos(35 / 52))}
      {times(5, (i) =>
        point(140 + 30 * i, 70 + (i % 2) * 12 - 6, i === 2 ? orange : i > 2 ? blue : teal, 4),
      )}
    </>
  )
}
function network() {
  const nodes: Point[] = [
    [80, 68],
    [140, 27],
    [156, 103],
    [214, 67],
    [257, 23],
    [266, 104],
    [319, 61],
  ]
  const edges = [
    [0, 1],
    [0, 2],
    [1, 2],
    [1, 3],
    [1, 4],
    [2, 3],
    [2, 5],
    [3, 4],
    [3, 5],
    [4, 6],
    [5, 6],
  ]
  const route = [0, 2, 3, 4, 6]
  return (
    <>
      {times(edges.length, (i) => line(...nodes[edges[i][0]], ...nodes[edges[i][1]], steel, 1.5))}
      {poly(
        route.map((i) => nodes[i]),
        orange,
        'none',
        3.5,
      )}
      {times(nodes.length, (i) =>
        ball(
          ...nodes[i],
          i === 0 || i === 6 ? 12 : 9,
          route.includes(i) ? gold : '#cedaff',
          route.includes(i) ? orange : blue,
          2,
        ),
      )}
    </>
  )
}
function tree() {
  const xy = (i: number): Point => {
    const d = Math.floor(Math.log2(i + 1)),
      n = 2 ** d
    return [66 + (268 * (i - n + 1.5)) / n, 22 + 32 * d]
  }
  const hot = [0, 2, 5, 12]
  return (
    <>
      {times(14, (i) =>
        line(
          ...xy(Math.floor(i / 2)),
          ...xy(i + 1),
          hot.includes(i + 1) ? orange : steel,
          hot.includes(i + 1) ? 3 : 1.5,
        ),
      )}
      {times(15, (i) =>
        ball(
          ...xy(i),
          i < 7 ? 8 : 6.5,
          hot.includes(i) ? gold : periwinkle,
          hot.includes(i) ? orange : blue,
          1.5,
        ),
      )}
    </>
  )
}
function approximations() {
  const f = (x: number) => 100 - (x - 100) ** 2 / 450
  let x = 306
  return (
    <>
      {axes(91, 82)}
      {wave(f, 66, 307, blue)}
      {times(3, () => {
        const y = f(x),
          step = x - ((y - 82) * 225) / (100 - x)
        const segment = (
          <>
            {line(x, 82, x, y, teal, 1.5, true)}
            {line(x, y, step, 82, orange, 2.1)}
            {point(x, y, teal)}
            {point(step, 82, coral, 3.7)}
          </>
        )
        x = step
        return segment
      })}
    </>
  )
}
function regression() {
  const offsets = [12, -8, 8, -21, 17, -9, 0, 18, -12, 19, -28, 8, -3, 4]
  const y = (x: number) => 135 - x * 0.34
  return (
    <>
      {axes(75, 121)}
      {poly(
        [
          [84, y(84) - 18],
          [320, y(320) - 18],
          [320, y(320) + 18],
          [84, y(84) + 18],
        ],
        'none',
        '#adc5f270',
        1,
      )}
      {wave(y, 79, 327, blue)}
      {times(offsets.length, (i) => {
        const x = 92 + 16 * i
        return (
          <>
            {line(x, y(x), x, y(x) + offsets[i], orange, 1.6, true)}
            {point(x, y(x) + offsets[i], Math.abs(offsets[i]) >= 19 ? coral : teal, 5.2)}
          </>
        )
      })}
    </>
  )
}
function phasor() {
  const a = pi * 0.3
  const tip: Point = [188 + 54 * Math.cos(a), 71 - 54 * Math.sin(a)]
  return (
    <>
      {axes(188, 71)}
      {ball(188, 71, 54, '#f7c7a34d', orange, 1.5)}
      {line(tip[0], 71, ...tip, orange, 1.4, true)}
      {line(188, tip[1], ...tip, orange, 1.4, true)}
      {arc(188, 71, 24, a, orange)}
      {arrow(188, 71, ...tip, teal, 2.8)}
      {point(...tip, teal)}
      {arrow(188, 71, 188 - 54 * Math.sin(a), 71 - 54 * Math.cos(a), blue, 2.3)}
      {arc(188, 71, 66, pi / 2, teal, a)}
      {line(285, 34, 285, 106, steel, 1, true)}
      {wave((x) => 71 - 28 * Math.sin(((x - 255) * tau) / 60), 255, 315, orange, 2)}
    </>
  )
}
function terrain() {
  function xy(i: number, j: number): Point {
    const x = i / 7 - 1,
      y = j / 7 - 1
    const h = 58 * Math.exp(-4 * (x * x + y * y)) + 9 * Math.sin(3 * x) * Math.cos(4 * y)
    return [199 + 79 * x - 55 * y, 81 + 16 * x + 25 * y - h]
  }
  const cell = (i: number, j: number) => [
    xy(i, j),
    xy(i + 1, j),
    xy(i + 1, j + 1),
    xy(i, j + 1),
    xy(i, j),
  ]
  return (
    <>
      {times(14, (i) =>
        times(14, (j) =>
          poly(cell(i, j), '#276856', i + j < 13 ? '#abdabe' : i + j > 17 ? '#7cbea4' : '#c7ebd3', 0.78),
        ),
      )}
      {line(...xy(7, 7), 264, xy(7, 7)[1], orange, 1.4, true)}
      {point(...xy(7, 7), coral)}
    </>
  )
}
function oscillation() {
  const f = (x: number) => 72 - 48 * Math.exp(-(x - 156) / 103) * Math.sin(((x - 156) * tau) / 52)
  return (
    <>
      {line(146, 72, 336, 72, faint, 1.2, true)}
      {poly(
        samples(130, (t) => [60 + t * 56, 72 + 11 * Math.sin(tau * 5 * t)]),
        teal,
        'none',
        2,
      )}
      {line(60, 49, 60, 94, ink, 2)}
      {box(116, 59, 26, 26, gold, 4, orange)}
      {wave((x) => 72 - 48 * Math.exp(-(x - 156) / 103), 156, 336, orange, 1.3, true)}
      {wave((x) => 72 + 48 * Math.exp(-(x - 156) / 103), 156, 336, orange, 1.3, true)}
      {wave(f, 156, 336, teal)}
      {point(195, f(195), teal)}
    </>
  )
}
function signal() {
  const f = (x: number) => 71 - 36 * Math.cos(((x - 80) * tau) / 52)
  return (
    <>
      {line(61, 71, 340, 71, faint, 1.25)}
      {wave(f, 65, 337, teal, 2.4)}
      {times(13, (i) => {
        const x = 80 + 20 * i
        return (
          <>
            {line(x, 71, x, f(x), orange, 1.5)}
            {point(x, f(x), coral, 4.6)}
          </>
        )
      })}
    </>
  )
}
function loop() {
  const f = (x: number) => 51 + 38 * Math.cos(((x - 188) * tau) / 67) * Math.exp(-(x - 188) / 36)
  return (
    <>
      {arrow(61, 61, 105, 61, teal, 2)}
      {ball(121, 61, 15, ivory, teal, 2)}
      {line(115, 56, 127, 56, teal, 1.7)}
      {line(121, 51, 121, 61, teal, 1.7)}
      {line(116, 68, 126, 68, orange, 1.7)}
      {arrow(136, 61, 163, 61, teal, 2)}
      {box(166, 18, 117, 78, '#ffffffcc', 9, teal)}
      {line(180, 51, 271, 51, orange, 1.2, true)}
      {line(188, 90, 188, 31, faint, 1.2)}
      {wave(f, 188, 271, teal, 2.4)}
      {arrow(283, 61, 338, 61, teal, 2)}
      {poly(
        [
          [307, 61],
          [307, 117],
          [121, 117],
        ],
        orange,
        'none',
        2,
      )}
      {arrow(121, 117, 121, 77, orange, 2)}
      {point(307, 61, coral, 4.5)}
    </>
  )
}
function descent() {
  const track: Point[] = [
    [107, 85],
    [251, 110],
    [182, 63],
    [228, 83],
    [204, 65],
    [219, 70],
    [214, 65],
  ]
  return (
    <>
      {times(6, (i) => (
        <ellipse
          cx="214"
          cy="65"
          rx={109 - 17 * i}
          ry={53 - 8 * i}
          transform="rotate(-14 214 65)"
          fill={i % 2 ? '#ffffff54' : '#7bcfa237'}
          stroke="#439276"
          strokeWidth="1.25"
        />
      ))}
      {poly(track, orange, 'none', 2.2)}
      {times(track.length, (i) =>
        point(...track[i], i === track.length - 1 ? teal : coral, i === 0 ? 6 : 4),
      )}
    </>
  )
}
function walks() {
  const trail = (seed: number): Point[] => {
    let y = 70
    return range(51).map((i) => {
      seed = (seed * 16807) % 2147483647
      if (i) y += seed > 1050000000 ? -5 : 5
      return [76 + 5 * i, y]
    })
  }
  return (
    <>
      {axes(76, 70)}
      {times(3, (i) => {
        const pts = trail([212, 965, 444][i]),
          c = [teal, blue, orange][i]
        return (
          <>
            {poly(pts, c, 'none', 2)}
            {point(...pts.at(-1)!, c, 5)}
          </>
        )
      })}
      {point(76, 70, ink)}
    </>
  )
}
const designs = {
  numbers: fractions,
  algebra: balance,
  geometry: triangle,
  functions: curve,
  derivatives: tangent,
  integrals: area,
  linear: lattice,
  probability: density,
  logic: sets,
  graphs: network,
  algorithms: tree,
  numerical: approximations,
  data: regression,
  complex: phasor,
  fields: terrain,
  dynamics: oscillation,
  signals: signal,
  control: loop,
  optimization: descent,
  stochastic: walks,
}
const tones = ['#e1f0e4', '#f8ecd9', '#e6edf9', '#e4eeed']
export default memo(function TopicArt({ id }: { id: string }) {
  const uid = useId()
  const design = designs[id as keyof typeof designs]
  const tone = tones[Object.keys(designs).indexOf(id) % tones.length]
  return (
    <svg
      className="topic-plate"
      aria-hidden="true"
      viewBox="0 0 400 142"
      preserveAspectRatio="xMidYMid meet"
      style={{ backgroundColor: tone }}
    >
      <defs>
        <pattern id={uid + '-grid'} width="17" height="17" x="4.5" y="3" patternUnits="userSpaceOnUse">
          <path d="M17 0H0V17" stroke="#164b39" opacity=".1" fill="none" strokeWidth=".8" />
        </pattern>
        <radialGradient id={uid + '-light'}>
          <stop stopColor={ivory} stopOpacity=".73" />
          <stop offset="1" stopColor={ivory} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="142" fill={'url(#' + uid + '-light)'} />
      <rect width="400" height="142" fill={'url(#' + uid + '-grid)'} />
      <g strokeLinecap="round" strokeLinejoin="round">
        {design(uid + '-lens')}
      </g>
    </svg>
  )
})
