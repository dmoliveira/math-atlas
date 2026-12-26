import test from 'node:test'
import assert from 'node:assert/strict'
import { chapters, getChapter, lessons } from '../src/content/catalog.ts'
import { connections } from '../src/content/connections.ts'
import { getRoute, routeTo, mapLink, pathLink, lane } from '../src/content/routes.ts'
import { getPath, lessonUrl, chapterUrl, studyUrl, paths, sequence } from '../src/content/paths.ts'
import { diagram, width, card, height, step } from '../src/lib/map.ts'
import { fresh, restore, resume } from '../src/lib/progress.ts'

test('map destinations cover the syllabus and explain every incoming edge', () => {
  const ids = chapters.map((c) => c.id)
  assert.deepEqual(Object.keys(connections).sort(), [...ids].sort())
  assert.deepEqual(
    ids.map(lane).sort((a, b) => a - b),
    chapters.map((_, i) => i),
  )
  const reasons = new Set<string>()
  for (const c of chapters) {
    const { label, from } = connections[c.id]
    assert.ok(label.trim())
    assert.deepEqual(Object.keys(from).sort(), [...c.requires].sort())
    for (const reason of Object.values(from)) {
      assert.ok(reason.trim().length > 36 && !reasons.has(reason))
      reasons.add(reason)
    }
  }
  assert.equal(routeTo(getChapter('signals')!).title, 'Route to signals & Fourier analysis')
  assert.equal(getRoute('to-unknown'), undefined)
  assert.equal(getPath('to-unknown'), undefined)
  assert.equal(getPath(), undefined)
  assert.throws(() => restore(JSON.stringify({ ...fresh(), path: 'to-unknown' })))
  for (const path of paths) assert.equal(pathLink(path), '#/path/' + path.id)
})

for (const goal of chapters) {
  test(goal.title + ' includes exactly its dependencies in a usable order', () => {
    const route = routeTo(goal)
    const expected = new Set([goal.id])
    // Set iteration also visits prerequisites added during the walk.
    for (const id of expected) for (const pre of getChapter(id)!.requires) expected.add(pre)
    const ids = route.topics.map((c) => c.id)
    assert.deepEqual(new Set(ids), expected)
    assert.equal(ids.length, expected.size)
    assert.equal(ids[0], 'numbers')
    assert.equal(ids.at(-1), goal.id)
    assert.equal(getPath(route.id), route)
    assert.equal(pathLink(route), mapLink(goal))
    assert.equal(mapLink(goal), '#/map/' + goal.id)
    assert.deepEqual(
      sequence(route.id),
      route.topics.flatMap((c) => c.lessons),
    )
    assert.equal(new Set(route.lessons).size, route.lessons.length)
    const done: string[] = []
    for (const c of route.topics) {
      for (const prereq of c.requires) assert.ok(ids.indexOf(prereq) < ids.indexOf(c.id))
      const state = restore(JSON.stringify({ ...fresh(), path: route.id, last: done.at(-1) ?? '', done }))
      assert.equal(resume(state), c.lessons[0])
      for (const l of c.lessons) {
        assert.equal(lessonUrl(l.id, route.id), '#/lesson/' + l.id + '/' + route.id)
        done.push(l.id)
      }
    }
    const outside = lessons.find((l) => !route.lessons.includes(l))!
    assert.equal(lessonUrl(outside.id, route.id), '#/lesson/' + outside.id)
  })

  test(goal.title + ' shows every arrow without running through another stop', () => {
    const route = routeTo(goal)
    const { nodes, lines, h } = diagram(route)
    assert.equal(h, (route.levels.length - 1) * step + height)
    assert.equal(nodes.size, route.topics.length)
    assert.equal(
      lines.length,
      route.topics.reduce((n, c) => n + c.requires.length, 0),
    )
    for (const { id, x, y } of nodes.values()) {
      assert.ok(x >= card / 2 && x <= width - card / 2 && y >= height / 2 && y <= h - height / 2)
      for (const other of nodes.values())
        if (id !== other.id && y === other.y) assert.ok(Math.abs(x - other.x) > card)
      assert.deepEqual(
        lines.filter((l) => l.to === id).map((l) => l.from),
        getChapter(id)!.requires,
      )
    }
    for (const { from, to, points, d } of lines) {
      const a = nodes.get(from)!,
        b = nodes.get(to)!
      assert.ok(a.y < b.y)
      assert.doesNotMatch(d, /NaN|undefined|Infinity/)
      assert.deepEqual(points[0], { x: a.x, y: a.y + height / 2 })
      assert.deepEqual(points.at(-1), { x: b.x, y: b.y - height / 2 - 2 })
      const pass = points.slice(1, -1)
      assert.equal(pass.length, 2 * ((b.y - a.y) / step - 1))
      for (let i = 0; i < pass.length; i += 2) {
        const { x, y } = pass[i]
        assert.deepEqual(pass[i + 1], { x, y: y + height })
        for (const other of nodes.values())
          if (other.y === y + height / 2) assert.ok(Math.abs(x - other.x) > card / 2)
      }
    }
  })
}

test('study links keep an active path only for lessons and chapters it includes', () => {
  for (const path of [...paths, ...chapters.map(routeTo)]) {
    for (const c of chapters) {
      const suffix = path.topics.includes(c) ? '/' + path.id : ''
      const url = '#/chapter/' + c.id + suffix
      assert.equal(chapterUrl(c.id, path.id), url)
      assert.equal(studyUrl('chapter/' + c.id, path.id), url)
      assert.equal(studyUrl('lab/' + c.id, path.id), '#/lab/' + c.id)
      for (const l of c.lessons)
        assert.equal(studyUrl('lesson/' + l.id, path.id), '#/lesson/' + l.id + suffix)
    }
    assert.equal(studyUrl('sheet/numbers/1', path.id), '#/sheet/numbers/1')
    assert.equal(studyUrl('map', path.id), '#/map')
  }
})
