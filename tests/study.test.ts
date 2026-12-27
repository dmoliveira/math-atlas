import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chapters, lessons } from '../src/content/catalog.ts'
import { paths, terms } from '../src/content/paths.ts'
import { attempt, day, fresh, ready, restore, resume } from '../src/lib/progress.ts'

test('eight terms cover all lessons once, with all topics reachable from guided paths', () => {
  assert.equal(lessons.length, 120)
  assert.equal(terms.length, 8)
  assert.deepEqual(
    terms.flatMap((t) => t.topics),
    chapters,
  )
  assert.equal(new Set(paths.flatMap((p) => p.topics)).size, chapters.length)
  for (const p of paths) {
    const seen = new Set(p.assumed.map((t) => t.id))
    for (const c of p.topics) {
      for (const dep of c.requires) assert.ok(seen.has(dep), c.id + ' requires ' + dep)
      seen.add(c.id)
    }
  }
})
test('one completion, spaced reviews, no same-day interval inflation, correction after a mistake', () => {
  const now = new Date(2026, 11, 31, 23)
  const id = lessons[0].id
  let s = attempt(fresh(), id, 'concept', true, now)
  assert.equal(s.done.length, 0)
  s = attempt(s, id, 'calculation', true, now)
  assert.deepEqual(s.done, [id])
  assert.equal(s.cards[id].due, '2027-01-01')
  assert.equal(ready(s, now).length, 0)
  const next = new Date(2027, 0, 1, 0)
  assert.deepEqual(ready(s, next), [lessons[0]])
  s = attempt(s, id, 'concept', true, next)
  assert.equal(s.cards[id].due, '2027-01-04')
  s = attempt(s, id, 'calculation', false, next)
  assert.equal(s.cards[id].due, day(next))
  assert.equal(s.cards[id].level, 0)
  assert.equal(s.cards[id].correct, 3)
  assert.equal(s.cards[id].attempts, 4)
  assert.equal(resume({ ...s, last: id }), lessons[1])
})
test('profile round-trips and rejects malformed backups, unknown IDs and impossible dates', () => {
  const s = attempt(fresh(), 'angles', 'calculation', true)
  s.notes['lesson/angles'] = 'My notes on 30°'
  s.saved = ['lab/linear', 'chapter/geometry']
  assert.deepEqual(restore(JSON.stringify(s)), s)
  for (const change of [
    { goal: 0 },
    { version: 0 },
    { last: 'evil' },
    { done: 'x' },
    { notes: { bad: 43 } },
    { days: { '2024-02-30': 2 } },
    { saved: ['lab/linear/x'] },
    { cards: { angles: {} } },
  ]) {
    assert.throws(() => restore(JSON.stringify({ ...s, ...change })))
  }
  assert.throws(() => restore('{"version":1,"__proto__":{}}'))
})

test('retries remember which skill was missed, including on completed lessons and after restoring', () => {
  const now = new Date(2027, 0, 15)
  const id = 'fractions'
  let s = attempt(attempt(fresh(), id, 'concept', true, now), id, 'calculation', true, now)
  assert.deepEqual(s.done, [id])
  s = attempt(s, id, 'concept', false, now)
  s = attempt(s, id, 'calculation', true, now)
  assert.deepEqual(s.cards[id].retry, ['concept'])
  assert.equal(ready(s, now)[0].id, id)
  s = attempt(s, id, 'concept', false, now)
  s = attempt(s, id, 'calculation', false, now)
  assert.deepEqual(s.cards[id].retry, ['concept', 'calculation'])
  s = restore(JSON.stringify(s))
  s = attempt(s, id, 'concept', true, now)
  assert.deepEqual(s.cards[id].retry, ['calculation'])
  assert.equal(ready(s, now).length, 1)
  assert.throws(() =>
    restore(JSON.stringify({ ...s, cards: { [id]: { ...s.cards[id], retry: ['extra'] } } })),
  )
  s = attempt(s, id, 'calculation', true, now)
  assert.equal(s.cards[id].retry, undefined)
  assert.equal(s.cards[id].due, day(now, 1))
  assert.deepEqual(s.done, [id])
  assert.deepEqual(restore(JSON.stringify(s)), s)
})

test('resume moves past the end of a fully completed path', () => {
  const s = { ...fresh(), path: paths[0].id, done: paths[0].lessons.map((l) => l.id) }
  assert.equal(resume(s), lessons[paths[0].lessons.length])
})

test('all topics have a directed reading hosted by a university or textbook provider', async () => {
  const { readings } = await import('../src/content/reading.ts')
  assert.deepEqual(
    Object.keys(readings),
    chapters.map((c) => c.id),
  )
  for (const c of chapters) {
    const {
      source: [title, host, url],
      focus,
    } = readings[c.id]
    assert.ok(title && host && focus.length > 60)
    assert.equal(new URL(url).protocol, 'https:')
  }
})

test('optional project practice preserves earlier backups and validates every new ID', () => {
  const current = attempt(fresh(), 'fractions', 'concept', true)
  const { applied, ...old } = current
  assert.deepEqual(restore(JSON.stringify(old)), current)
  assert.deepEqual(applied, [])
  const recorded = {
    ...current,
    applied: ['fractions'],
    saved: ['project/numbers'],
    notes: { 'project/numbers': 'Draw three groups of six.' },
  }
  assert.deepEqual(restore(JSON.stringify(recorded)), recorded)
  assert.deepEqual(
    restore(JSON.stringify({ ...recorded, applied: ['fractions', 'fractions'] })),
    recorded,
  )
  for (const malformed of [
    { applied: ['chapter/numbers'] },
    { applied: 'fractions' },
    { applied: null },
    { saved: ['project/fractions'] },
    { saved: ['project/numbers/extra'] },
  ])
    assert.throws(() => restore(JSON.stringify({ ...current, ...malformed })))
})

test('figure challenges survive backups independently of graded lessons and projects', async () => {
  const { solveFigure } = await import('../src/lib/progress.ts')
  const before = fresh()
  const after = solveFigure(before, 'fractions')
  assert.deepEqual(after, { ...before, figures: ['fractions'] })
  assert.equal(solveFigure(after, 'fractions'), after)
  assert.equal(solveFigure(after, 'unknown-id'), after)
  assert.deepEqual(restore(JSON.stringify(after)), after)
  const { figures, applied, ...old } = after
  assert.deepEqual(restore(JSON.stringify(old)), before)
  for (const figures of [['model/fractions'], ['missing'], [42], null, 'fractions'])
    assert.throws(() => restore(JSON.stringify({ ...before, figures })))
})

test('guided investigations keep their own progress and restore older backups', async () => {
  const { solveStage } = await import('../src/lib/progress.ts')
  const before = fresh()
  const after = solveStage(before, 'fractions')
  assert.deepEqual(after, { ...before, investigations: ['fractions'] })
  assert.equal(solveStage(after, 'fractions'), after)
  assert.equal(solveStage(after, 'missing'), after)
  assert.deepEqual(restore(JSON.stringify(after)), after)
  const { investigations, ...old } = before
  assert.deepEqual(restore(JSON.stringify(old)).investigations, investigations)
  assert.throws(() => restore(JSON.stringify({ ...before, investigations: ['chapter/numbers'] })))
})
