import { chapters, getChapter, lessons } from './catalog.ts'
import { getRoute } from './routes.ts'
import type { Chapter } from './model.ts'

function path(id: string, title: string, summary: string, intro: string, indices: number[]) {
  const topics = indices.map((i) => chapters[i - 1])
  const assumed = [...new Set(topics.flatMap((t) => t.requires))]
    .map((id) => getChapter(id)!)
    .filter((t) => !topics.includes(t))
  return { id, title, summary, intro, topics, assumed, lessons: topics.flatMap((t) => t.lessons) }
}
export const paths = [
  path(
    'foundations',
    'Foundations',
    'From everyday arithmetic to calculus and linear algebra.',
    'Start with whole numbers and build a shared mathematical foundation. Each chapter ends with an experiment and an applied project. No prerequisites.',
    [1, 2, 3, 4, 5, 6, 7, 8],
  ),
  path(
    'computing',
    'Computer science',
    'Logic, graphs, algorithms and the maths behind machine learning.',
    'Practise proof and discrete reasoning before tackling numerical algorithms, learning from data and optimisation. Return to the suggested core topics whenever a prerequisite is unfamiliar.',
    [9, 10, 11, 12, 13, 15, 19, 20],
  ),
  path(
    'engineering',
    'Engineering',
    'Model motion, explore signals and design feedback systems.',
    'Move from complex rotations to multidimensional models, dynamical systems and feedback. Use a pencil, the visual labs and a calculator to compare predictions with simulations.',
    [14, 15, 12, 16, 17, 18, 19],
  ),
]
export type Path = (typeof paths)[number]
export const getPath = (id?: string): Path | undefined => paths.find((p) => p.id === id) ?? getRoute(id)
export const sequence = (track?: string) => getPath(track)?.lessons ?? lessons
export function lessonUrl(id: string, track?: string) {
  const valid = getPath(track)?.lessons.some((l) => l.id === id)
  return '#/lesson/' + id + (valid ? '/' + track : '')
}

export function chapterUrl(id: string, track?: string) {
  const valid = getPath(track)?.topics.some((c) => c.id === id)
  return '#/chapter/' + id + (valid ? '/' + track : '')
}
// Bookmarks and search results identify content independently of the current path.
// Carry a path only if the destination is part of it.
export function studyUrl(page: string, track?: string) {
  const [type, id, ...rest] = page.split('/')
  if (!rest.length && id) {
    if (type === 'lesson') return lessonUrl(id, track)
    if (type === 'chapter') return chapterUrl(id, track)
  }
  return '#/' + page
}

function term(title: string, from: number, to: number, milestone: string) {
  return { title, topics: chapters.slice(from - 1, to), milestone }
}
export const terms = [
  term(
    'Quantity and shape',
    1,
    3,
    'Plan a field survey and explain how unit choices and angle errors change the outcome.',
  ),
  term(
    'Graphs and rates',
    4,
    5,
    'Compare two growth models and defend a maximum with endpoints as well as derivatives.',
  ),
  term(
    'Accumulation and uncertainty',
    6,
    8,
    'Reconstruct a quantity from samples, transform coordinates and audit a sensor’s predictions.',
  ),
  term(
    'Discrete reasoning',
    9,
    10,
    'Prove an invariant and compare the cheapest route with the fewest-hop route.',
  ),
  term(
    'Computing with data',
    11,
    13,
    'Count operations, track numerical error and evaluate a model on observations it has never seen.',
  ),
  term(
    'Space and rotation',
    14,
    15,
    'Undo a planar transformation and interpret a gradient on a thermal map.',
  ),
  term(
    'Dynamics and signals',
    16,
    18,
    'Simulate cooling, identify an aliased tone and compare two feedback laws.',
  ),
  term(
    'Optimisation and uncertainty',
    19,
    20,
    'Defend an optimum under a constraint and compare a steady-state prediction with simulated paths.',
  ),
]
export const diagnostic = [
  'fractions',
  'equations',
  'trigonometry',
  'logarithms',
  'difference-quotient',
  'fundamental-theorem',
  'dot-product',
  'conditional',
].map((id) => lessons.find((l) => l.id === id)!)
export const idNumber = (c: Chapter) => String(chapters.indexOf(c) + 1).padStart(2, '0')
export const REPO = 'https://github.com/dmoliveira/math-atlas'
export const FORUM = REPO + '/discussions'
export const SUPPORT = 'https://buy.stripe.com/8x200i8bSgVe3Vl3g8bfO00'
