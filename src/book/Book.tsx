import type { ReactNode } from 'react'
import type { ChapterText } from '../lessons/text.ts'
import type { Investigation } from '../investigations/model.ts'
import { InvestigationPage, Conclusion } from './InvestigationPages.tsx'
import { Method, Examples, Problems, Answers, type PageProps } from './LessonPages.tsx'
import {
  bookOffset,
  chapterPages,
  firstKey,
  firstStage,
  finalStage,
  firstTour,
  lessonPage,
  projectPage,
  site,
  url,
} from './pages.ts'
import { getChapter } from '../content/catalog.ts'
import { variant, type Chapter, type Lesson } from '../content/model.ts'
import { idNumber, REPO, terms } from '../content/paths.ts'
import { readings } from '../content/reading.ts'
import type { ChapterGuides } from '../guides/paper.tsx'
import type { ChapterTasks, Task } from '../applications/task.ts'
import ProjectArt from '../art/ProjectArt.tsx'
import TopicArt from '../art/TopicArt.tsx'
import { choices } from '../lib/answers.ts'
import { formula } from '../lib/formula.ts'
import { printedAnswer } from '../lib/worksheet.ts'

const two = (n: number) => String(n).padStart(2, '0')
export type Materials = {
  chapter: Chapter
  texts: ChapterText
  guides: ChapterGuides
  tasks: ChapterTasks
  investigation: Investigation
  tours: Record<string, [number, string][]>
}
function question(l: Lesson, i: number) {
  return variant(l, i * 7)
}
const ordered = (l: Lesson) => choices(l.id, l.check.slice(1, 4))
function Steps({ steps }: { steps: string[] }) {
  return (
    <ol className="steps">
      {steps.map((s, i) => (
        <li key={i}>{s}</li>
      ))}
    </ol>
  )
}
function Cover({ c, offset }: { c: Chapter; offset: number }) {
  return (
    <>
      <div className="eyebrow">
        {c.stage} · Topic {idNumber(c)}
      </div>
      <h1>{c.title}</h1>
      <p className="lead">{c.summary}</p>
      <TopicArt id={c.id} />
      <h2>In this chapter</h2>
      <ol className="contents">
        {c.lessons.map((l, i) => (
          <li key={l.id}>
            <a href={'#' + l.id}>
              {l.title}
              <span>{two(offset + lessonPage(i))}</span>
            </a>
          </li>
        ))}
        <li>
          <a href={'#answers-' + c.id}>
            Check and stretch solutions<span>{offset + firstKey}</span>
          </a>
        </li>
        <li>
          <a href={'#project-' + c.id}>
            {c.project[0]}
            <span>{offset + projectPage}</span>
          </a>
        </li>
        <li>
          <a href={'#practice-' + c.id}>
            Project practice and solutions<span>{offset + projectPage + 1}</span>
          </a>
        </li>
        <li>
          <a href={'#investigate-' + c.lessons[0].id}>
            Guided investigation<span>{offset + firstStage}</span>
          </a>
        </li>
        <li>
          <a href={'#tour-' + c.lessons[0].id}>
            Six visual walkthroughs<span>{offset + firstTour}</span>
          </a>
        </li>
      </ol>
      <p className="preamble">
        {c.requires.length ? (
          <>
            <b>Useful background </b>
            {c.requires.map((r, i) => (
              <span key={r}>
                {i > 0 ? ' · ' : ''}
                <a href={url('chapter/' + r)}>{getChapter(r)!.title}</a>
              </span>
            ))}
          </>
        ) : (
          <>
            <b>Begin here.</b> A pencil, some paper and a few objects to count are all you need.
          </>
        )}
      </p>
    </>
  )
}
function Idea({ l, i, g, offset }: PageProps) {
  const [label, min, , step, value, labels] = g.dial
  const { art, result, notice } = g.draw(value)
  const display = labels?.[Math.round((value - min) / step)] ?? String(value).replace(/^-/, '−')
  return (
    <>
      <div className="eyebrow intro-links">
        <span>Lesson {two(i + 1)} · Explore</span>
        <a href={'#method-' + l.id}>Study the method · {offset + lessonPage(i) + 1}</a>
        <a href={'#tour-' + l.id}>Visual guide · {offset + firstTour + i}</a>
      </div>
      <h2 className="lesson-name" id={l.id}>
        {l.title}
      </h2>
      <p className="lead">{l.intuition}</p>
      <figure>
        <figcaption>
          <strong>{g.title}</strong>
          <span>
            {label} · {display}
          </span>
        </figcaption>
        <svg
          className="diagram"
          viewBox="0 0 520 240"
          aria-label={g.title + '. ' + result + '. ' + notice}
          role="img"
        >
          {art}
        </svg>
        <div className="observation">
          <b>{result}</b>
          <p>{notice}</p>
        </div>
      </figure>
      <h3>Why it works</h3>
      <p>{g.start}</p>
      <p>{g.principle}</p>
      <p>{l.explanation}</p>
      <div className="equation" dangerouslySetInnerHTML={{ __html: formula(l.formula) }} />
    </>
  )
}
function Work({ l, i, g, offset }: PageProps) {
  const [prompt, , hint] = question(l, i)
  return (
    <>
      <div className="eyebrow">Lesson {two(i + 1)} · Practise</div>
      <h2>{l.title}</h2>
      <h3>Check your understanding</h3>
      <p>
        <b>1.</b> {l.check[0]}
      </p>
      <ol className="choices">
        {ordered(l).map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
      <p>
        <b>2.</b> {prompt}
      </p>
      <p className="clue">
        <b>Hint </b>
        {hint}
      </p>
      <div className="write big" />
      <h3>Stretch problem</h3>
      <p>{g.challenge}</p>
      <p className="clue">
        <b>Hint </b>
        {g.hint}
      </p>
      <div className="write extended" />
      <p className="crossref">
        Check your steps on <a href={'#answer-' + l.id}>page {offset + firstKey + Math.floor(i / 3)}</a>.{' '}
        <a href={'#problems-' + l.id}>Three more problems on page {offset + lessonPage(i) + 4}</a>
      </p>
    </>
  )
}
function Solution({ l, g, i }: PageProps) {
  const [, value, , why] = question(l, i)
  const letter = 'ABC'[ordered(l).indexOf(l.check[1])]
  return (
    <section className="answer" id={'answer-' + l.id}>
      <h3>
        <span>{two(i + 1)}</span> {l.title}
      </h3>
      <p>
        <b>
          {letter}. {l.check[1]} ·{' '}
        </b>
        {l.check[4]}
      </p>
      <p>
        <b>{printedAnswer(value)} · </b>
        {why}
      </p>
      <h4>Stretch solution</h4>
      <Steps steps={g.solution} />
    </section>
  )
}
function Project({ c }: { c: Chapter }) {
  const [title, brief, task, solution] = c.project
  const {
    source: [book, host, href],
    focus,
  } = readings[c.id]
  return (
    <>
      <div className="eyebrow">Chapter project · {idNumber(c)}</div>
      <h2 className="lesson-name">{title}</h2>
      <p className="lead">{brief}</p>
      <p>{task}</p>
      <section className="example">
        <div className="eyebrow">Experiment</div>
        <h3>
          <a href={url('lab/' + c.id)}>{c.labTitle}</a>
        </h3>
        <p>{c.experiment}</p>
        <p className="online">
          <a href={url('lab/' + c.id)}>Open the lab</a> · <a href={url('film/' + c.id)}>Watch the film</a>{' '}
          · <a href={url('sheet/' + c.id + '/1')}>Get another problem set</a>
        </p>
      </section>
      <h3>Build your explanation</h3>
      <Steps
        steps={[
          'List your assumptions. Label each quantity and give its units.',
          'Show the calculation with a sketch, table or reproducible simulation.',
          'Change one assumption. Explain its effect and identify a limitation.',
        ]}
      />
      <div className="write big" />
      <aside>
        <strong>Check your result. </strong>
        {solution}
      </aside>
      <section className="reading">
        <div className="eyebrow">Further study · {host}</div>
        <h3>
          <a href={href}>{book}</a>
        </h3>
        <p>{focus}</p>
      </section>
      <p className="crossref">
        <a href={'#investigate-' + c.lessons[0].id}>Guided investigation</a> ·{' '}
        <a href={'#practice-' + c.id}>Project questions</a> ·{' '}
        <a href={REPO + '/discussions/categories/show-and-tell'}>Share your method</a> ·{' '}
        <a href={url('chapter/' + c.id)}>Open this chapter online</a>
      </p>
    </>
  )
}
function Applications({
  chapter: c,
  tasks,
  offset,
  answers = false,
}: Pick<Materials, 'chapter' | 'tasks'> & { offset: number; answers?: boolean }) {
  return (
    <>
      <div className="case-head">
        <div>
          <div className="eyebrow">
            Project {idNumber(c)} · {answers ? 'Worked solutions' : 'Practice'}
          </div>
          <h2>{c.project[0]}</h2>
          <p>
            {answers
              ? 'Compare your approach with each worked calculation.'
              : 'Try these on paper. Round to three decimal places when needed.'}
          </p>
        </div>
        <ProjectArt id={c.id} />
      </div>
      <ol className="case-list">
        {c.lessons.map((l, i) => {
          const a = tasks[l.id]
          return (
            <li key={l.id} id={(answers ? 'worked-' : 'task-') + l.id}>
              <span>{two(i + 1)}</span>
              <div>
                <h3>
                  <a href={'#' + (answers ? 'task-' : 'worked-') + l.id}>{a.title}</a>
                </h3>
                <p>{answers ? a.solution : a.question}</p>
                {!answers && (
                  <div className="answer-line">
                    <span />
                    {a.unit}
                  </div>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      <p className="crossref">
        {answers ? (
          <a href={'#practice-' + c.id}>Return to page {offset + projectPage + 1}</a>
        ) : (
          <a href={'#key-' + c.id}>Solutions on page {offset + projectPage + 2}</a>
        )}{' '}
        · <a href={'#project-' + c.id}>Chapter project</a> ·{' '}
        <a href={url('project/' + c.id)}>Work online</a>
      </p>
    </>
  )
}
function Walkthrough({
  l,
  i,
  g,
  stops,
  application,
}: PageProps & { stops: [number, string][]; application: Task }) {
  const [label, min, , step, , labels] = g.dial
  return (
    <>
      <div className="eyebrow">
        Visual guide {two(i + 1)} · {l.title}
      </div>
      <h2>{g.title}</h2>
      <p className="walk-intro">
        Cover the next picture and predict what will change when you adjust the setting.
      </p>
      {stops.map(([v, words], k) => {
        const { art, result, notice } = g.draw(v)
        const display = labels?.[Math.round((v - min) / step)] ?? String(v).replace(/^-/, '−')
        return (
          <figure key={k} className="case-state">
            <figcaption>
              <div className="eyebrow">Step {k + 1}</div>
              <h3>
                {label} · {display}
              </h3>
              <p>{words}</p>
            </figcaption>
            <svg
              className="diagram"
              viewBox="0 0 520 240"
              role="img"
              aria-label={g.title + '. ' + label + ' ' + display + '. ' + result + '. ' + notice}
            >
              {art}
            </svg>
            <div className="outcome">{result}</div>
          </figure>
        )
      })}
      <div className="case-clue">
        <b>
          Clue for <a href={'#task-' + l.id}>{application.title}</a>.{' '}
        </b>
        {application.hint}
      </div>
      <p className="crossref">
        <a href={'#' + l.id}>Return to the lesson</a> ·{' '}
        <a href={url('lesson/' + l.id)}>Listen and explore the figure online</a>
      </p>
    </>
  )
}
export function Booklet({
  chapter: c,
  texts,
  guides,
  tasks,
  investigation,
  tours,
  full = false,
}: Materials & { full?: boolean }) {
  const offset = full ? bookOffset(c) : 0
  const items = c.lessons.map((l, i) => ({ l, i, g: guides[l.id], text: texts[l.id], offset }))
  function page(n: number, kind: string, content: ReactNode, anchor?: string) {
    return (
      <article key={n} id={anchor} className={'page ' + kind}>
        <header>
          <a href={full ? '#contents' : url('books')}>
            <span className="brand">Math Atlas</span>
          </a>
          <span>
            {idNumber(c)} &nbsp; / &nbsp; {c.title}
          </span>
        </header>
        <div className="body-copy">{content}</div>
        <footer>
          <a href={'#topic-' + c.id}>
            Topic {idNumber(c)} &nbsp; / &nbsp; {two(n)}
          </a>
          {full ? (
            <a href="#contents">Contents</a>
          ) : (
            <a href={url('chapter/' + c.id)}>dmoliveira.github.io/math-atlas</a>
          )}
          <span>{full ? offset + n : two(n) + ' / ' + chapterPages}</span>
        </footer>
      </article>
    )
  }
  return (
    <div className="booklet">
      {page(1, 'cover', <Cover c={c} offset={offset} />, 'topic-' + c.id)}
      {items.flatMap((item) => {
        const start = lessonPage(item.i)
        const id = item.l.id
        return [
          page(start, 'idea', <Idea {...item} />),
          page(start + 1, 'method', <Method {...item} />, 'method-' + id),
          page(start + 2, 'examples', <Examples {...item} />, 'examples-' + id),
          page(start + 3, 'work', <Work {...item} />, 'checks-' + id),
          page(start + 4, 'problems', <Problems {...item} />, 'problems-' + id),
          page(start + 5, 'solutions', <Answers {...item} />, 'solutions-' + id),
        ]
      })}
      {[0, 1].map((q) =>
        page(
          firstKey + q,
          'key',
          <>
            <div className="eyebrow">Solutions · Lessons {q ? '04 to 06' : '01 to 03'}</div>
            <h2>Check your reasoning</h2>
            {items.slice(3 * q, 3 * q + 3).map((props) => (
              <Solution key={props.l.id} {...props} />
            ))}
          </>,
          q ? undefined : 'answers-' + c.id,
        ),
      )}
      {page(projectPage, 'project', <Project c={c} />, 'project-' + c.id)}
      {page(
        projectPage + 1,
        'cases',
        <Applications chapter={c} tasks={tasks} offset={offset} />,
        'practice-' + c.id,
      )}
      {page(
        projectPage + 2,
        'cases case-key',
        <Applications chapter={c} tasks={tasks} offset={offset} answers />,
        'key-' + c.id,
      )}
      {items.map(({ l, i }) =>
        page(
          firstStage + i,
          'investigation',
          <InvestigationPage
            c={c}
            l={l}
            index={i}
            offset={offset}
            stage={investigation.stages[l.id]}
            introduction={investigation.introduction}
          />,
          'investigate-' + l.id,
        ),
      )}
      {page(
        finalStage,
        'conclusion',
        <Conclusion c={c} study={investigation} offset={offset} />,
        'conclusion-' + c.id,
      )}
      {items.map((item) =>
        page(
          firstTour + item.i,
          'walk',
          <Walkthrough {...item} stops={tours[item.l.id]} application={tasks[item.l.id]} />,
          'tour-' + item.l.id,
        ),
      )}
    </div>
  )
}
export function Opening({ illustration, mark }: { illustration: string; mark: string }) {
  return (
    <>
      <article className="page front">
        <div className="body-copy">
          <div className="eyebrow">
            <img src={mark} alt="" /> An interactive field guide
          </div>
          <h1>Math Atlas</h1>
          <p className="subtitle">Mathematics, from the ground up.</p>
          <img
            src={illustration}
            alt="A mountain climbing trail drawn on a mathematical surface"
            className="summit"
          />
          <div className="front-topics">
            Foundations <i /> Computer science <i /> Engineering
          </div>
          <p className="edition">120 lessons · 120 visual guides · 20 projects</p>
        </div>
        <footer>
          <a href={REPO}>@dmoliveira</a>
          <a href={site}>dmoliveira.github.io/math-atlas</a>
          <a href="#contents">Contents →</a>
        </footer>
      </article>
      <article className="page index" id="contents">
        <header>
          <span className="brand">Math Atlas</span>
          <a href={url('plan')}>Open the study plan</a>
        </header>
        <div className="body-copy">
          <div className="eyebrow">Eight terms at your own pace</div>
          <h1>Contents</h1>
          <p>
            Start with a figure, compare cases and work through two examples. Try the checks, extra
            problems and stretch question. Each chapter ends with a guided investigation and six visual guides.
          </p>
          {terms.map((t, i) => (
            <section key={t.title}>
              <h3>
                <span>
                  Year {Math.floor(i / 2) + 1} · Term {(i % 2) + 1}
                </span>
                {t.title}
              </h3>
              {t.topics.map((c) => (
                <a className="toc-entry" key={c.id} href={'#topic-' + c.id}>
                  <span>{idNumber(c)}</span>
                  {c.title}
                  <b>{bookOffset(c) + 1}</b>
                </a>
              ))}
            </section>
          ))}
        </div>
        <footer>
          <a href={REPO + '/blob/main/LICENSE'}>MIT licence · 2026</a>
          <a href={REPO + '/blob/main/public/notices.txt'}>Credits and fonts</a>
          <span>2</span>
        </footer>
      </article>
    </>
  )
}
