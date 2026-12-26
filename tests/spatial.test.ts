import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { getLesson, parent } from '../src/content/catalog.ts'
import type { ChapterGuides, Motion } from '../src/guides/paper.tsx'
import { fresh, restore, validSave } from '../src/lib/progress.ts'
import { camera, type View, type XYZ } from '../src/spatial/camera.tsx'
import { models, modelLink } from '../src/spatial/catalog.ts'
import { Stage, drawings } from '../src/spatial/render.tsx'
import { allowed, parseView, turn } from '../src/spatial/settings.ts'

// Evaluate the quantities independently of the projected coordinates.
const expected: Record<string, (v: number) => number> = {
  fractions: () => 2 / 3,
  measurement: () => 18,
  'unit-circle': (v) => v / 360,
  riemann: (n) => (8 * (n - 1) * (2 * n - 1)) / (6 * n * n),
  determinants: (h) => 3 * h,
  'sample-spaces': (n) => (6 - Math.abs(7 - n)) / 36,
  'breadth-first': (n) => [1, 2, 3, 1][n],
  'cost-models': (n) => (n * (n + 1)) / 2,
  'least-squares': (m) => 4 + 10 * (m - 1) ** 2,
  'tangent-plane': (h) => (h * h) / 2,
  'double-integrals': (n) => 2 / 3 - 1 / (6 * n * n),
  hessian: (a) => 4 * a,
}
test('the model library, saved study schema and scene catalogue agree', () => {
  const ids = models.map((m) => m.id)
  assert.equal(new Set(ids).size, 12)
  assert.deepEqual(ids, Object.keys(drawings))
  assert.deepEqual(ids, Object.keys(expected))
  const saved = ids.map((id) => 'model/' + id)
  assert.deepEqual(restore(JSON.stringify({ ...fresh(), saved })).saved, saved)
  for (const invalid of ['model/nope', 'model/fractions/v=3', 'model/', 'model/toString'])
    assert.equal(validSave(invalid), false)
})
test('bad shared views cannot produce out-of-domain inputs or malformed rotations', () => {
  const dial: Motion = ['h', -1, 1, 0.05, -0.5]
  const preset: View = [20, 31]
  for (const param of [
    undefined,
    '',
    'x=0',
    'v=0,1',
    'v=0.001',
    'v=1.1',
    'v=0,181,90',
    'v=0,0,91',
    'v=0,-1,-1',
    'v=0,2.5,3',
    'v=0,1,0,0',
    'v=NaN',
    'v=,0,0',
    'v=1,,2',
    'v=0,Infinity,40',
    'v=1e10',
    'v=-9',
    'v=0,0,0x7',
  ]) {
    assert.deepEqual(parseView(param, dial, preset), [-0.5, 20, 31], param)
  }
  assert.deepEqual(parseView('v=0.4,-180,0', dial, preset), [0.4, -180, 0])
  assert.deepEqual(parseView('v=-0.05,180,90', dial, preset), [-0.05, 180, 90])
  assert.deepEqual(parseView('v=0.30000000000000004', dial, preset), [0.3, ...preset])
  assert.deepEqual([turn(179), turn(180), turn(-181), turn(-720), turn(725)], [179, -180, 179, 0, 5])
})
test('the orthographic camera fits every corner and turns on the vertical axis', () => {
  const corners: XYZ[] = []
  for (const x of [-2, 2]) for (const y of [-3, 3]) for (const z of [-1, 4]) corners.push([x, y, z])
  for (let yaw = -180; yaw <= 180; yaw += 9)
    for (let tilt = 0; tilt <= 90; tilt += 5) {
      const p = camera([yaw, tilt], [2, 3, -1, 4])
      for (const v of corners) {
        const [x, y] = p.xy(v)
        assert.ok(x > 41 && x < 599 && y > 37 && y < 363)
      }
    }
  const above = camera([0, 90], [2, 3, -1, 4])
  const front = camera([0, 0], [2, 3, -1, 4])
  assert.ok(Math.abs(above.xy([1, 0, 4])[1] - above.xy([1, 0, -1])[1]) < 1e-9)
  assert.deepEqual(front.xy([1, -2, 3]), front.xy([1, 2, 3]))
})
for (const m of models)
  test(m.id + ' agrees with its mathematical model across the entire lesson dial', async () => {
    const lesson = getLesson(m.id)!
    const guides: ChapterGuides = (await import('../src/guides/' + parent(lesson).id + '.tsx')).default
    const { dial } = guides[m.id]
    const [, min, max, step] = dial
    for (const v of m.values) assert.equal(allowed(v, dial), true)
    assert.equal(new Set(m.values).size, 3)
    const draw = drawings[m.id]
    for (let i = 0; i <= Math.round((max - min) / step); i++) {
      const v = Number((min + step * i).toFixed(6))
      const { metric, caption } = draw(v, m.view)
      assert.ok(Math.abs(metric - expected[m.id](v)) < 1e-9, m.id + ' at ' + v + ' gives ' + metric)
      assert.doesNotMatch(caption, /NaN|Infinity|undefined/)
      assert.deepEqual(parseView(modelLink(m.id, v).split('/').at(-1), dial, m.view), [v, ...m.view])
      assert.deepEqual(parseView(modelLink(m.id, v, [-36, 42]).split('/').at(-1), dial, m.view), [
        v,
        -36,
        42,
      ])
    }
    for (const v of [min, dial[4], max]) {
      const angles: View[] = [m.view, [0, 0], [0, 90], [167, 34]]
      const outputs = angles.map((view) => {
        const { drawing, metric } = draw(v, view)
        assert.ok(Math.abs(metric - expected[m.id](v)) < 1e-9)
        const svg = renderToStaticMarkup(createElement(Stage, { drawing }))
        assert.doesNotMatch(svg, /NaN|Infinity|undefined|<script|href=/)
        for (const [, ps] of svg.matchAll(/points="([^"]+)"/g)) {
          for (const pair of ps.split(' ')) {
            const [x, y] = pair.split(',').map(Number)
            assert.ok(x >= 0 && x <= 640 && y >= 0 && y <= 400, m.id + ' ' + v + ' ' + view + ' ' + pair)
          }
        }
        return svg
      })
      assert.equal(new Set(outputs).size, angles.length)
    }
  })
