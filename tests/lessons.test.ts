import test from 'node:test'
import assert from 'node:assert/strict'
import { renderToString } from 'katex'
import { chapters, getLesson } from '../src/content/catalog.ts'
import { grade } from '../src/lib/answers.ts'
import type { ChapterText } from '../src/lessons/text.ts'

const exercises = new Set<string>()
const cases = new Set<string>()
const goals = new Set<string>()

for (const chapter of chapters) {
  test(chapter.title + ' has a complete teaching sequence for every lesson', async () => {
    const texts: ChapterText = (await import('../src/lessons/' + chapter.id + '.ts')).default
    assert.deepEqual(Object.keys(texts).sort(), chapter.lessons.map((l) => l.id).sort())
    for (const { id } of chapter.lessons) {
      const text = texts[id]
      assert.ok(!goals.has(text.goal), id)
      goals.add(text.goal)
      assert.ok(!cases.has(text.example.problem), id)
      cases.add(text.example.problem)
      assert.ok(text.recall[0].endsWith('?'), id)
      assert.ok(
        text.concept.every((value) => value.trim()),
        id,
      )
      assert.ok(
        text.comparison.columns.every((value) => value.trim()),
        id,
      )
      assert.ok(text.comparison.rows.length >= 3, id)
      assert.equal(
        new Set(text.comparison.rows.map(([key]) => key)).size,
        text.comparison.rows.length,
        id,
      )
      assert.ok(
        text.comparison.rows.every((row) => row.length === 3 && row.every((cell) => cell.trim())),
        id,
      )
      assert.ok(text.example.steps.length >= 3, id)
      assert.ok(
        text.example.steps.every(([title, words]) => title.trim() && words.trim()),
        id,
      )
      const math = text.example.steps.flatMap(([, , calculation]) => (calculation ? [calculation] : []))
      assert.ok(math.length >= 1, id)
      for (const calculation of math) {
        // A doubled backslash would turn, for example, a product into a line break and the word "times".
        assert.doesNotMatch(calculation, /\\[\\][A-Za-z]/, id)
        const rendered = renderToString(calculation, { strict: 'error', throwOnError: true })
        assert.match(rendered, /katex-mathml/, id)
      }
      assert.equal(text.exercises.length, 3, id)
      assert.ok(
        text.exercises.some((exercise) => exercise[4] !== undefined),
        id,
      )
      for (const [title, question, hint, steps, answer] of text.exercises) {
        assert.ok(title.trim() && question.trim() && hint.trim(), id)
        assert.ok(!exercises.has(question), id)
        exercises.add(question)
        assert.ok(steps.length >= 2 && steps.every((v) => v.trim()), id)
        if (answer !== undefined) {
          assert.ok(Number.isFinite(answer), id)
          assert.equal(grade(answer.toFixed(3), answer), 'correct', id)
          assert.equal(grade(String(answer + 1), answer), 'again', id)
        }
      }
      assert.ok(getLesson(text.connection[0]) && text.connection[0] !== id, id)
      for (const part of [
        text.goal,
        text.recall[1],
        text.comparison.observation,
        text.example.check,
        text.connection[1],
      ]) {
        assert.ok(part.trim(), id)
      }
    }
  })
}
