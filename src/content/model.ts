// The first choice is correct in source order. Presentation shuffles the options.
export type Check = [
  question: string,
  answer: string,
  distractor: string,
  distractor2: string,
  why: string,
]
export type Example = [problem: string, first: string, next: string, conclusion: string]
export type Calculation = [question: string, answer: number, hint: string, reasoning: string]
export type Problem = (a: number, b: number) => Calculation
export type Stage = 'Foundations' | 'Core' | 'Applied' | 'Advanced'
export type Project = [name: string, brief: string, investigation: string, test: string]

export function lesson(
  id: string,
  title: string,
  intuition: string,
  explanation: string,
  formula: string,
  example: Example,
  check: Check,
  problem: Problem,
) {
  return { id, title, intuition, explanation, formula, example, check, problem }
}
export type Lesson = ReturnType<typeof lesson>
export function chapter(
  id: string,
  title: string,
  stage: Stage,
  summary: string,
  requires: string[],
  labTitle: string,
  experiment: string,
  project: Project,
  lessons: Lesson[],
) {
  return { id, title, stage, summary, requires, labTitle, experiment, project, lessons }
}
export type Chapter = ReturnType<typeof chapter>
export const tex = String.raw
export const pretty = (n: number) => String(Number(n.toFixed(5)))
export function variant(l: Lesson, seed: number): Calculation {
  // A complete cycle visits every pair in [2,9] × [2,6] once.
  const n = ((seed % 40) * 13) % 40
  return l.problem(2 + (n % 8), 2 + Math.floor(n / 8))
}
