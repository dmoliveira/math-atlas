import { chapters, getChapter } from './catalog.ts'
import type { Chapter } from './model.ts'
import type { Path } from './paths.ts'

// Place parallel branches in reading order, keeping geometry and algebra on
// the left and the discrete topics on the right. A student can follow either
// branch first, provided all incoming edges have been covered.
const lanes = [
  'numbers',
  'algebra',
  'geometry',
  'complex',
  'linear',
  'functions',
  'derivatives',
  'integrals',
  'probability',
  'logic',
  'graphs',
  'algorithms',
  'fields',
  'dynamics',
  'numerical',
  'signals',
  'data',
  'optimization',
  'control',
  'stochastic',
]
export const lane = (id: string) => lanes.indexOf(id)
const rank = new Map<string, number>()
function depth(c: Chapter): number {
  if (!rank.has(c.id)) rank.set(c.id, 1 + Math.max(-1, ...c.requires.map((id) => depth(getChapter(id)!))))
  return rank.get(c.id)!
}
export const topicInSentence = (c: Chapter) => c.title[0].toLowerCase() + c.title.slice(1)
export type Route = Path & { goal: Chapter; levels: Chapter[][] }
export function buildRoute(goal: Chapter): Route {
  const required = new Set<Chapter>()
  function collect(c: Chapter) {
    if (required.has(c)) return
    required.add(c)
    c.requires.forEach((id) => collect(getChapter(id)!))
  }
  collect(goal)
  const levels = Array.from({ length: depth(goal) + 1 }, (_, level) =>
    [...required].filter((c) => depth(c) === level).sort((a, b) => lane(a.id) - lane(b.id)),
  )
  const topics = levels.flat()
  return {
    id: 'to-' + goal.id,
    title: 'Route to ' + topicInSentence(goal),
    summary: goal.summary,
    intro: goal.experiment,
    assumed: [],
    goal,
    levels,
    topics,
    lessons: topics.flatMap((c) => c.lessons),
  }
}
const routes = chapters.map(buildRoute)
export function getRoute(id?: string) {
  return id?.startsWith('to-') ? routes.find((p) => p.id === id) : undefined
}
export const routeTo = (c: Chapter) => getRoute('to-' + c.id)!
export const mapLink = (c: Chapter) => '#/map/' + c.id
export const pathLink = (p: Path) => (getRoute(p.id) ? mapLink(getRoute(p.id)!.goal) : '#/path/' + p.id)
