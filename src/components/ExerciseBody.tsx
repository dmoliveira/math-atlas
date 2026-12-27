import { useState, type FormEvent } from 'react'
import { ChevronDown, Lightbulb, PencilLine } from 'lucide-react'
import { grade } from '../lib/answers.ts'
import { SolutionSteps } from '../lessons/SolutionSteps.tsx'
import type { Exercise } from '../lessons/text.ts'

function AnswerBox({
  answer,
  title,
  onCheck,
}: {
  answer: number
  title: string
  onCheck?: (correct: boolean) => void
}) {
  const [input, enter] = useState('')
  const [result, show] = useState<ReturnType<typeof grade>>()
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = grade(input, answer)
    show(result)
    onCheck?.(result === 'correct')
  }
  return (
    <form className="exercise-input no-print" onSubmit={submit}>
      <input
        value={input}
        onChange={(event) => {
          enter(event.target.value)
          show(undefined)
          onCheck?.(false)
        }}
        aria-label={'Answer for ' + title}
        placeholder="Number or fraction"
        autoComplete="off"
        spellCheck={false}
      />
      <button className="btn secondary small" type="submit" aria-label={'Check ' + title}>
        Check
      </button>
      <div role="status">
        {result === 'correct' && (
          <p className="correct">Correct. Compare your steps with the worked answer.</p>
        )}
        {result === 'again' && <p>Try again. Use the hint to check your setup.</p>}
        {result === 'invalid' && <p>Enter a number or a fraction such as 3/4.</p>}
      </div>
    </form>
  )
}

export function ExerciseBody({
  exercise,
  onCheck,
}: {
  exercise: Exercise
  onCheck?: (correct: boolean) => void
}) {
  const [title, question, hint, , answer] = exercise
  return (
    <div className="exercise-body">
      <p>{question}</p>
      {answer !== undefined && <AnswerBox title={title} answer={answer} onCheck={onCheck} />}
      <details className="no-print">
        <summary>
          <Lightbulb /> Hint <ChevronDown />
        </summary>
        <p>{hint}</p>
      </details>
      <details className="no-print">
        <summary>
          <PencilLine /> Worked answer <ChevronDown />
        </summary>
        <SolutionSteps exercise={exercise} />
      </details>
    </div>
  )
}
