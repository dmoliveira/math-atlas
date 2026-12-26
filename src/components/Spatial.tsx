import { lazy, Suspense } from 'react'
import { ArrowRight, Box } from 'lucide-react'
import { getLesson, parent } from '../content/catalog.ts'
import { getPath, lessonUrl } from '../content/paths.ts'
import { models, modelLink, type Model } from '../spatial/catalog.ts'
import { useStudy } from '../lib/study.tsx'
import { loadGuides } from '../lib/guides.ts'
import { Breadcrumbs, Heading, Save } from './Elements.tsx'
import { LoadGuard } from './LoadGuard.tsx'
import './spatial.css'

const Gallery = lazy(async () => {
  const { Stage, drawings } = await import('../spatial/render.tsx')
  return {
    default: function Models() {
      return (
        <div className="grid3 lab-tiles spatial-grid">
          {models.map((m) => {
            const lesson = getLesson(m.id)!
            const c = parent(lesson)
            return (
              <article className="lab-tile" key={m.id}>
                <a href={modelLink(m.id)}>
                  <div className="thumb">
                    <Stage
                      drawing={drawings[m.id](m.values[m.id === 'sample-spaces' ? 1 : 2], m.view).drawing}
                    />
                  </div>
                  <div className="lab-name">
                    <div className="eyebrow">3D · {c.title}</div>
                    <h3>
                      {m.title}
                      <ArrowRight />
                    </h3>
                  </div>
                </a>
                <Save compact id={'model/' + m.id} />
              </article>
            )
          })}
        </div>
      )
    },
  }
})
export function SpatialGrid() {
  return (
    <LoadGuard notice>
      <Suspense fallback={<p>Drawing the models…</p>}>
        <Gallery />
      </Suspense>
    </LoadGuard>
  )
}
export function Models() {
  return (
    <div className="page models">
      <Breadcrumbs items={[['Visual labs', '#/labs']]} />
      <Heading
        kicker="Spatial reasoning"
        title="3D lesson models"
        description="Turn a diagram in space, then check the same setting in two dimensions. Drag to rotate, choose a viewpoint or adjust the angles with the keyboard."
      >
        <a className="link" href="#/labs">
          <Box />
          Browse all labs
          <ArrowRight />
        </a>
      </Heading>
      <SpatialGrid />
    </div>
  )
}

const views = new Map<string, ReturnType<typeof makeView>>()
function makeView(m: Model) {
  const lesson = getLesson(m.id)!
  return lazy(async () => {
    const [{ default: Viewer }, chapter] = await Promise.all([
      import('./Viewer.tsx'),
      loadGuides(parent(lesson).id),
    ])
    return {
      default: ({ raw, back }: { raw?: string; back: string }) => (
        <Viewer m={m} g={chapter[m.id]} raw={raw} back={back} />
      ),
    }
  })
}
export function ModelPage({ model: m, raw }: { model: Model; raw?: string }) {
  const { s } = useStudy()
  if (!views.has(m.id)) views.set(m.id, makeView(m))
  const Component = views.get(m.id)!
  const lesson = getLesson(m.id)!
  const track = getPath(s.path)
  const back = lessonUrl(m.id, track?.lessons.includes(lesson) ? track.id : undefined)
  return (
    <div className="page model-page">
      <Breadcrumbs
        items={[
          ['3D models', '#/models'],
          [lesson.title, back],
        ]}
      />
      <Heading kicker={'3D · ' + parent(lesson).title} title={m.title} description={m.prompt}>
        <Save id={'model/' + m.id} />
      </Heading>
      <LoadGuard notice>
        <Suspense fallback={<p>Loading the model…</p>}>
          <Component back={back} raw={raw} />
        </Suspense>
      </LoadGuard>
    </div>
  )
}
