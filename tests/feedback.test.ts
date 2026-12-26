import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chapters, lessons } from '../src/content/catalog.ts'
import { choices } from '../src/lib/answers.ts'

test('every distractor retains its own cue in every presentation order', async () => {
  const all = new Set<string>()
  for (const c of chapters) {
    const hints: Record<string, Record<string, string>> = (
      await import('../src/feedback/' + c.id + '.ts')
    ).default
    assert.deepEqual(Object.keys(hints).sort(), c.lessons.map((l) => l.id).sort())
    for (const l of c.lessons) {
      const [, right, a, b] = l.check
      const feedback = hints[l.id]
      assert.deepEqual(Object.keys(feedback).sort(), [a, b].sort(), l.id)
      for (const message of Object.values(feedback)) {
        assert.ok(message.length > 35 && message.length < 260, l.id)
        all.add(message)
      }
      for (let i = 0; i < 40; i++) {
        const options = choices(l.id, [right, a, b], i)
        assert.deepEqual(
          options.filter((x) => !feedback[x]),
          [right],
          l.id,
        )
      }
    }
  }
  assert.equal(all.size, lessons.length * 2)
})
