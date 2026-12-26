import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { chapters } from '../src/content/catalog.ts'
import { films } from '../src/content/films.ts'
import { experiments, guide } from '../src/labs/index.ts'
import { initial, Diagram } from '../src/labs/plot.tsx'
import { newtonSteps, logicValue, bestRoute } from '../src/labs/computing.tsx'
import { binomial } from '../src/labs/fundamentals.tsx'
import { chain, alias, spring } from '../src/labs/systems.tsx'
import { descent, gradient } from '../src/labs/surfaces.tsx'

for (const c of chapters)
  test('lab · ' + c.id + ' · boundaries, scenes and four video states', () => {
    assert.ok(guide[c.id].length > 60)
    const exp = experiments[c.id]
    const defaults = initial(exp)
    const cues = films[c.id]
    assert.equal(cues.length, 4)
    const edges = exp.knobs.flatMap(([name, lo, hi], i) =>
      [lo, hi].map((x) => defaults.map((v, j) => (i === j ? x : v))),
    )
    for (const values of [defaults, ...edges, ...cues.map((c) => c[1])]) {
      assert.equal(values.length, defaults.length)
      values.forEach((v, i) => {
        const [name, lo, hi, d] = exp.knobs[i]
        assert.ok(v >= lo && v <= hi, name + ' ' + v)
        assert.ok(Math.abs((v - lo) / d - Math.round((v - lo) / d)) < 1e-6)
      })
      const scene = exp.draw(values)
      const svg = renderToStaticMarkup(createElement(Diagram, { scene, title: c.labTitle }))
      assert.ok(svg.length > 300)
      assert.doesNotMatch(svg, /NaN|Infinity|undefined/)
    }
  })
test('truth tables agree and cheapest path differs from fewest hops', () => {
  for (const p of [0, 1]) for (const q of [0, 1]) assert.equal(logicValue(p, q, 3), logicValue(p, q, 4))
  assert.deepEqual(bestRoute(6, 2, 1, 9), { nodes: 'ABCD', cost: 5 })
  assert.equal(bestRoute(6, 2, 7, 9).cost, 7)
})
test('binomial mass, spring limits, alias and chain conservation', () => {
  for (const p of [0, 0.1, 0.5, 0.75, 1]) {
    let mass = 0,
      mean = 0
    for (let i = 0; i <= 30; i++) {
      const prob = binomial(30, i, p)
      mass += prob
      mean += i * prob
    }
    assert.ok(Math.abs(mass - 1) < 1e-10 && Math.abs(mean - p * 30) < 1e-10)
  }
  for (const z of [0, 0.3, 1, 2]) assert.ok(Math.abs(spring(0, z, 2) - 1) < 1e-10)
  assert.equal(alias(7, 10), 3)
  assert.equal(alias(7, 20), 7)
  assert.ok(Math.abs(chain(0.3, 0.2, 1, 60)[60] - 0.4) < 1e-9)
  assert.deepEqual(chain(1, 1, 1, 4), [1, 0, 1, 0, 1])
})
test('Newton steps, critical points and convergence threshold', () => {
  assert.ok(Math.abs(newtonSteps(3, 2, 6).at(-1)! - Math.sqrt(2)) < 1e-10)
  assert.deepEqual(gradient(0, 1, 1), [1, -1])
  assert.ok(Math.abs(descent(0.2, 10).at(-1)![1]) < 0.001)
  assert.ok(Math.abs(descent(0.75, 10).at(-1)![1]) > 1)
})
test('a rare binomial event is distinct from an impossible count', () => {
  const chance = (n: number, k: number) =>
    Number(experiments.probability.draw([n, 0.01, k]).readings[0][1])
  assert.equal(chance(30, 30), 1e-60)
  assert.equal(chance(29, 30), 0)
})
