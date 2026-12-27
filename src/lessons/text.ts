export type Cells = [string, string, string]
export type Step = [heading: string, explanation: string, calculation?: string]
export type Exercise = [
  title: string,
  question: string,
  hint: string,
  solution: [string, string, ...string[]],
  answer?: number,
]

export type LessonText = {
  goal: string
  recall: [question: string, explanation: string]
  concept: [heading: string, first: string, second: string]
  comparison: {
    caption: string
    columns: Cells
    rows: [Cells, Cells, Cells, ...Cells[]]
    observation: string
  }
  example: {
    title: string
    problem: string
    steps: [Step, Step, Step, ...Step[]]
    check: string
  }
  exercises: [Exercise, Exercise, Exercise]
  connection: [lessonId: string, explanation: string]
}

export type ChapterText = Record<string, LessonText>
