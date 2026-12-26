import { variant, type Chapter } from '../content/model.ts'

export const versions = 40
export function sheetNumber(s: string | undefined) {
  if (s === undefined) return 1
  const v = Number(s)
  return Number.isInteger(v) && v >= 1 && v <= versions && String(v) === s ? v : null
}
export function worksheet(c: Chapter, v: number) {
  if (!sheetNumber(String(v))) throw new RangeError('Unknown worksheet version')
  // Offset successive lessons so that a single paper uses a variety of numbers.
  const rows = c.lessons.map((lesson, i) => ({
    lesson,
    exercise: variant(lesson, (v - 1 + i * 7) % versions),
  }))
  const stretch = c.lessons[(v - 1) % c.lessons.length]
  return { rows, stretch }
}

export function printedAnswer(n: number) {
  const rounded = Number(n.toFixed(3))
  return (Math.abs(n - rounded) < 1e-10 ? '' : '≈ ') + String(rounded).replace(/^-/, '−')
}
