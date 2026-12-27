import type { Chapter, Lesson } from '../content/model.ts'
import type { Investigation, Stage } from '../investigations/model.ts'
import { choices } from '../lib/answers.ts'
import { SolutionSteps } from '../lessons/SolutionSteps.tsx'
import ProjectArt from '../art/ProjectArt.tsx'
import { firstStage, finalStage, url } from './pages.ts'

export function InvestigationPage({
  c,
  l,
  index,
  offset,
  stage,
  introduction,
}: {
  c: Chapter
  l: Lesson
  index: number
  offset: number
  stage: Stage
  introduction: string
}) {
  const [prompt, correct, ...other] = stage.decision
  const entries = choices(
    l.id,
    [correct, ...other].map(([label]) => label),
  )
  const position = entries.indexOf(correct[0])
  const next = c.lessons[index + 1]
  return (
    <>
      <div className="eyebrow">
        Guided investigation · {index + 1} of {c.lessons.length} · {l.title}
      </div>
      <h2 className="lesson-name">{stage.task[0]}</h2>
      {index === 0 && <p className="lead">{introduction}</p>}
      <p>{stage.idea}</p>
      <h3>{prompt}</h3>
      <ol className="choices">
        {entries.map((entry) => (
          <li key={entry}>{entry}</li>
        ))}
      </ol>
      <p className="stage-prompt">{stage.task[1]}</p>
      <p className="clue">
        <b>Hint </b>
        {stage.task[2]}
      </p>
      <div className="write big" />
      <section className="stage-answer">
        <h3>Check your reasoning</h3>
        <p>
          <b>
            {'ABC'[position]}. {correct[0]}{' '}
          </b>
          {correct[1]}
        </p>
        <SolutionSteps exercise={stage.task} />
      </section>
      <p className="crossref">
        <a href={'#' + l.id}>Review this lesson</a> ·{' '}
        <a href={next ? '#investigate-' + next.id : '#conclusion-' + c.id}>
          {next ? 'Next step' : 'Final question'} on page {offset + firstStage + index + 1}
        </a>{' '}
        · <a href={url('project/' + c.id + '/' + l.id)}>Try it online</a>
      </p>
    </>
  )
}

export function Conclusion({ c, study, offset }: { c: Chapter; study: Investigation; offset: number }) {
  const [title, prompt, clue] = study.conclusion
  return (
    <>
      <div className="eyebrow">Guided investigation · Final question</div>
      <h2 className="lesson-name">{title}</h2>
      <div className="case-head">
        <p>{study.introduction}</p>
        <ProjectArt id={c.id} />
      </div>
      <p className="lead">{prompt}</p>
      <p className="clue">
        <b>Hint </b>
        {clue}
      </p>
      <div className="write extended" />
      <section className="stage-answer">
        <h3>One way to decide</h3>
        <SolutionSteps exercise={study.conclusion} />
      </section>
      <p className="crossref">
        <a href={'#investigate-' + c.lessons[0].id}>Start on page {offset + firstStage}</a> ·{' '}
        <a href={'#project-' + c.id}>Chapter project</a> ·{' '}
        <a href={'#investigate-' + c.lessons.at(-1)!.id}>
          Previous step on page {offset + finalStage - 1}
        </a>
      </p>
    </>
  )
}
