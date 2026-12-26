// Independent calculations for the 40 parameter pairs in each exercise.
// Prefer the definitions, small exhaustive searches and numerical checks over
// reusing the simplifications in the answer keys.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chapters } from '../src/content/catalog.ts'

type Fn = (x: number) => number
const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const sum = (n: number, f: Fn) => range(n).reduce((total, i) => total + f(i), 0)
const dot = (v: number[], w: number[]) => sum(v.length, (i) => v[i] * w[i])
const minAt = (n: number, f: Fn) => range(n).reduce((i, j) => (f(i) < f(j) ? i : j))
const derivative = (f: Fn, x: number, h = 0.00001) => (f(x + h) - f(x - h)) / (2 * h)
// Simpson's rule integrates all polynomials used in these exercises exactly.
const integral = (f: Fn, end: number) => (end * (f(0) + 4 * f(end / 2) + f(end))) / 6
const sinusoidAverage = (f: Fn) => sum(64, (i) => f((i * 2 * Math.PI) / 64)) / 64
const recurrence = (n: number): number => (n === 1 ? 1 : 2 * recurrence(n / 2) + n)
const routes = (r: number, d: number): number => (!r || !d ? 1 : routes(r - 1, d) + routes(r, d - 1))
const copies = (n: number) => {
  let size = 0,
    capacity = 1,
    moved = 0
  while (size < n) {
    if (size === capacity) {
      moved += size
      capacity *= 2
    }
    size++
  }
  return moved
}
function poissonVariance(mean: number) {
  let p = Math.exp(-mean),
    variance = 0
  for (let k = 0; k < 200; k++) {
    variance += p * (k - mean) ** 2
    p *= mean / (k + 1)
  }
  return variance
}

