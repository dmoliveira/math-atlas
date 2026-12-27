import { getModel } from '../spatial/catalog.ts'
import { getLesson, getChapter, lessons } from '../content/catalog.ts'
import { getPath } from '../content/paths.ts'

export const key = 'math-atlas.study.v1'
export type Kind = 'concept' | 'calculation'
export type RecordCard = {
  correct: number
  attempts: number
  concept: boolean
  calculation: boolean
  level: number
  due: string
  retry?: Kind[]
}
export type Study = {
  version: 1
  saved: string[]
  done: string[]
  projects: string[]
  applied: string[]
  figures: string[]
  investigations: string[]
  notes: Record<string, string>
  cards: Record<string, RecordCard>
  days: Record<string, number>
  last: string
  path: string
  goal: number
}
export const fresh = (): Study => ({
  version: 1,
  saved: [],
  done: [],
  projects: [],
  applied: [],
  figures: [],
  investigations: [],
  notes: {},
  cards: {},
  days: {},
  last: '',
  path: '',
  goal: 3,
})

export function day(date = new Date(), offset = 0) {
  const dateOnly = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate() + offset))
  return dateOnly.toISOString().slice(0, 10)
}
export const toggle = (arr: string[], id: string) =>
  arr.includes(id) ? arr.filter((v) => v !== id) : [...arr, id]
export const ready = (s: Study, now = new Date()) =>
  lessons
    .filter((l) => s.cards[l.id]?.due <= day(now))
    .sort((a, b) => s.cards[a.id].due.localeCompare(s.cards[b.id].due))
export function attempt(s: Study, id: string, kind: Kind, ok: boolean, now = new Date()): Study {
  const today = day(now)
  const old = s.cards[id]
  const card: RecordCard = old
    ? { ...old }
    : {
        correct: 0,
        attempts: 0,
        concept: false,
        calculation: false,
        level: 0,
        due: today,
      }
  card.attempts++
  if (ok) {
    card.correct++
    card[kind] = true
    if (card.retry) {
      card.retry = card.retry.filter((k) => k !== kind)
      if (!card.retry.length) delete card.retry
    }
    if (!card.retry && card.due <= today) {
      const intervals = [1, 3, 7, 14, 30]
      card.due = day(now, intervals[card.level])
      card.level = Math.min(card.level + 1, intervals.length - 1)
    }
  } else {
    card.retry = [...new Set([...(card.retry ?? []), kind])]
    card.level = 0
    card.due = today
  }
  const newlyComplete = card.concept && card.calculation && !(old?.concept && old?.calculation)
  return {
    ...s,
    cards: { ...s.cards, [id]: card },
    days: { ...s.days, [today]: (s.days[today] || 0) + 1 },
    done: newlyComplete && !s.done.includes(id) ? [...s.done, id] : s.done,
  }
}
// Visual challenges are optional. They never complete a lesson, grant
// project credit, change the review queue or inflate calculation accuracy.
export function solveFigure(s: Study, id: string) {
  return s.figures.includes(id) || !getLesson(id) ? s : { ...s, figures: [...s.figures, id] }
}

export function solveStage(s: Study, id: string) {
  if (s.investigations.includes(id) || !getLesson(id)) return s
  return { ...s, investigations: [...s.investigations, id] }
}

export function resume(s: Study) {
  const list = getPath(s.path)?.lessons ?? lessons
  const idx = list.findIndex((l) => l.id === s.last)
  const remaining = [...list.slice(Math.max(0, idx)), ...list.slice(0, Math.max(0, idx))]
  const undone = (l: (typeof lessons)[number]) => !s.done.includes(l.id)
  return remaining.find(undone) ?? lessons.find(undone) ?? list[0]
}
export function validSave(id: string) {
  const [kind, name, ...extra] = id.split('/')
  if (extra.length || !name) return false
  if (kind === 'model') return !!getModel(name)
  return kind === 'lesson'
    ? !!getLesson(name)
    : (kind === 'lab' || kind === 'chapter' || kind === 'project') && !!getChapter(name)
}
const object = (v: unknown): v is Record<string, unknown> =>
  !!v && typeof v === 'object' && !Array.isArray(v)
const count = (v: unknown): v is number => typeof v === 'number' && Number.isSafeInteger(v) && v >= 0
const date = (v: unknown): v is string =>
  typeof v === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(v) &&
  !isNaN(Date.parse(v)) &&
  new Date(v).toISOString().slice(0, 10) === v
function invalid(): never {
  throw new Error('Choose a valid Math Atlas v1 progress file. Your current work is unchanged.')
}
export function restore(raw: string): Study {
  if (raw.length > 3000000) invalid()
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    invalid()
  }
  if (!object(data) || data.version !== 1) invalid()
  const s = fresh()
  for (const k of ['saved', 'done', 'projects', 'applied', 'figures', 'investigations'] as const) {
    // Older backups can omit results from optional activities.
    if ((k === 'applied' || k === 'figures' || k === 'investigations') && !(k in data)) continue
    const list = data[k]
    if (
      !Array.isArray(list) ||
      !list.every(
        (id) =>
          typeof id === 'string' &&
          (k === 'saved' ? validSave(id) : k === 'projects' ? !!getChapter(id) : !!getLesson(id)),
      )
    )
      invalid()
    s[k] = Array.from(new Set(list))
  }
  if (!object(data.notes) || !object(data.cards) || !object(data.days)) invalid()
  for (const [id, note] of Object.entries(data.notes)) {
    if (!validSave(id) || typeof note !== 'string' || note.length > 5000) invalid()
    s.notes[id] = note
  }
  for (const [id, v] of Object.entries(data.cards)) {
    if (
      !getLesson(id) ||
      !object(v) ||
      !count(v.attempts) ||
      !count(v.correct) ||
      v.correct > v.attempts ||
      !count(v.level) ||
      v.level > 4 ||
      !date(v.due) ||
      typeof v.concept !== 'boolean' ||
      typeof v.calculation !== 'boolean'
    )
      invalid()
    const { attempts, correct, level, due, concept, calculation } = v
    const card: RecordCard = { attempts, correct, level, due, concept, calculation }
    if (v.retry !== undefined) {
      if (
        !Array.isArray(v.retry) ||
        v.retry.length === 0 ||
        v.retry.length > 2 ||
        !v.retry.every((x) => x === 'concept' || x === 'calculation') ||
        new Set(v.retry).size !== v.retry.length
      )
        invalid()
      card.retry = v.retry
    }
    s.cards[id] = card
  }
  for (const [id, n] of Object.entries(data.days)) {
    if (!date(id) || !count(n)) invalid()
    s.days[id] = n
  }
  const { last, path, goal } = data
  if (
    typeof last !== 'string' ||
    (last && !getLesson(last)) ||
    typeof path !== 'string' ||
    (path && !getPath(path)) ||
    !count(goal) ||
    goal < 1 ||
    goal > 7
  )
    invalid()
  return { ...s, last, path, goal }
}
