import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderToString } from 'katex'
import { chapters, lessons } from '../src/content/catalog.ts'
import { variant } from '../src/content/model.ts'
import { parseAnswer, grade, choices } from '../src/lib/answers.ts'

test('unique addresses with prerequisites in reading order', () => {
  const seen = new Set<string>()
  for (const c of chapters) {
    assert.equal(c.lessons.length, 6)
    for (const id of c.requires) assert.ok(seen.has(id), c.id + ' requires ' + id)
    seen.add(c.id)
  }
  assert.equal(seen.size, chapters.length)
  const ids = [...seen, ...lessons.map((l) => l.id)]
  assert.equal(new Set(ids).size, ids.length)
  for (const id of ids) assert.match(id, /^[a-z][a-z0-9-]+$/)
})
for (const c of chapters)
  test(c.title + ' · typesetting, choices and 40 variants per lesson', () => {
    for (const l of c.lessons) {
      assert.ok(l.intuition.length > 70 && l.explanation.length > 90, l.id)
      assert.ok(l.example.every(Boolean) && l.check.every(Boolean), l.id)
      assert.match(renderToString(l.formula, { strict: 'error', throwOnError: true }), /katex-mathml/)
      const options = l.check.slice(1, 4)
      assert.equal(new Set(options).size, 3, l.id)
      assert.deepEqual(choices(l.id, options).sort(), [...options].sort())
      const different = new Set<string>()
      for (let i = 0; i < 40; i++) {
        const [q, v, hint, reason] = variant(l, i)
        assert.ok(q && hint && reason && !/NaN|undefined|Infinity|¤/.test(q + hint + reason), l.id)
        assert.ok(Number.isFinite(v), l.id)
        assert.equal(grade(v.toFixed(3), v), 'correct', l.id)
        assert.equal(grade(String(v + 1), v), 'again', l.id)
        different.add(q)
      }
      assert.ok(different.size >= 4, l.id)
    }
  })
test('grades fractions and decimal numbers with an absolute tolerance', () => {
  for (const val of ['−1/4', '-0.25', '-2.5e-1', '1 / -4', '-.25']) assert.equal(parseAnswer(val), -0.25)
  for (const val of [
    '',
    '  ',
    '1/0',
    '3/0.0',
    'NaN',
    '0x10',
    'Infinity',
    '2/2/2',
    '1/1e999',
    'Math.PI',
    '1+1',
  ])
    assert.equal(parseAnswer(val), null)
  assert.equal(grade('0.667', 2 / 3), 'correct')
  assert.equal(grade('0.66', 2 / 3), 'again')
})
