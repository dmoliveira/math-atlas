import assert from 'node:assert/strict'
import { test } from 'node:test'
import { chapters } from '../src/content/catalog.ts'
import type { Investigation } from '../src/investigations/model.ts'
import { grade } from '../src/lib/answers.ts'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
const mean = (values: number[]) => sum(values) / values.length
const degrees = (radians: number) => (radians * 180) / Math.PI
const radians = (angle: number) => (angle * Math.PI) / 180
const area = (x: number, fence: number) => x * (fence - 2 * x)
const slope = (f: (x: number) => number, x: number) => (f(x + 0.001) - f(x - 0.001)) / 0.002
const volume = (t: number) => 5 + t ** 3 / 3 - t ** 2
const flow = (t: number) => t * (t - 2)
const errors = (targets: number[], predicted: number[]) =>
  mean(targets.map((y, i) => (y - predicted[i]) ** 2))
const inputs = range(16).map((n) => ({
  pass: !!(n & 8),
  escort: !!(n & 4),
  trained: !!(n & 2),
  drill: !!(n & 1),
}))
const admitted = inputs.filter(
  ({ pass, escort, trained, drill }) => pass && (escort || trained) && !drill,
)
const plate = (x: number, y: number) => 20 + x ** 2 - y ** 2
const voltage = (t: number) => Math.cos(6 * Math.PI * t) + Math.cos(26 * Math.PI * t)
const angle = (2 * Math.PI * 13) / 32
const loss = (x: number, y: number) => (x - 3) ** 2 + (y - 1) ** 2
const penalised = (x: number) => loss(x, 6 - x) + 6 * (x - 3) ** 2
const expectedAtA = (n: number) => range(n).reduce((a) => 0.7 * a + 0.2 * (100 - a), 100)

