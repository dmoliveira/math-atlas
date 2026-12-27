import type { Exercise } from '../lessons/text.ts'

export type Approach = [method: string, feedback: string]

export type Stage = {
  idea: string
  decision: [question: string, correct: Approach, alternative: Approach, other: Approach]
  task: Exercise & { 4: number }
}

export type Investigation = {
  introduction: string
  stages: Record<string, Stage>
  conclusion: Exercise
}
