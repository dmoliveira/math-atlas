import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readdirSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { chapters, getChapter } from '../src/content/catalog.ts'
import type { ChapterGuides } from '../src/guides/paper.tsx'

const titles = new Set<string>()
const guides = readdirSync('src/guides').filter((name) => name !== 'paper.tsx' && name.endsWith('.tsx'))
test('each chapter ships a complete guide', () => {
  assert.deepEqual([...guides].sort(), chapters.map((c) => c.id + '.tsx').sort())
})
for (const filename of guides) {
  const c = getChapter(filename.slice(0, -4))!
  const entries: ChapterGuides = (await import('../src/guides/' + filename)).default
  test(c.title + ' · one model and challenge per lesson, with valid values across the dial', () => {
    assert.deepEqual(
      Object.keys(entries),
      c.lessons.map((l) => l.id),
    )
    for (const [id, g] of Object.entries(entries)) {
      assert.ok(g.title && !titles.has(g.title), g.title)
      titles.add(g.title)
      const [label, min, max, step, start, labels] = g.dial
      assert.ok(label && max > min && step > 0 && start >= min && start <= max, id)
      const steps = Math.round((max - min) / step)
      if (labels) assert.equal(labels.length, steps + 1, id)
      const views = new Set<string>(),
        texts = new Set<string>()
      for (let i = 0; i <= steps; i++) {
        const value = Number((min + step * i).toFixed(6))
        const { art, result, notice } = g.draw(value)
        const markup = renderToStaticMarkup(art)
        assert.ok(result && notice && markup.length > 30, id)
        assert.doesNotMatch(markup, /NaN|undefined|Infinity|(?:width|height|r)="-/, id + ' ' + value)
        assert.doesNotMatch(result + notice, /NaN|\bundefined\s*[×·=]|Infinity/, id)
        views.add(markup)
        texts.add(result + notice)
      }
      assert.ok(views.size >= 2 && texts.size >= 2, id + ' should respond both visually and in words')
      assert.ok(g.start.length > 70 && g.principle.length > 65 && g.caution.length > 35, id)
      assert.ok(
        g.challenge.length > 50 && g.hint.length > 15 && g.solution.every((x) => x.length > 15),
        id,
      )
    }
  })
}
