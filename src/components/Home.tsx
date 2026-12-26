import {
  ArrowRight,
  BookOpen,
  Box,
  CalendarDays,
  Route,
  Target,
  Compass,
  GraduationCap,
  Library,
  Sigma,
  MessagesSquare,
  CirclePlay,
  Waypoints,
} from 'lucide-react'
import { getChapter, lessons } from '../content/catalog.ts'
import { paths, lessonUrl } from '../content/paths.ts'
import { ready, resume } from '../lib/progress.ts'
import { useStudy } from '../lib/study.tsx'
import { ProgressBar, SectionTitle } from './Elements.tsx'
import { LabTiles } from './LabPages.tsx'

export function Home() {
  const { s } = useStudy()
  const next = resume(s)
  const review = ready(s).length
  const returning = !!s.last
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="rule" />
            An interactive field guide
          </div>
          <h1>
            Mathematics,
            <br />
            <em>from the ground up.</em>
          </h1>
          <p>
            Explore {lessons.length} free lessons, from basic arithmetic to the maths behind computer
            science and engineering. Test each idea with visual labs and guided practice.
          </p>
          <div className="row hero-actions">
            <a className="btn primary" href={lessonUrl(next.id, s.path || 'foundations')}>
              {returning ? 'Resume learning' : 'Start learning'}
              <ArrowRight />
            </a>
            {returning ? (
              <a className="btn secondary" href={review ? '#/practice/review' : '#/progress'}>
                <GraduationCap />
                {review ? 'Review (' + review + ')' : 'My progress'}
              </a>
            ) : (
              <a className="btn secondary" href="#/level">
                <Compass />
                Find my level
              </a>
            )}
          </div>
          {returning && (
            <p className="last-study">
              Up next · <a href={lessonUrl(next.id, s.path)}>{next.title}</a>
            </p>
          )}
        </div>
        <figure className="hero-art">
          <img
            src="./art/summit.webp"
            width="1536"
            height="1024"
            fetchPriority="high"
            alt="A trail winds up a mountain drawn as a mathematical surface."
          />
          <a href="#/lab/fields/terrain" className="fig-link">
            <Box />
            Explore in 3D
            <ArrowRight />
          </a>
        </figure>
      </section>
      <section className="home-paths">
        <SectionTitle to="#/topics" label="Browse all topics">
          Learning paths
        </SectionTitle>
        <div className="grid3 path-grid">
          {paths.map((p, i) => {
            const completed = p.lessons.filter((l) => s.done.includes(l.id)).length
            return (
              <a href={'#/path/' + p.id} className={'path-card ' + p.id} key={p.id}>
                <div className="eyebrow">Path 0{i + 1}</div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <img src={'./art/' + p.id + '.webp'} width="560" height="560" alt="" />
                <div className="path-meta">
                  <BookOpen /> {p.lessons.length} lessons <span>·</span> {p.topics.length} labs
                </div>
                {completed > 0 && <ProgressBar value={completed} total={p.lessons.length} />}
                <span className="circle">
                  <ArrowRight />
                </span>
              </a>
            )
          })}
        </div>
      </section>
      <section className="home-labs">
        <SectionTitle to="#/labs" label="View all labs">
          Featured visual labs
        </SectionTitle>
        <LabTiles list={['geometry', 'fields', 'signals'].map((id) => getChapter(id)!)} />
      </section>
      <section className="feature-pair">
        <a href="#/plan">
          <CalendarDays />
          <div>
            <h3>Four years of mathematics</h3>
            <p>
              Follow {lessons.length} lessons across eight terms, with practical projects along the way.
            </p>
          </div>
          <ArrowRight />
        </a>
        <a href="#/map">
          <Route />
          <div>
            <h3>Topic map</h3>
            <p>
              Choose a destination and follow a route through its prerequisites, starting with what you
              still need.
            </p>
          </div>
          <ArrowRight />
        </a>
        <a href="#/challenges">
          <Target />
          <div>
            <h3>Figure challenges</h3>
            <p>
              Move a point, balance an equation or change a wave. Solve one visual problem for every
              lesson.
            </p>
          </div>
          <ArrowRight />
        </a>
        <a href="#/books">
          <Library />
          <div>
            <h3>Study offline</h3>
            <p>
              Download the illustrated book or save a single chapter with its exercises and solutions.
            </p>
          </div>
          <ArrowRight />
        </a>
        <a href="#/projects">
          <Waypoints />
          <div>
            <h3>Chapter projects</h3>
            <p>
              Plan a delivery, calibrate a camera or model a fleet of bikes. Try six problems per project.
            </p>
          </div>
          <ArrowRight />
        </a>
        <a href="#/films">
          <CirclePlay />
          <div>
            <h3>Short films</h3>
            <p>Watch a narrated model change, then open the lab at any step to try it yourself.</p>
          </div>
          <ArrowRight />
        </a>
        <a href="#/reference">
          <Sigma />
          <div>
            <h3>Formula reference</h3>
            <p>Look up a rule, work through an example or test your memory with recall mode.</p>
          </div>
          <ArrowRight />
        </a>
        <a href="#/community">
          <MessagesSquare />
          <div>
            <h3>Learn with others</h3>
            <p>Share a proof, compare a simulation or ask for a hint in the community.</p>
          </div>
          <ArrowRight />
        </a>
      </section>
    </>
  )
}
