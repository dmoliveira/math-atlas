import type { ReactNode } from 'react'
import { chapters, getChapter } from '../content/catalog.ts'
import { variant, type Chapter, type Lesson } from '../content/model.ts'
import { idNumber, REPO, terms } from '../content/paths.ts'
import { readings } from '../content/reading.ts'
import type { ChapterGuides, Guide } from '../guides/paper.tsx'
import TopicArt from '../art/TopicArt.tsx'
import { choices } from '../lib/answers.ts'
import { formula } from '../lib/formula.ts'
import { printedAnswer } from '../lib/worksheet.ts'

export const site = 'https://dmoliveira.github.io/math-atlas/'
export const folios = 16
const two = (n: number) => String(n).padStart(2, '0')
const url = (part: string) => site + '#/' + part
export type Materials = { chapter: Chapter; guides: ChapterGuides }
type LessonProps = { l: Lesson; i: number; g: Guide }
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
function Cover({ c }: { c: Chapter }) {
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
              <span>{two(2 + i * 2)}</span>
            </a>
          </li>
        ))}
        <li>
          <a href={'#answers-' + c.id}>
            Worked solutions<span>14</span>
          </a>
        </li>
        <li>
          <a href={'#project-' + c.id}>
            {c.project[0]}
            <span>16</span>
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
function Idea({ l, i, g }: LessonProps) {
  const [label, min, , step, value, labels] = g.dial
  const { art, result, notice } = g.draw(value)
  const display = labels?.[Math.round((value - min) / step)] ?? String(value).replace(/^-/, '−')
  return (
    <>
      <div className="eyebrow">Lesson {two(i + 1)} · Explore</div>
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
function Work({ l, i, g }: LessonProps) {
  const [prompt, , hint] = question(l, i)
  return (
    <>
      <div className="eyebrow">Lesson {two(i + 1)} · Practise</div>
      <h2>{l.title}</h2>
      <section className="example">
        <div className="eyebrow">Worked example</div>
        <h3>{l.example[0]}</h3>
        <Steps steps={l.example.slice(1)} />
      </section>
      <aside>
        <strong>Watch for this. </strong>
        {g.caution}
      </aside>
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
      <div className="write" />
      <h3>Stretch problem</h3>
      <p>{g.challenge}</p>
      <p className="clue">
        <b>Hint </b>
        {g.hint}
      </p>
      <div className="write" />
      <p className="crossref">
        Check your steps on <a href={'#answer-' + l.id}>chapter page {i < 3 ? '14' : '15'}</a>.{' '}
        <a href={url('lesson/' + l.id)}>Try the live figure</a>
      </p>
    </>
  )
}
function Solution({ l, g, i }: LessonProps) {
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
        <a href={REPO + '/discussions/categories/show-and-tell'}>Share your method</a> ·{' '}
        <a href={url('chapter/' + c.id)}>Open this chapter online</a>
      </p>
    </>
  )
}
export function Booklet({ chapter: c, guides, full = false }: Materials & { full?: boolean }) {
  const items = c.lessons.map((l, i) => ({ l, i, g: guides[l.id] }))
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
          <span>{full ? 2 + folios * chapters.indexOf(c) + n : two(n) + ' / ' + folios}</span>
        </footer>
      </article>
    )
  }
  return (
    <div className="booklet">
      {page(1, 'cover', <Cover c={c} />, 'topic-' + c.id)}
      {items.flatMap((item) => [
        page(2 + item.i * 2, 'idea', <Idea {...item} />),
        page(3 + item.i * 2, 'work', <Work {...item} />),
      ])}
      {[0, 1].map((q) =>
        page(
          14 + q,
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
      {page(16, 'project', <Project c={c} />, 'project-' + c.id)}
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
          <p className="edition">120 lessons · 20 investigations · 20 projects</p>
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
            Each pair of lesson pages moves from a picture to a rule, a worked example and a challenge.
            Try the questions on paper before turning to the solutions. Follow the links for a moving
            figure, narration or a new set of questions.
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
                  <b>{3 + folios * chapters.indexOf(c)}</b>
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
