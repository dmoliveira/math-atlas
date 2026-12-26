import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readdirSync } from 'node:fs'
import { chapters } from '../src/content/catalog.ts'
import type { ChapterTasks } from '../src/applications/task.ts'
import { grade } from '../src/lib/answers.ts'

const indices = (n: number) => Array.from({ length: n }, (_, i) => i)
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0)
const mean = (a: number[]) => sum(a) / a.length
const bools = indices(16).map((i) => [1, 2, 4, 8].map((n) => !!(i & n)))
const area = (x: number) => x * (60 - 2 * x)
const fence = (x: number) => x * (48 - 2 * x)
const minimize = (xs: number[], f: (x: number) => number) => xs.reduce((a, b) => (f(a) <= f(b) ? a : b))
const loss = (x: number, y: number) => (x - 3) ** 2 + (y - 1) ** 2
const directions = (x: number, y: number) => [2 * x + y, x + 2 * y]
const ideal = Math.sqrt(3)
const delay = Math.log(0.5) / -10
const permitted = ([p, e, t, d]: boolean[]) => p && (e || t) && !d
const count = (n: number) => n.toString(2).length
const front = (n: number): number => (n === 1 ? 1 : 2 * front(n / 2) + 1)
const angle = (35 * Math.PI) / 180
const values = [1, 3, 5]
const cosine = (f: number, t: number) => Math.cos(2 * Math.PI * f * t)
const dot = (a: number[], b: number[]) => sum(a.map((v, i) => v * b[i]))
const times = indices(128).map((i) => i / 128)
const firstMirror = indices(32).find(
  (k) => k !== 13 && indices(32).every((i) => Math.abs(cosine(k, i / 32) - cosine(13, i / 32)) < 1e-10),
)
const right = (a: number) => 0.7 * a + 0.2 * (100 - a)

