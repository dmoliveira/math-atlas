import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chapters } from '../src/content/catalog.ts'
import type { ChapterText } from '../src/lessons/text.ts'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const total = (values: number[]) => values.reduce((sum, x) => sum + x, 0)
const mean = (values: number[]) => total(values) / values.length
const degrees = (angle: number) => (180 * angle) / Math.PI
const slope = (f: (x: number) => number, x: number) => (f(x + 0.0001) - f(x - 0.0001)) / 0.0002
const combinations = (n: number, k: number) =>
  range(k).reduce((count, i) => (count * (n - i)) / (i + 1), 1)
const paths = (n: number): number => (n <= 1 ? 1 : paths(n - 1) + paths(n - 2))
const binaryWords = (n: number) => range(2 ** n).map((i) => i.toString(2).padStart(n, '0'))
const fairCoins = binaryWords(5)
const sampleTimes = range(64).map((i) => (i * Math.PI) / 32)
const osc = (t: number) => 7 - 4 * Math.sin(t) + 3 * Math.cos(2 * t)
const shiftedLoss = (x: number) => 3 * (x - 1) ** 2
const flags = 0.05 * 0.9 + 0.95 * 0.05
const quadratic = (x: number, y: number) => 3 * x * x + x * y + 2 * y * y
const mixed = quadratic(1, 1) - quadratic(1, 0) - quadratic(0, 1)
const paired = (x: number, y: number) => x * x - 3 * x * y + y * y
const choices = ['A', 'B', 'C', 'D']
const codes = choices.flatMap((a) => choices.map((b) => a + b))
const costs = [8, 11, 15]

