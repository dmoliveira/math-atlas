import { type Route, lane } from '../content/routes.ts'
export type Stop = { id: string; x: number; y: number }
export const width = 900,
  card = 250,
  height = 64,
  step = 108
const key = (id: string, row: number) => id + '/' + row
export function diagram(route: Route) {
  const edges = route.topics.flatMap((to) => to.requires.map((from) => ({ from, to: to.id })))
  const row = new Map(route.levels.flatMap((level, i) => level.map((c) => [c.id, i] as const)))
  const nodes = new Map<string, Stop>(),
    bends = new Map<string, Stop>()
  // Give a dependency which jumps across a row an empty lane of its own.
  // Edges leaving the same chapter share a trunk until they branch.
  route.levels.forEach((level, i) => {
    const passing = [
      ...new Set(edges.filter((e) => row.get(e.from)! < i && row.get(e.to)! > i).map((e) => e.from)),
    ]
    const entries = [
      ...level.map((c) => ({ id: c.id, size: 274 })),
      ...passing.map((id) => ({ id, size: 60 })),
    ].sort((a, b) => {
      const order = (id: string) => (id === 'functions' && i > 2 ? lane('graphs') - 0.5 : lane(id))
      return order(a.id) - order(b.id)
    })
    let left = (width - entries.reduce((n, c) => n + c.size, 0)) / 2
    for (const { id, size } of entries) {
      const point = { id, x: left + size / 2, y: height / 2 + i * step }
      if (size === 60) bends.set(key(id, i), point)
      else nodes.set(id, point)
      left += size
    }
  })
  const lines = edges.map((edge) => {
    const from = nodes.get(edge.from)!,
      to = nodes.get(edge.to)!
    const points = [{ x: from.x, y: from.y + height / 2 }]
    for (let i = row.get(from.id)! + 1; i < row.get(to.id)!; i++) {
      const p = bends.get(key(from.id, i))!
      points.push({ x: p.x, y: p.y - height / 2 }, { x: p.x, y: p.y + height / 2 })
    }
    points.push({ x: to.x, y: to.y - height / 2 - 2 })
    const d = points
      .map(({ x, y }, i) => {
        if (!i) return 'M' + x + ',' + y
        const prev = points[i - 1],
          mid = (prev.y + y) / 2
        return 'C' + prev.x + ',' + mid + ' ' + x + ',' + mid + ' ' + x + ',' + y
      })
      .join(' ')
    return { ...edge, d, points }
  })
  return { nodes, lines, h: (route.levels.length - 1) * step + height }
}