// In chapter order. Use inverse checks, enumeration or direct measurements where possible.
const expected: Record<string, number[]> = {
  numbers: [1250 - 1050, 3 + 6 + 6, 14 - 18, 18 - 18 / 3, 750 / (6 / 10), 18 * 0.9 - 15],
  algebra: [
    8 + 5 * 3,
    (35 - 8) / 3,
    indices(30)
      .filter((h) => 8 + 3 * h < 29)
      .at(-1)!,
    (23 - 14) / (5 - 2),
    640 / 2 / 2 / 2,
    indices(31).find((p) => p !== 10 && p * (30 - p) === 200)!,
  ],
  geometry: [
    180 - 90 - 35,
    1.2 * 0.8 * 25,
    Math.hypot(6 + 3, 8 + 4),
    4.5 / 7.5,
    1.5 + (30 * Math.sin(angle)) / Math.cos(angle),
    40 * Math.cos(Math.PI / 3),
  ],
  functions: [
    100 + 3 * 20,
    (220 - 140) / (6 - 2),
    100 + (5 - 2) * 20,
    100 * 1.2 + 20 * 1.2,
    100 * 1.2 * 1.2 * 1.2,
    Math.log10(2) / Math.log10(1.2),
  ],
  derivatives: [
    (area(11) - area(9)) / 2,
    60 - 2 * 20,
    (area(12) - area(10)) / 2,
    (area(15) - area(13)) / 2,
    (area(10.5) - area(9.5)) / 2,
    minimize(indices(25), (x) => -fence(x)),
  ],
  integrals: [
    sum([0, -1, 0, 3]),
    5 + 3 ** 3 / 3 - 3 ** 2,
    5 + 2 ** 3 / 3 - 2 ** 2,
    Math.log1p(2 ** 2),
    sum(indices(80).map((i) => 3 * 0.6 ** i)),
    10 - 10 * 0.2 + 5 * 0.2 ** 2,
  ],
  linear: [
    Math.hypot(8 - 2, 11 - 3),
    dot(directions(1, 0), directions(0, 1)),
    directions(4, -1)[0],
    (2 * 2 - 1) * 12,
    indices(9).find((y) => indices(8).some((x) => directions(x, y).join() === '7,8'))!,
    Math.hypot(...directions(1, 1)) / Math.SQRT2,
  ],
  probability: [
    2 * 2,
    1 - 18 / 20,
    (0.9 * 0.02) / (0.9 * 0.02 + 0.05 * 0.98),
    (2000 * 67 * 3) / 1000,
    sum(
      bools
        .filter((row) => row.filter(Boolean).length === 1)
        .map((row) => row.reduce((p, x) => p * (x ? 0.05 : 0.95), 1)),
    ),
    Math.sqrt(400 * 0.1 * 0.9) / 400,
  ],
  logic: [
    bools.filter(permitted).length,
    12 - 9,
    14 + 19 - 6,
    bools.filter(([p, e, t, d]) => !d && permitted([p, e, t, d]) !== ((p && e) || t)).length,
    indices(2 ** 7).length,
    8 + 5 - 2,
  ],
  graphs: [
    3 * 4 * 2,
    indices(6).flatMap((i) => indices(6).filter((j) => j > i)).length,
    sum([4, 3, 3, 2, 2]) / 2,
    9 - 1 - 5,
    'ABDF'.length - 1,
    Math.min(9, 2 + 6, 5 + 2, 2 + 1 + 2, 5 + 1 + 6),
  ],
  algorithms: [
    128 * 25,
    2 ** 2,
    count(16),
    front(32),
    sum([1, 2, 4, 8]),
    Math.min(...indices(3).map((k) => 5 * k + 2 * (8 - 3 * k))),
  ],
  numerical: [
    (ideal - 1.73) * (ideal + 1.73),
    [1.25, 1.75].find((x) => x * x > 3)!,
    (2 + 3 / 2) / 2,
    1 + ((2 - 1) * 2) / 3,
    (1.41 - 0.61) / (2.1 - 1.9),
    0.25 * (-2 - 0.75) + 0.25 * (-0.75 + 1),
  ],
  data: [
    mean(values),
    mean(values.map((y, x) => (x - 1) * (y - 3))),
    (values[2] - values[0]) / 2,
    mean([3, 4].map((x) => (1 + 2 * x - 8) ** 2)),
    12 / (12 + 4),
    Math.sin(Math.atan2(2, 1)),
  ],
  complex: [
    2 * 0 - 1 * 1,
    -1 / (1 + 1),
    Math.hypot(1, 3),
    Math.sin(Math.PI / 6 + Math.PI / 3),
    indices(10).find((k) => k > 0 && Math.abs(cosine(k, 1 / 8) - 1) < 1e-10)!,
    Math.hypot(3, 4),
  ],
  fields: [
    Math.sqrt(0.8 ** 2),
    2 * 0.5,
    Math.hypot(1, -1),
    20 + dot([1, -1], [0.6 - 0.5, 0.3 - 0.5]),
    mean([-1, 0, 1].flatMap((x) => [-1, 0, 1].map((y) => 20 + x * x - y * y))),
    -2 + 2,
  ],
  dynamics: [
    -0.07 * (80 - 20),
    delay,
    indices(50).find((t) => -0.08 * (t - 24) === 0)!,
    20 + 60 * (1 - 0.07 * 5),
    1 / (Math.sqrt(9) / (2 * Math.PI)),
    2 * Math.sqrt(9),
  ],
  signals: [
    (2 * Math.PI) / (6 * Math.PI),
    indices(9).find((k) =>
      indices(16).every((i) => Math.abs(cosine(k, i / 16) - cosine(13, i / 16)) < 1e-10),
    )!,
    mean(times.map((t) => (cosine(3, t) + cosine(13, t)) * cosine(3, t))),
    indices(10).filter((n) => n % 2 === 1)[3] * 3,
    firstMirror!,
    dot([0.25, 0.5, 0.25], [2, -2, 2]),
  ],
  control: [
    1 / 5,
    1 / (3 + 2),
    -(1 + 4),
    1 - 4 / (1 + 4),
    dot([2, 0.5, 0.1], [0.4, 1.2, -0.5]),
    (2 + 0.5 * (-5 * 2)) / 2,
  ],
  optimization: [
    loss(3, 3),
    loss((2 + 6) / 2, 6 - (2 + 6) / 2),
    2 * 2 - 0,
    2 - 0.1 * (4 * 2 - 16),
    -2 * (4 - 3),
    minimize(indices(7), (x) => loss(x, 6 - x) + 2 * x * x),
  ],
  stochastic: [
    20 + 10 * 0.6 - 10 * 0.4,
    right(right(100)),
    indices(101).find((n) => Math.abs(right(n) - n) < 1e-12)! / 100,
    sum(indices(200).map((i) => 0.8 ** i)),
    mean([48, 59, 52, 54, 62]),
    1 / Math.exp((6 * 20) / 60),
  ],
}

test('every chapter has one set of applied problems', () => {
  const files = readdirSync('src/applications').filter((f) => f.endsWith('.ts') && f !== 'task.ts')
  assert.deepEqual(files.sort(), chapters.map((c) => c.id + '.ts').sort())
})
const prompts = new Set<string>()
for (const c of chapters) {
  const tasks: ChapterTasks = (await import('../src/applications/' + c.id + '.ts')).default
  test(c.title + ' · verify each project problem and accept rounded answers', () => {
    assert.deepEqual(
      Object.keys(tasks),
      c.lessons.map((l) => l.id),
    )
    for (const [i, l] of c.lessons.entries()) {
      const a = tasks[l.id]
      const n = expected[c.id][i]
      assert.ok(
        a.title && a.unit && a.question.length > 55 && a.hint.length >= 35 && a.solution.length >= 68,
        l.id,
      )
      assert.ok(!prompts.has(a.question))
      prompts.add(a.question)
      assert.ok(
        Number.isFinite(a.answer) && Math.abs(a.answer - n) < 1e-8,
        l.id + ' ' + n + ' vs ' + a.answer,
      )
      assert.equal(grade(n.toFixed(3), a.answer), 'correct', l.id)
      assert.equal(grade((n + 0.07).toFixed(3), a.answer), 'again', l.id)
    }
  })
}