function answers(a: number, b: number): Record<string, number[]> {
  const n = a + b,
    h = a / 10,
    k = b * a * a
  const grid = range(20)
  const observations = [a + b, a, a + 2 * b, a + 4 * b, a + 3 * b]
  const binary = range(2 ** a).map((i) => i.toString(2))
  const oneHead = binary.filter((bits) => Array.from(bits).filter((x) => x === '1').length === 1)
  const Q = (x: number, y: number) => a * x * x + x * y + b * y * y
  const xx = Q(1, 0) + Q(-1, 0) - 2 * Q(0, 0)
  const yy = Q(0, 1) + Q(0, -1) - 2 * Q(0, 0)
  const xy = Q(1, 1) - Q(1, 0) - Q(0, 1) + Q(0, 0)
  let steady = 0
  for (let i = 0; i < 200; i++) steady = steady * (1 - a / 10) + ((1 - steady) * b) / 10
  return {
    numbers: [
      Number(String(a) + '0'),
      a + 3 * b + 6,
      b - 3 - a,
      a / b + 1 / (2 * b),
      4 * ((a * b) / b),
      20 * a - a * b,
    ],
    algebra: [
      (b - 1) * a + 3 * b,
      grid.find((x) => b * x + 7 === a * b + 7)!,
      grid.find((x) => -b * x < -a * b)!,
      (3 * a + b - (a + b)) / 2,
      a ** (b + 2) / a ** b,
      grid.find((x) => x * x - (2 * a + b) * x + a * n === 0)!,
    ],
    geometry: [
      (a / 2) * (2 * b),
      (2 * a * b) / 2,
      Math.hypot(3 * a, 4 * a),
      (b / (2 * Math.PI)) * 2 * Math.PI * a,
      (a * b) / b,
      2 * a * Math.cos((Math.PI * (b % 2 ? 120 : 60)) / 180),
    ],
    functions: [
      Math.sqrt(a + b * b - a),
      (2 + a * b - 2) / b,
      Math.max(...grid.map((i) => a - (b - i) ** 2)),
      (3 + a) * b,
      range(b).reduce((x) => x * 2, a),
      Math.log(a ** b) / Math.log(a),
    ],
    derivatives: [
      derivative((x) => x * x, a),
      b * a + 1,
      ((a + b) ** 2 - a ** 2) / b,
      derivative((x) => a * x ** 3 + 4, b),
      derivative((x) => (a * x + 1) ** 2, b),
      minAt(20, (x) => x * x - 2 * a * x + b),
    ],
    integrals: [
      sum(2, (i) => a * i * b * b),
      b + integral((x) => 2 * a * x, 2),
      integral((x) => a * x * x, b),
      integral((x) => 2 * x * (x * x + a), b),
      sum(80, (i) => a / b ** i),
      1 + h * (1 + h / 2),
    ],
    linear: [
      Math.sqrt(dot([a, -b, 2], [a, -b, 2])),
      dot([a, b], [3, -2]),
      dot([a, -1], [b, 4]),
      a * (b - (3 * 2) / a),
      n - b,
      range(b).reduce((x) => x * a, 1),
    ],
    probability: [
      1 - b / n,
      1 - a / n,
      (2 * a * 0.5) / (2 * a * 0.5 + b),
      (a * b) / b,
      oneHead.length / binary.length,
      (a * b) / Math.sqrt(b * b),
    ],
    logic: [
      binary.length,
      n - b,
      new Set([...range(a + 2), ...range(b + 2).map((i) => i + a)]).size,
      (2 * a + 1 + 2 * b + 1) / 2,
      sum(n, (i) => i + 1),
      b * (a + 2) - a * b,
    ],
    graphs: [
      sum(a, () => sum(b, () => 3)),
      sum(n, (i) => range(n).filter((j) => i < j).length),
      sum(2 * n, () => b) / 2,
      n - b,
      range(n + 1).filter((i) => i > b).length,
      Math.min(n + 3, a + b),
    ],
    algorithms: [
      sum(a, () => b) + 3,
      Math.max(...range(100).map((i) => (a * (i + 1) + b) / (i + 1))),
      Math.log2(2 ** n),
      recurrence(2 ** b),
      copies(2 ** b),
      routes(a, 2),
    ],
    numerical: [
      100 * ((100 * a + a * b) / (100 * a) - 1),
      range(b).reduce((x) => x / 2, a * 2 ** b),
      b - (b * b - a) / (2 * b),
      (a + a + 2 * b) / 2,
      (2 + 2 * a * b - 2) / (b - -b),
      ((a + b) * 2) / 2 + ((b + a + 2) * 2) / 2,
    ],
    data: [
      observations.sort((x, y) => x - y)[2],
      (-a * -b + a * b) / 2,
      a * b + 3 + b - b * a,
      dot([-a, b], [-a, b]) / 2,
      1 - b / n,
      n / (n + b),
    ],
    complex: [
      dot([a, 2], [b, -1]),
      Math.hypot(a, -b) ** 2,
      Math.sqrt(a * a + b * b),
      a * Math.cos(Math.PI / 2) - b * Math.sin(Math.PI / 2),
      (((2 * Math.PI) / n) * 180) / Math.PI,
      Math.abs(n + b * Math.cos(Math.PI)),
    ],
    fields: [
      Math.sqrt(n * n),
      derivative((x) => x * x * b + b ** 3, a),
      dot([a, b], [0.6, 0.8]),
      10 + dot([a, b], [0.1, -0.2]),
      integral((x) => integral(() => 2 * x, b), a),
      derivative((x) => a * x - 1, 0) + derivative((y) => 1 + b * y, 0),
    ],
    dynamics: [
      b + integral(() => a, 3),
      a * 2 ** b * Math.exp(-Math.log(2) * b),
      grid.find((y) => y > 0 && a * y * (b - y) === 0)!,
      a + 0.1 * (-b * a),
      Math.sqrt(k / b),
      Math.sqrt(4 * b * k),
    ],
    signals: [
      (2 * b * Math.PI) / (2 * Math.PI),
      Math.abs(n - (2 * a + b)),
      2 * sinusoidAverage((t) => (a * Math.cos(t) + b * Math.cos(2 * t)) * Math.cos(t)),
      2 * sinusoidAverage((t) => a + b * Math.sin(3 * t)),
      (10 * a * b) / (10 * a),
      dot([a, b], [0.75, 0.25]),
    ],
    control: [
      a - a * Math.exp(-b / b),
      b / (2 + a),
      range(15)
        .map((x) => -x)
        .find((x) => x + a === 0)!,
      grid.find((e) => e + a * e === b * (a + 1))!,
      dot([a, 2], [3, b]),
      range(100).reduce((x) => x / 2 + n, 0),
    ],
    optimization: [
      Math.max(...range(b + 1).map((x) => (a + 1) * x + (b - x))),
      Q(1, 0) + Q(-1, 0),
      xx * yy - xy ** 2,
      a - 0.1 * derivative((x) => b * x * x, a),
      minAt(2 * n + 1, (x) => x * x + (2 * n - x) ** 2),
      minAt(80, (w) => (w - a * (b + 1)) ** 2 + b * w * w),
    ],
    stochastic: [
      sum(2 * a, () => 0.75 - 0.25),
      0.5 * (1 - h) + 0.5 * (b / 10),
      steady,
      sum(800, (i) => (1 - 1 / n) ** i),
      b * a,
      poissonVariance(a * b),
    ],
  }
}
for (const c of chapters) {
  test(c.title + ' · check each numerical key against a reference computation', () => {
    for (let a = 2; a <= 9; a++)
      for (let b = 2; b <= 6; b++) {
        const values = answers(a, b)[c.id]
        assert.equal(values.length, c.lessons.length)
        c.lessons.forEach((l, i) => {
          const [prompt, actual] = l.problem(a, b)
          const expected = values[i]
          assert.ok(
            Math.abs(actual - expected) < 1e-6,
            l.id + ' ' + prompt + ' Found ' + actual + ', expected ' + expected,
          )
        })
      }
  })
}
