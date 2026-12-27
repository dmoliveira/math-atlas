import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { formula } from '../lib/formula.ts'
import type { Exercise, LessonText } from './text.ts'

export function Explanation({ text, interactive = false }: { text: LessonText; interactive?: boolean }) {
  const [covered, cover] = useState(false)
  const [heading, first, second] = text.concept
  const { caption, columns, rows, observation } = text.comparison
  return (
    <section className="explanation">
      <h2>{heading}</h2>
      <p>{first}</p>
      <p>{second}</p>
      <div className="comparison">
        <table>
          <caption>{caption}</caption>
          <thead>
            <tr>
              {columns.map((column) => (
                <th scope="col" key={column}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value, result]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{value}</td>
                <td>
                  <span hidden={covered} className="result-cell">
                    {result}
                  </span>
                  {covered && <span className="concealed">?</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {interactive && (
          <button className="link no-print" type="button" onClick={() => cover(!covered)}>
            {covered ? <Eye /> : <EyeOff />}
            {covered ? 'Reveal last column' : 'Cover last column'}
          </button>
        )}
        <p>{observation}</p>
      </div>
    </section>
  )
}

export function WorkedExample({ example }: { example: LessonText['example'] }) {
  return (
    <section className="worked-case">
      <h2>{example.title}</h2>
      <p>{example.problem}</p>
      <ol>
        {example.steps.map(([title, reason, calculation]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{reason}</p>
            {calculation && (
              <div className="calculation" dangerouslySetInnerHTML={{ __html: formula(calculation) }} />
            )}
          </li>
        ))}
      </ol>
      <p className="case-check">
        <strong>Check your result. </strong>
        {example.check}
      </p>
    </section>
  )
}

export function SolutionSteps({ exercise }: { exercise: Exercise }) {
  return (
    <ol className="solution-steps">
      {exercise[3].map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  )
}
