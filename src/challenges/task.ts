// Store every acceptable position explicitly. Several tasks have two solutions
// or a whole interval of valid stops on the discrete lesson slider.
export function task(prompt: string, solutions: number | number[], clue: string, why: string) {
  return { prompt, solutions: Array.isArray(solutions) ? solutions : [solutions], clue, why }
}
export type Task = ReturnType<typeof task>
export function matches(task: Task, value: number) {
  return task.solutions.some((x) => Math.abs(x - value) < 1e-7)
}