// Calculate from the given inputs. Keep the references keyed by lesson so a
// change in the study order cannot silently pair a problem with another key.
const expected: Record<string, number[]> = {
  'place-value': [2064.13 - 2004.13, Math.round(13.956 * 10) / 10],
  operations: [5 * 7 - 5 * 2 + 3, Math.floor((7 * 12 - 7) / 8)],
  'signed-numbers': [11 - 8, -4 + 9 - 12 + 1 - -4],
  fractions: [(5 * 8 + 3 * 6) / (6 * 8), ((40 - (40 * 3) / 5) * 3) / 4],
  ratios: [350 - (350 * 5) / 7, (180 / 45) * 5 * 60],
  percentages: [42 / 0.6, 500 * 1.2 * 0.85],
  expressions: [11 * -2 - 4, 2 * 5 + 24 * 3],
  equations: [(16 + 4) / (7 - 3), (38 / 2 - 3) / 2],
  inequalities: [
    range(20).find((x) => 5 - 3 * x < -4)!,
    range(20).filter((n) => 40 <= 16 + 6 * n && 16 + 6 * n <= 70).length,
  ],
  systems: [(16 - 7) / 3, (49 - 2 * 14) / (5 - 2)],
  powers: [(3 ** 4 * 3 ** 2) / 3 ** 5, Math.sqrt(0.81 * 10000)],
  quadratics: [(-3 - Math.sqrt(9 + 4 * 28)) / 2, (-1 + Math.sqrt(1 + 4 * 2 * 15)) / 4],
  angles: [180 - 47 - 68, (12 * 14) / 8],
  measurement: [2 * (5 + 5 + 3), 1000 * 1.2 * 0.5 * 0.3],
  distance: [Math.hypot(8 + 4, -2 - 3), Math.sqrt(10 ** 2 - 6 ** 2)],
  radians: [150 / 180, 2.5 * 12],
  trigonometry: [7 / Math.cos(Math.PI / 3), degrees(Math.atan2(3, 4))],
  'unit-circle': [10 * Math.sin((5 * Math.PI) / 6), 360 - 120],
  mapping: [6 / 2, 5 / 0.5 - 2],
  slope: [(5 - 17) / (6 - 2), 22 - (4 * (37 - 22)) / (9 - 4)],
  transformations: [4 - 7, 9 - 3 * (-1 + 1) ** 2],
  composition: [3 * (-2) ** 2 - 1, 12 * 4 - 8],
  exponentials: [320 / 2 ** (12 / 4), 605 / 1.1 ** 2],
  logarithms: [Math.log2(1 / 32), (Math.log(81) / Math.log(3) + 1) / 2],
  limits: [slope((x) => x * x + 2 * x, 0), 0.02 / 5],
  continuity: [4 + 4, 4 - 2 - 3 * 2],
  'difference-quotient': [(3.5 ** 2 - 3 ** 2) / 0.5, slope((t) => 3 * t ** 2 - t, 2)],
  'power-rule': [slope((x) => 4 * x ** 3 - 5 * x ** 2 + 2 * x - 7, 2), slope((x) => x * x, 8) * 0.05],
  'chain-rule': [slope((x) => (4 * x - 1) ** 3, 1), slope((t) => (t + 3) * 2 * t, 4)],
  extrema: [6 / (2 * 2), 8 * 3 - 3 ** 2],
  riemann: [4 * 2 + 7 * 3, total(range(4).map((i) => 1 + 2 * i))],
  antiderivatives: [4 * 2 ** 3 - 2, 20 + ((5 - 2) * (4 * 2 + 3 + (4 * 5 + 3))) / 2],
  'fundamental-theorem': [2 * (3 ** 3 - 1), (1 * 1 + 2 * 2) / 2],
  substitution: [(3 ** 3 - 1) / 6, ((8 + 2) ** 2 - 2 ** 2) / 2],
  'geometric-series': [total(range(5).map((i) => 3 * 2 ** i)), 20 / 2 ** 4 / (1 - 1 / 2)],
  taylor: [5 - 0.5 + (4 * 0.5 ** 2) / 2, (6 * 0.1 ** 3) / 6],
  vectors: [Math.hypot(2, -6, 3), Math.hypot(4 - 1, 4)],
  'dot-product': [2 * 5 - 3 * 2 - 4, (4 * -3 + 3 * -4) / Math.hypot(-3, -4)],
  'matrix-products': [2 * -2 + 3 * 5, 4 - (3 + 4)],
  determinants: [5 * -1 - 2 * 3, (3 * 4) / 2],
  elimination: [(13 + 3 * 5) / (2 + 3 * 4), 5 - 3],
  eigenvectors: [5 - 1, 8 * Math.abs((-0.5) ** 3)],
  'sample-spaces': [
    (6 - 2) / 6,
    range(24).filter((i) => (i + 1) % 3 === 0 || (i + 1) % 4 === 0).length / 24,
  ],
  conditional: [12 / 30, 3 / (3 + 5 - 1)],
  bayes: [16 / (16 + 4), (0.05 * 0.9) / flags],
  expectation: [12 / 4, 0.25 * 2 ** 2 + 0.75 * 6 ** 2 - (0.25 * 2 + 0.75 * 6) ** 2],
  binomial: [fairCoins.filter((s) => s.split('1').length === 2).length / fairCoins.length, 1 - 0.8 ** 3],
  sampling: [15 / Math.sqrt(25), Math.ceil((7 / 1.5) ** 2)],
  booleans: [
    binaryWords(5).length,
    binaryWords(3).filter((s) => s[0] === '1' && s.slice(1) !== '00').length,
  ],
  implications: [binaryWords(2).filter((s) => s === '10').length],
  sets: [17 + 12 - 23, 22 - 9 + (16 - 9)],
  'direct-proof': [(11 * 12) / 2],
  induction: [8 * 9 - 7 * 8],
  invariants: [[0, 4, -1, 2, 7].slice(0, 4).filter((x) => x > 0).length],
  counting: [3 * 2 * 4, codes.filter((s) => !['AA', 'AD'].includes(s)).length],
  combinations: [7 * 6 * 5, combinations(8, 4)],
  degree: [total([3, 3, 2, 2, 2, 2]) / 2, 2 * 6 - total([4, 3, 2, 2])],
  trees: [18 - 4, 5 * 3],
  'breadth-first': [['AB', 'BD', 'DE', 'EF'].length, new Set('ABACBDCDDE').size],
  'shortest-paths': [Math.min(8, 3 + 2), Math.min(4 + 3, 1 + 2 + 3, 1 + 9)],
  'cost-models': [total(range(6).map((i) => i + 1)), mean(range(10).map((i) => i + 1))],
  asymptotics: [2 ** 3, range(30).find((n) => n > 0 && 3 * n + 12 <= 4 * n)!],
  'binary-search': [
    [2, 2, 5, 8, 8, 9].findIndex((x) => x >= 8),
    [1, 4, 7, 10].filter((x) => x < 13).length,
  ],
  recurrences: [2 * (2 * 2 + 2) + 4, 2 ** Math.log2(64)],
  amortised: [1 + 2 + 4, 32 + 1],
  'dynamic-programming': [Math.ceil(8 / 4), paths(5)],
  errors: [Math.abs(82 - 80) / 80, (5 + 0.1) ** 2],
  bisection: [(2 + 3) / 2, range(20).find((k) => 2 / 2 ** (k + 1) <= 0.01)!],
  newton: [3 - (3 ** 2 - 7) / (2 * 3), 9 / 4],
  interpolation: [15 + ((35 - 15) * (4 - 2)) / (10 - 2), (5 * (12 - 6)) / (12 - 2)],
  differences: [(32 - 20) / (5.5 - 4.5), (3.25 ** 2 - 3 ** 2) / 0.25 - 2 * 3],
  trapezoids: [(2 + 4) / 2 + (4 + 8) / 2, (2 * (6 + 2)) / 2 + (3 * (2 + 4)) / 2],
  centres: [mean([7, 9]), 4 * 12 - total(costs)],
  covariance: [mean([1 * 6, 3 * 2]) - mean([1, 3]) * mean([6, 2]), (3 - 7) / Math.abs(3 - 7)],
  'least-squares': [(8 - 2) / (2 - 0), 11 + 2 * (6 - 4)],
  validation: [mean([(3 - 2) ** 2, (7 - 9) ** 2, (11 - 13) ** 2]), 0.2 * 50 * 6],
  classification: [18 / (18 + 6), 5 * 7 + 12 * 2],
  pca: [8 / (8 + 2), 4 ** 2],
  'imaginary-unit': [4 * 2 - 3, Math.sin((27 * Math.PI) / 2)],
  conjugates: [-4 / (3 ** 2 + 4 ** 2), (7 * 2 + 1) / (2 ** 2 + 1)],
  polar: [Math.hypot(-5, 12), 360 + degrees(Math.atan2(-1, -1))],
  'euler-form': [Math.cos((2 * Math.PI) / 4), Math.cos((4 * Math.PI) / 3)],
  'roots-unity': [
    new Set(range(10).map((i) => (2 * i) % 10)).size,
    total(range(5).map((k) => Math.cos((k * 2 * Math.PI) / 5))),
  ],
  phasors: [Math.abs(7 - 3), Math.hypot(5, -12)],
  'level-curves': [2 * 3 ** 2 + (-2) ** 2, Math.sqrt((45 - 3 ** 2) / 9)],
  partials: [slope((x) => x ** 3 * 3 + 4 * 3, 2), slope((y) => -2 * y ** 2 - 1, 3)],
  gradient: [Math.hypot(-8, 6), (6 * 3 + 4 * 4) / Math.hypot(3, 4)],
  'tangent-plane': [7 + 3 * (2.1 - 2) - 2 * (1.2 - 1), 0.3 ** 2 + 0.4 ** 2],
  'double-integrals': [5 * 2 * 3, 3 ** 2 * 2],
  divergence: [2 * 2 + 3, -2 - 4],
  'rate-laws': [9 + 5 * (6 - 2), 5 + 3 ** 3 - 1 ** 3],
  separation: [96 / 2 ** (12 / 4), 24 - (24 - 8) / 2 ** (10 / 5)],
  equilibria: [12 / 0.4, 5],
  'euler-step': [8 + 0.2 * (3 - 8), 1.5 + 0.5 * (0.5 + 1.5)],
  oscillation: [Math.sqrt(27 / 3), -15 / 5],
  damping: [2 * Math.sqrt(4 * 9), 8 / 2],
  sinusoids: [(6 - -2) / 2, (2 * Math.PI) / (10 * Math.PI)],
  'sampling-rate': [50 - 43, 2 * 18 + 1],
  orthogonality: [
    2 * mean(sampleTimes.map((t) => Math.sin(4 * t) ** 2)),
    2 * mean(sampleTimes.map((t) => osc(t) * Math.sin(t))),
  ],
  'fourier-series': [
    mean(sampleTimes.map((t) => 4 + 3 * Math.cos(t) - 2 * Math.sin(5 * t))),
    2 * mean(sampleTimes.map((t) => Math.cos(t) ** 2 * Math.cos(2 * t))),
  ],
  dft: [total([3, -1, 2, 4]), (5 * 160) / 32],
  convolution: [1 * -1 + 3 * 2, 7 - 1 + (4 - 1) + 1],
  'first-order': [(4 - 12) / 5, -4 * Math.log(0.1)],
  laplace: [1 / (5 - 2), (2 + 6 / 3) / (3 + 1)],
  poles: [(4 * 15) / 5, 2 / (7 - Math.sqrt(7 ** 2 - 4 * 10))],
  feedback: [(20 - 2) / 2, (4 * (10 - 0.5)) / 5 - (4 * 10) / 5],
  pid: [0.5 * total([3, 1, -2]), (0.4 * 0.06) / 0.02],
  'discrete-stability': [2 / (1 - 0.75), range(10).find((i) => Math.abs(16 * (-0.5) ** i) < 1)!],
  objectives: [20 - (2 * 4 + 3 * 3), Math.max(...range(4).map((x) => 5 * x + 2 * (10 - x)))],
  convexity: [0.25 * 8 ** 2 - (0.25 * 8) ** 2, 7 - 3 * (5 - 2)],
  hessian: [
    (quadratic(1, 0) + quadratic(-1, 0)) * (quadratic(0, 1) + quadratic(0, -1)) - mixed ** 2,
    paired(1, 1) + paired(-1, -1) - 2 * paired(0, 0),
  ],
  descent: [6 - 0.1 * slope(shiftedLoss, 6), (8 * (1 - 0.5) ** 3) ** 2 / 2],
  multipliers: [2 * Math.hypot(5, 12), (2 * 10) / (1 + 2 ** 2)],
  regularisation: [(-2) ** 2 + 3 ** 2 + 0.5 * (1 + (-2) ** 2), (2 * 10) / (2 ** 2 + 4)],
  'random-walk': [(12 - 4) / 2, (combinations(3, 2) * (3 / 4) ** 2) / 4],
  markov: [1 - 0.25 - 0.4, 0.25 * (1 - 0.2) + 0.75 * 0.4],
  stationarity: [3 / (3 + 1), 1 - 0.2 - 0.35],
  waiting: [(1 - 1 / 3) ** 2, 1 * 0.25 + 2 * 0.75],
  'monte-carlo': [(7 - 2) * mean([2, 4, 6]), 100 * (0.6 / 0.2) ** 2],
  poisson: [(30 * 8) / 60, 1 - Math.exp(-2)],
}

test('the numerical answers to the additional problems agree with independent calculations', async () => {
  for (const chapter of chapters) {
    const texts: ChapterText = (await import('../src/lessons/' + chapter.id + '.ts')).default
    for (const { id } of chapter.lessons) {
      const exercises = texts[id].exercises.filter((exercise) => exercise[4] !== undefined)
      assert.equal(exercises.length, expected[id].length, id)
      for (const [index, [title, , , , answer]] of exercises.entries()) {
        assert.ok(Math.abs(answer! - expected[id][index]) < 1e-6, id + ' · ' + title)
      }
    }
  }
})
