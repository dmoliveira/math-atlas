import test from 'node:test'
import assert from 'node:assert/strict'
import { readings } from '../src/notation/index.ts'
import { highlightedFormula } from '../src/notation/render.ts'
import { highlight } from '../src/notation/read.ts'
import { formula } from '../src/lib/formula.ts'
import { lessons, chapters } from '../src/content/catalog.ts'

test('one explanation per formula and no ambiguous partial replacements', () => {
  assert.deepEqual(
    Object.keys(readings),
    lessons.map((l) => l.id),
  )
  assert.equal(highlight('x + x', 'x'), 'x + x')
  assert.equal(highlight('f(x)', 'y'), 'f(x)')
  assert.equal(highlightedFormula('x^2', '<img>'), formula('x^2'))
  const texts = Object.values(readings).flatMap((r) => [r.example, ...r.parts.map((p) => p.words)])
  assert.equal(new Set(texts).size, lessons.length * 3)
  for (const v of texts) {
    assert.ok(v.length > 42, v)
    assert.doesNotMatch(v, /NaN|\[object Object\]|TODO/)
  }
})
for (const c of chapters)
  test(c.id + ': underline the exact selections and preserve the original MathML', () => {
    for (const { id, formula: tex } of c.lessons) {
      const r = readings[id]
      assert.equal(r.parts.length, 2)
      assert.notEqual(r.parts[0].mark, r.parts[1].mark)
      const base = formula(tex)
      const math = (s: string) => s.match(/<math[\s\S]*?<\/math>/g)
      assert.equal(math(base)?.length, 1)
      assert.equal(highlightedFormula(tex), base)
      for (const { mark } of r.parts) {
        assert.notEqual(highlight(tex, mark), tex, id + ' ' + mark)
        const annotated = highlightedFormula(tex, mark)
        assert.deepEqual(math(annotated), math(base))
        assert.equal(annotated.match(/class="underline-line"/g)?.length, 1, id + ' ' + mark)
        assert.doesNotMatch(annotated, /katex-error|<script|href=|NaN/)
      }
    }
  })
