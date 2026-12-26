import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { chapters } from '../src/content/catalog.ts'
import type { ChapterGuides } from '../src/guides/paper.tsx'

type Script = [value: number, text: string][]
type Timing = { script: string; times: number[] }
const seen = new Set<string>()
for (const c of chapters) {
  const guides: ChapterGuides = (await import('../src/guides/' + c.id + '.tsx')).default
  const file = c.id + '.json'
  const scripts: Record<string, Script> = JSON.parse(readFileSync('src/tours/' + file, 'utf8'))
  test(c.title + ' · three distinct, selectable figure stops per lesson', () => {
    assert.deepEqual(
      Object.keys(scripts),
      c.lessons.map((l) => l.id),
    )
    for (const [id, steps] of Object.entries(scripts)) {
      const [, min, max, step] = guides[id].dial
      assert.equal(steps.length, 3, id)
      assert.equal(new Set(steps.map(([v]) => v)).size, 3, id)
      for (const [v, text] of steps) {
        const index = (v - min) / step
        assert.ok(v >= min && v <= max && Math.abs(index - Math.round(index)) < 1e-6, id + ' ' + v)
        assert.ok(text.length > 25 && text.length <= 195 && !seen.has(text), id + ' ' + text)
        seen.add(text)
      }
    }
  })
  const timing = 'src/tours/timing/' + file
  if (existsSync(timing))
    test(c.title + ' · audio agrees with captions and cue boundaries', () => {
      const cues: Record<string, Timing> = JSON.parse(readFileSync(timing, 'utf8'))
      assert.deepEqual(Object.keys(cues), Object.keys(scripts))
      for (const [id, { script, times }] of Object.entries(cues)) {
        assert.equal(
          createHash('sha256')
            .update(scripts[id].map((s) => s[1]).join('\n'))
            .digest('hex'),
          script,
          id,
        )
        assert.equal(times.length, 4, id)
        assert.equal(times[0], 0, id)
        for (let i = 1; i < 4; i++)
          assert.ok(times[i] - times[i - 1] > 1 && times[i] - times[i - 1] < 26, id)
        const bytes = statSync('public/tours/' + id + '.mp3').size
        assert.ok(Math.abs(bytes / 8000 - times[3]) < 0.25, id + ' duration drift')
      }
    })
}
