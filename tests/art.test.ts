import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { chapters } from '../src/content/catalog.ts'
import TopicArt from '../src/art/TopicArt.tsx'
test('every topic has a distinct, locally drawn plate', () => {
  const designs = chapters.map((c) => {
    const svg = renderToStaticMarkup(createElement(TopicArt, { id: c.id }))
    assert.match(svg, /viewBox="0 0 400 142"/)
    assert.doesNotMatch(svg, /NaN|undefined|Infinity|<image|<script/)
    return svg.slice(svg.indexOf('<g stroke-linecap'))
  })
  assert.equal(new Set(designs).size, chapters.length)
})

test('the Poisson tail is a rare outcome, never an exact zero for positive rate', async () => {
  const { default: models } = await import('../src/guides/stochastic.tsx')
  const html = renderToStaticMarkup(models.poisson.draw(3).art)
  assert.match(html, /&lt;\.01/)
})

test('project scenes are local, distinct and safe for embedding in the print edition', async () => {
  const { default: Art } = await import('../src/art/ProjectArt.tsx')
  const designs = chapters.map((c) => {
    const svg = renderToStaticMarkup(createElement(Art, { id: c.id }))
    assert.match(svg, /viewBox="0 0 400 210"/)
    assert.doesNotMatch(svg, /NaN|undefined|Infinity|<image|<script/)
    const scene = svg.slice(svg.indexOf('<g stroke='))
    assert.ok(scene.length > 420, c.id)
    return scene
  })
  assert.equal(new Set(designs).size, chapters.length)
})
