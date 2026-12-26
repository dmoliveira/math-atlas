import test from 'node:test'
import assert from 'node:assert/strict'
import { chapters, lessons } from '../src/content/catalog.ts'
import { challenges } from '../src/challenges/index.ts'
import { matches } from '../src/challenges/task.ts'
import type { ChapterGuides } from '../src/guides/paper.tsx'

// The activity uses a fast table of valid stops. Independently solve the
// targets here to catch omitted solutions, ties and strict inequalities.
type Criterion = (x: number) => boolean
const close = (a: number, b: number) => Math.abs(a - b) < 1e-8
const sum = (values: number[]) => values.reduce((s, x) => s + x, 0)
const rad = (x: number) => (Math.PI * x) / 180
const first = (start: number, step: number, condition: Criterion) => {
  for (let i = 0; i < 400; i++) {
    const x = Number((start + i * step).toFixed(6))
    if (condition(x)) return x
  }
  throw new Error('Condition is unreachable')
}
const steps = (n: number, fn: (i: number) => number) => Array.from({ length: n }, (_, i) => fn(i))
const series = (n: number) =>
  sum(steps(n + 1, (i) => 1 / steps(i, (j) => j + 1).reduce((v, k) => v * k, 1)))
const variance = (deg: number) => {
  const c = Math.cos(rad(deg)),
    s = Math.sin(rad(deg))
  return ((3 * c + 2 * s) ** 2 + (2 * c + 3 * s) ** 2 + c * c) / 3
}
const projected = steps(37, (i) => variance(i * 5))
const delta = (deg: number) => 3 * Math.cos(rad(deg)) + 4 * Math.sin(rad(deg))
const ascent = steps(73, (i) => delta(i * 5))
const signal = [1, 3, 2, 6, 4, 1, 2]
const smooth = steps(9, (i) => sum([0.25, 0.5, 0.25].map((w, j) => w * (signal[i - j] || 0))))
const monteCarlo = () => {
  let seed = 13456,
    hits = 0
  function draw() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  for (let n = 1; n <= 400; n++) {
    if (Math.hypot(draw(), draw()) <= 1) hits++
    if (n % 10 === 0 && Math.abs(Math.PI - (4 * hits) / n) < 0.01) return n
  }
}
const criteria: Record<string, Criterion> = {
  'place-value': (v) => close(2 * 5 * 10 ** (2 - v), 1),
  operations: (n) => 5 * n - (3 * n + 2) === 4,
  'signed-numbers': (v) => v - -3 === 5,
  fractions: (n) => 3 * n - 2 * n === 4,
  ratios: (n) => (2 + 3) * n === 25,
  percentages: (v) => close(100 * (1 + v / 100) * (1 - v / 100), 91),
  expressions: (x) => 3 * x === 3 * (3 * 2),
  equations: (x) => 2 * x + 2 === 10,
  inequalities: (x) => -2 * x === -2,
  systems: (s) => (s + 1) / 2 === s - 1,
  powers: (x) => 2 ** x * 4 === 1,
  quadratics: (k) => 2 * Math.sqrt(-k) === 2,
  angles: (s) => s ** 2 === 9,
  measurement: (x) => close(Math.hypot(x + 3, 3) + Math.hypot(x - 3, 3), 2 * Math.sqrt(18)),
  distance: (y) => Math.hypot(6, y) === 7.5,
  radians: (x) => x * 4 === 10,
  trigonometry: (x) => close(Math.tan(rad(x)), 1),
  'unit-circle': (a) => Math.sin(rad(a)) < 0 && close(Math.cos(rad(a)), -Math.sin(rad(a))),
  mapping: (x) => x !== -2 && x * x === 4,
  slope: (h) => (h - 1) / 4 === -0.5,
  transformations: (x) => x - -3 === 0 - x,
  composition: (x) => 2 * (x + 3) === 0 && 2 * x + 3 < 0,
  exponentials: (x) => x === first(0, 5, (r) => 10 * (1 + r / 100) ** 6 > 20),
  logarithms: (x) => Math.log2(x) < 4 && Math.log2(x + 1) >= 4,
  limits: (d) => d <= 0.05 && d + 0.01 > 0.05,
  continuity: (h) => h === 2,
  'difference-quotient': (h) => h < 0 && close(((1 + h) ** 2 - 1) / h, 1.5),
  'power-rule': (x) => x ** 3 < 0 && 3 * x * x === 3,
  'chain-rule': (x) => 2 * (3 * x + 1) * 3 === -12,
  extrema: (x) => 9 - (x - 3) ** 2 === 9,
  riemann: (n) =>
    n === first(1, 1, (k) => 8 / 3 - sum(steps(k, (i) => (2 / k) * ((2 * i) / k) ** 2)) < 0.2),
  antiderivatives: (c) => 1 + c === -1,
  'fundamental-theorem': (x) => x > 0 && close((x * x) / 2 - 2 * x, 0),
  substitution: (x) => 1 + x * x === 2,
  'geometric-series': (n) => n === first(1, 1, (j) => 1 - 0.5 ** j > 0.99),
  taylor: (n) => n === first(0, 1, (k) => Math.abs(series(k) - Math.E) < 0.01),
  vectors: (b) => close(Math.atan2(b, 3), -Math.PI / 4),
  'dot-product': (a) => close(6 * Math.cos(rad(a)), -3),
  'matrix-products': (t) => close(1 + 2 * t, 0) && 2 - t !== 0,
  determinants: (h) => close(3 * h, -4.5),
  elimination: (k) => 3 - k === 0,
  eigenvectors: (d) => close(Math.hypot(2 * Math.cos(rad(d)), 0.5 * Math.sin(rad(d))), 0.5),
  'sample-spaces': (n) =>
    steps(36, (i) => (i % 6) + Math.floor(i / 6) + 2).filter((x) => x === n).length === 4,
  conditional: (q) => [1, 2, 3, 4, 5, 6].filter((x) => x >= q).length === 4,
  bayes: (n) => close(0.9 * n, 0.1 * (1000 - n)),
  expectation: (p) => 8 * p - 2 * (100 - p) === 0,
  binomial: (p) => 6 * p === 4.5,
  sampling: (n) => 2 / Math.sqrt(n) === 0.5,
  booleans: (i) => Boolean(i & 1) !== Boolean(i & 2),
  implications: (i) => !(i & 2) && !!(i & 1),
  sets: (x) => 7 + 5 - x === 7,
  'direct-proof': (k) => 2 * k + 1 + 7 === 20,
  induction: (x) => sum(steps(x, (i) => i + 1)) === 36,
  invariants: (n) => n === first(0, 1, (i) => sum([3, 1, 4, 1, 5, 9, 2, 6].slice(0, i)) > 31 / 2),
  counting: (x) => 4 * x === 20,
  combinations: (n) => (n * (n - 1)) / 2 === 21,
  degree: (n) => n - 1 === 5,
  trees: (n) => 7 - n === 3,
  'breadth-first': (d) => d === 'ABEG'.length - 1 && d === 'ACFG'.length - 1,
  'shortest-paths': (x) => x === 6,
  'cost-models': (n) => n * 4 === sum(steps(n, (i) => i + 1)),
  asymptotics: (n) => n === first(1, 1, (x) => x * x > 20 * x),
  'binary-search': (i) => [15, 7, 3, 1][i] === 3,
  recurrences: (l) => 2 ** l === 8,
  amortised: (n) => n - 1 === 4,
  'dynamic-programming': (n) => n === 4 * 5 - 1,
  errors: (x) => 1 / x === 0.05,
  bisection: (n) => n === first(0, 1, (x) => 0.5 ** x < 0.02),
  newton: (x) => close(x - (x * x - 2) / (2 * x), 1.5),
  interpolation: (t) => 4 + 8 * t === 10,
  differences: (h) => h === 0.2 && close(((1 + h) ** 3 - (1 - h) ** 3) / (2 * h), 3.04),
  trapezoids: (n) =>
    n ===
    first(
      1,
      1,
      (k) =>
        sum(steps(k, (i) => (3 / (2 * k)) * (((i * 3) / k) ** 2 + (((i + 1) * 3) / k) ** 2))) - 9 < 0.1,
    ),
  centres: (v) => (12 + v) / 5 === 4,
  covariance: (b) =>
    close(sum([-3, -2, -1, 0, 1, 2, 3].map((x, i) => x * (x * b + [1, -1, 0, 0, 0, -1, 1][i]))) / 7, -2),
  'least-squares': (m) => close(sum([2, 2, 5, 6, 5].map((y, i) => (y - (4 + m * (i - 2))) ** 2)), 14),
  validation: (k) => close(2 + 0.32 * (k - 4) ** 2, 2),
  classification: (t) => t === first(0, 0.01, (x) => ![0.05, 0.15, 0.34, 0.42, 0.61].some((s) => s >= x)),
  pca: (d) => close(variance(d), Math.max(...projected)),
  'imaginary-unit': (n) => n > 4 && n < 9 && n % 4 === 3,
  conjugates: (b) => b < 0 && 4 + b * b === 13,
  polar: (r) => close(r * Math.cos(rad(120)), -1),
  'euler-form': (d) => 45 + d === 0,
  'roots-unity': (n) => 360 / n === 30,
  phasors: (d) => close(Math.hypot(1 + Math.cos(rad(d)), Math.sin(rad(d))), 1),
  'level-curves': (c) => 2 * Math.sqrt(2 * c) === 2,
  partials: (x) => x < 0 && (x * x) / 2 + 0.125 === 0.625,
  gradient: (d) => close(delta(d), Math.max(...ascent)),
  'tangent-plane': (h) => h < 0 && close(((1 + h) ** 2 + 0.25) / 2 - (0.625 + h), 0.125),
  'double-integrals': (n) =>
    n === first(1, 1, (k) => 2 / 3 - (2 * sum(steps(k, (i) => ((i + 0.5) / k) ** 2))) / k < 0.01),
  divergence: (a) => a + a === 0,
  'rate-laws': (y) => 2 - y === 0,
  separation: (h) => close(100 * 2 ** (-3 / h), 25),
  equilibria: (y) => y > 0 && y * (1 - y / 10) === 0,
  'euler-step': (n) => 1 - 4 / n === 0,
  oscillation: (d) => close(Math.cos(rad(d)), 0) && close(Math.sin(rad(d)), -1),
  damping: (z) => z * z - 1 === 0,
  sinusoids: (d) => -d / 360 === 0.25,
  'sampling-rate': (s) => s > 14 && s - 1 <= 14,
  orthogonality: (k) =>
    sum(steps(32, (i) => Math.cos((Math.PI * i) / 8) * Math.cos((Math.PI * i * k) / 16))) > 1e-7,
  'fourier-series': (n) => 2 * n - 1 === 13,
  dft: (n) => n === 4 && 16 - n === 12,
  convolution: (i) => i === smooth.indexOf(Math.max(...smooth)),
  'first-order': (t) => close(1 - Math.exp(-2.5 / t), 1 - 1 / Math.E),
  laplace: (s) => 1 / (1 + s) === 0.25,
  poles: (p) => Math.exp(3 * p) === 1,
  feedback: (k) => close(k / (1 + k), 4 / (1 + k)),
  pid: (t) => t === first(0, 0.1, (x) => 1 - Math.exp(-x) > 2 * Math.exp(-x)),
  'discrete-stability': (a) => a < 0 && a * a === 1,
  objectives: (v) => v === Math.max(0, 8, 2 * 4 + 1, 2 * 2 + 3, 3),
  convexity: (t) => close(1 + 3 * t - (-1 + 3 * t) ** 2, 9 / 4),
  hessian: (a) => 2 * a === 0,
  descent: (r) => 2 - 4 * r === 0,
  multipliers: (x) => x * x + (4 - x) ** 2 === 8,
  regularisation: (l) => 4 / (1 + l) === 1,
  'random-walk': (p) =>
    p === 0.35 && close(Math.abs(24 * (2 * p - 1) + 6), Math.abs(24 * (2 * 0.4 - 1) + 6)),
  markov: (p) => close(p, 0.7 * p + 0.2 * (1 - p)),
  stationarity: (q) => q === 1 - q,
  waiting: (p) => close(1 / p - 1, 3),
  'monte-carlo': (n) => n === monteCarlo(),
  poisson: (m) => m === first(0.5, 0.25, (q) => Math.exp(-q) < 0.1),
}
test('one distinct visual task and reference calculation per lesson', () => {
  assert.deepEqual(
    Object.keys(challenges),
    lessons.map((l) => l.id),
  )
  assert.deepEqual(Object.keys(criteria), Object.keys(challenges))
  for (const field of ['prompt', 'why', 'clue'] as const) {
    const phrases = Object.values(challenges).map((c) => c[field])
    assert.equal(new Set(phrases).size, lessons.length)
    for (const text of phrases) assert.ok(text.length >= 20 && !text.match(/NaN|undefined/), text)
  }
})
for (const c of chapters)
  test(c.id + ': all correct diagram states, no accidental starting wins', async () => {
    const guides: ChapterGuides = (await import('../src/guides/' + c.id + '.tsx')).default
    for (const { id } of c.lessons) {
      const problem = challenges[id]
      const [, min, max, step, initial] = guides[id].dial
      const valid: number[] = []
      for (let i = 0; i <= Math.round((max - min) / step); i++) {
        const x = Number((min + i * step).toFixed(6))
        const ok = criteria[id](x)
        assert.equal(matches(problem, x), ok, id + ' at ' + x)
        if (ok) valid.push(x)
      }
      assert.ok(valid.length > 0, id)
      assert.deepEqual(valid, problem.solutions, id)
      assert.equal(matches(problem, initial), false, id)
      assert.equal(matches(problem, NaN), false)
    }
  })