// Recompute from the problem data in lesson order, independently of the answer keys.
const expected: Record<string, number[]> = {
  numbers: [
    1.25 * 1000,
    6 * 2 * 1250,
    16.2 - 17.5,
    1.2 / 16.2,
    (16.2 * 1000) / (6 * 2),
    Math.ceil(17.5 / (1 - 0.1)),
  ],
  algebra: [
    8 + 3 * 4 - (20 + 4),
    (20 - 8) / (3 - 1),
    range(24).filter((h) => 8 + 3 * h < 24 + h).length - 1,
    23 - (3 * (29 - 23)) / (9 - 3),
    512 * (3 / 4) ** 3,
    range(20).find((h) => 8 + h ** 2 === 20 + h)!,
  ],
  geometry: [
    1.5 + (7 * 30) / 10,
    (10 * 3 * 7 * 3) / 2,
    Math.hypot(30, 21),
    2 * Math.PI * 18 * (35 / 360),
    30 * (Math.tan(radians(36)) - Math.tan(radians(35))),
    (35 + 180) % 360,
  ],
  functions: [
    range(10).find((d) => Math.abs(100 + 20 * d - 100 * 1.2 ** d) > 0.01)!,
    (172.8 - 120) / (3 - 1),
    100 + (6 - 2) * 20 + 5,
    (140 + 20) * 1.2 - (140 * 1.2 + 20),
    144 * 1.2 ** (5 - 2),
    Math.ceil(Math.log(250 / 100) / Math.log(1.2)),
  ],
  derivatives: [
    slope((x) => area(x, 60), 12),
    area(12, 60),
    (area(13, 60) - area(11, 60)) / 2,
    slope((x) => area(x, 60), 18),
    slope((t) => area(12 + t / 2, 60), 2),
    Math.max(...range(41).map((x) => area(x, 80))),
  ],
  integrals: [
    sum(range(4).map((i) => flow(i + 0.5))),
    volume(1),
    volume(0) - volume(2) + (volume(4) - volume(2)),
    volume(0) - volume(2),
    2 / 3 + 1 / 3 + 1 / 6,
    volume(2.3) - (11 / 3 + (2.3 - 2) ** 2),
  ],
  linear: [
    Math.hypot(7 - 2, 8 - 1),
    degrees(Math.atan2(2, 1) - Math.atan2(1, 2)),
    2 + 2 * 3 - (2 / 2 + 2 * 3),
    27 / (2 * 2 - 1 * 1),
    (2 * 7 - 8) / (2 * 2 - 1),
    (7 + 8) / (2 * 3),
  ],
  probability: [
    1000 - 20 - 49,
    (100 * (20 - 18)) / (1000 - 18 - 49),
    (0.04 * 0.9) / (0.04 * 0.9 + 0.96 * 0.05),
    (18 + 49) * 3 + (20 - 18) * 100,
    1 - (1 - 0.067) ** 10,
    Math.sqrt(1000 * 0.067 * 0.933) / 10,
  ],
  logic: [
    inputs.length - admitted.length,
    admitted.filter(({ trained }) => !trained).length,
    24 + 15 - 9 - 5,
    inputs.filter(({ pass, trained, drill }) => drill && pass && trained).length,
    admitted.length * 2 ** 3,
    31 - 12,
  ],
  graphs: [
    1 + 2 + 2 * 1,
    (6 * 5) / 2,
    sum([3, 2, 2, 3]) / 2,
    Math.min(2 + 1 + 2, 2 + 5 + 2, 2 + 1 + 6),
    ['ABD', 'ACD', 'ABCD', 'ACBD'].filter((route) => route.length === 3).length,
    Math.min(2 + 6, 5 + 2, 9),
  ],
  algorithms: [
    1 + 1024 + 1024,
    1024 * 2 ** 4,
    Math.floor(Math.log2(1024)) + 1,
    1024 * Math.log2(1024),
    sum(range(11).map((i) => 2 ** i)),
    Math.min(6 * 2, 4 + 3 * 2, 2 * 4, 5 + 2 * 2),
  ],
  numerical: [
    (100 * (1.75 - Math.sqrt(3))) / Math.sqrt(3),
    (1.625 + 1.75) / 2,
    (1.75 + 3 / 1.75) / 2,
    1.5 + (0.75 * (2 - 1.5)) / (1 + 0.75),
    ((1.75 + 0.25) ** 2 - (1.75 - 0.25) ** 2) / 0.5,
    (0.5 / 2) * (-2 + 2 * -0.75 + 1),
  ],
  data: [
    errors([1, 3, 5], [3, 3, 3]),
    4 / 3 / Math.sqrt((2 / 3) * (8 / 3)),
    3 - 2 * 1,
    errors([8, 8], [3, 3]) - errors([8, 8], [7, 9]),
    [7, 9].filter((n) => n >= 8).length / 2,
    2 ** 2 + 5 ** 2 - (2 + 2 * 5) ** 2 / 5,
  ],
  complex: [
    2 * 1 + -1 * -1,
    (1 * 1 - 3 * -1) / 2,
    degrees(Math.atan2(3, 1)),
    Math.sqrt(2) ** 2 * Math.sin(2 * (Math.PI / 4)),
    Math.hypot(1, 1) ** 8,
    Math.hypot(1 + 2, 3 - 3),
  ],
  fields: [
    Math.sqrt(20 + 1 - 20.75),
    slope((y) => plate(0.25, y), 0.75),
    (3 - 4) / Math.hypot(3, 4),
    plate(0.7, 0.6) - (plate(0.5, 0.5) + 0.2 - 0.1),
    20 + (2 / 3 - (2 * 0.5 ** 3 * 2) / 3) / 2,
    -2 * 1 * 2,
  ],
  dynamics: [
    (-(80 - 20) * Math.log(2)) / 10,
    10 * Math.log2((80 - 20) / (32 - 20)),
    20 + (12 - 20) / 2 ** 3,
    60 / 4 - 60 * (1 - Math.log(2)) ** 2,
    Math.hypot(4, -9 / 3),
    4 * Math.exp((-2 * Math.PI) / Math.sqrt(9 - 1)),
  ],
  signals: [
    1000 / (4 * 13),
    24 - 13,
    Math.cos(Math.PI / 3) / 2,
    Math.hypot(1.5, 2),
    sum(range(32).map((i) => voltage(i / 32) * Math.cos(angle * i))),
    Math.hypot(1 - Math.cos(angle), Math.sin(angle)),
  ],
  control: [
    -Math.log(1 - 0.6 / 0.8) / 5,
    0.8 / 2 - 0.55 / (2 + 5),
    1 / 0.125 - 1,
    1 / 0.05 - 1,
    1 / 4,
    range(3).reduce((y) => y + 0.3 * (4 * (1 - y) - y), 0),
  ],
  optimization: [
    loss(2.5, 3.5) - loss(3, 3),
    mean([loss(1, 5), loss(5, 1)]) - loss(3, 3),
    2 * (1 + Math.SQRT2 ** 2),
    range(2).reduce((x) => x - (3 / 8) * slope((t) => loss(t, 6 - t), x), 2),
    loss(4.25, 2.25) - loss(4, 2),
    3 - slope(penalised, 3) / (slope(penalised, 4) - slope(penalised, 3)),
  ],
  stochastic: [
    10 * (0.6 * (1 - 0.2) ** 2 + 0.4 * (-1 - 0.2) ** 2),
    expectedAtA(3),
    range(20).find((n) => Math.abs(expectedAtA(n) - 40) <= 1)!,
    0.8 ** 2 - 0.8 ** 3,
    Math.sqrt((100 * 0.55 * (1 - 0.55)) / 100),
    1 - (1 + 2 + 2 ** 2 / 2) / Math.exp(2),
  ],
}

test('each lesson has an investigation with distinct choices, worked steps and a checked answer', async () => {
  for (const chapter of chapters) {
    const study: Investigation = (await import('../src/investigations/' + chapter.id + '.ts')).default
    assert.deepEqual(Object.keys(study.stages).sort(), chapter.lessons.map(({ id }) => id).sort())
    assert.equal(expected[chapter.id].length, chapter.lessons.length)
    assert.ok(study.introduction && study.conclusion[2] && study.conclusion[3].length >= 2, chapter.id)
    for (const [i, { id }] of chapter.lessons.entries()) {
      const { idea, decision, task } = study.stages[id]
      const [prompt, ...options] = decision
      assert.ok(idea && prompt && task[2] && task[3].length >= 2, id)
      assert.equal(new Set(options.map(([choice]) => choice)).size, 3, id)
      assert.ok(
        options.every(([choice, feedback]) => choice && feedback),
        id,
      )
      const answer = expected[chapter.id][i]
      assert.ok(Math.abs(task[4] - answer) < 1e-6, id)
      assert.equal(grade(answer.toFixed(3), task[4]), 'correct', id)
    }
  }
})
