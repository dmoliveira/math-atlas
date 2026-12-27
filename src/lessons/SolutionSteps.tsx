import type { Exercise } from './text.ts'

export function SolutionSteps({ exercise }: { exercise: Exercise }) {
  return (
    <ol className="solution-steps">
      {exercise[3].map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  )
}
