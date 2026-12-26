import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chapters } from '../src/content/catalog.ts'
import { variant } from '../src/content/model.ts'
import { printedAnswer, sheetNumber, versions, worksheet } from '../src/lib/worksheet.ts'

test('a stable set link selects only a numbered edition within the cycle', () => {
  assert.equal(sheetNumber(undefined), 1)
  for (let i = 1; i <= versions; i++) assert.equal(sheetNumber(String(i)), i)
  for (const bad of ['', '1.5', '+1', '00', '0', '-3', '41', '2e1', 'NaN', 'null', 'abc'])
    assert.equal(sheetNumber(bad), null)
})
test('each topic cycles through all calculation seeds and all six extension lessons', () => {
  for (const c of chapters) {
    const series = Array.from({ length: versions }, (_, i) => worksheet(c, i + 1))
    assert.deepEqual(new Set(series.map((p) => p.stretch)), new Set(c.lessons))
    c.lessons.forEach((l, i) => {
      const exams = series.map((p) => JSON.stringify(p.rows[i].exercise)).sort()
      const expected = Array.from({ length: versions }, (_, v) => JSON.stringify(variant(l, v))).sort()
      assert.deepEqual(exams, expected, l.id)
      assert.ok(new Set(exams).size > 1, l.id)
    })
  }
})

test('the printed key uses the stated rounding convention and indicates approximation', () => {
  assert.equal(printedAnswer(7 / 12), '≈ 0.583')
  assert.equal(printedAnswer(1 / 8), '0.125')
  assert.equal(printedAnswer(-3.25), '−3.25')
  assert.equal(printedAnswer(0.1 + 0.2), '0.3')
})
