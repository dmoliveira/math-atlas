// Scenarios are self-contained so they can be attempted from either a lesson or a project.
export function task(
  title: string,
  question: string,
  unit: string,
  answer: number,
  hint: string,
  solution: string,
) {
  return { title, question, unit, answer, hint, solution }
}
export type Task = ReturnType<typeof task>
export type ChapterTasks = Record<string, Task>
