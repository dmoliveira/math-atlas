import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { currentRoute } from './lib/location.ts'
import { getChapter, getLesson } from './content/catalog.ts'
import { Challenges, Challenge } from './components/Challenges.tsx'
import { Models, ModelPage } from './components/Spatial.tsx'
import { getModel } from './spatial/catalog.ts'
import { Books } from './components/Books.tsx'
import { Reference } from './components/Reference.tsx'
import { Worksheet } from './components/Worksheet.tsx'
import { sheetNumber } from './lib/worksheet.ts'
import { TopicMap } from './components/TopicMap.tsx'
import { getRoute } from './content/routes.ts'
import { getPath } from './content/paths.ts'
import { StudyProvider } from './lib/study.tsx'
import { Shell } from './components/Shell.tsx'
import { Home } from './components/Home.tsx'
import { Topics, LearningPath, ChapterPage, Plan, Community } from './components/Explore.tsx'
import { Project, Projects } from './components/Projects.tsx'
import { Placement, Practice, Session } from './components/Practice.tsx'
import { Progress, Saved } from './components/Personal.tsx'
import { LabPage, Labs, Films, Film } from './components/LabPages.tsx'
import StudyLesson from './components/Lesson.tsx'
import './style.css'

function pageFor(route: string): ReactNode {
  const [page, id, track, extra] = route.split('/')
  const c = getChapter(id),
    l = getLesson(id),
    p = getPath(id)
  const path = getPath(track)
  if (!extra) {
    switch (page) {
      case '':
        return <Home />
      case 'topics':
        return <Topics />
      case 'map':
        if ((!id || c) && !track) return <TopicMap chapter={c} />
        break
      case 'path':
        if (getRoute(id)) return <TopicMap chapter={getRoute(id)!.goal} />
        if (p) return <LearningPath path={p} />
        break
      case 'level':
        return <Placement />
      case 'plan':
        return <Plan />
      case 'chapter':
        if (c) return <ChapterPage chapter={c} track={path?.topics.includes(c) ? track : undefined} />
        break
      case 'projects':
        if (!id) return <Projects />
        break
      case 'project':
        if (c) {
          const start = c.lessons.find((item) => item.id === track)
          if (!track || start) return <Project chapter={c} start={start} />
        }
        break
      case 'lesson':
        if (l) return <StudyLesson lesson={l} track={path?.lessons.includes(l) ? track : undefined} />
        break
      case 'books':
        return <Books />
      case 'reference':
        if ((!id || c) && !track) return <Reference chapter={c} />
        break
      case 'sheet': {
        const number = sheetNumber(track)
        if (c && number) return <Worksheet chapter={c} version={number} />
        break
      }
      case 'challenges':
        if ((!id || c) && !track) return <Challenges chapter={c} />
        break
      case 'challenge':
        if (l && !track) return <Challenge lesson={l} />
        break
      case 'practice':
        if (!id) return <Practice />
        if (['mixed', 'review', 'saved'].includes(id) || c) return <Session mode={id} />
        break
      case 'models':
        if (!id) return <Models />
        break
      case 'model': {
        const model = getModel(id)
        if (model) return <ModelPage model={model} raw={track} />
        break
      }
      case 'labs':
        return <Labs />
      case 'lab':
        if (c) return <LabPage chapter={c} terrain={track === 'terrain'} />
        break
      case 'films':
        return <Films />
      case 'film':
        if (c) return <Film chapter={c} />
        break
      case 'saved':
        return <Saved />
      case 'progress':
        return <Progress />
      case 'community':
        return <Community />
    }
  }
  return (
    <div className="page reading">
      <h1>Page not found</h1>
      <p>This address does not match a page in the atlas.</p>
      <a href="#/topics" className="link">
        Browse all topics
      </a>
    </div>
  )
}
function App() {
  const [route, set] = useState(currentRoute)
  useEffect(() => {
    const update = () => set(currentRoute())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])
  useLayoutEffect(() => {
    const title = document.querySelector('main h1')?.textContent
    document.title =
      route && title ? title + ' · Math Atlas' : 'Math Atlas · Mathematics, from the ground up'
    const main = document.getElementById('main')
    if (route) main?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [route])
  return (
    <StudyProvider>
      <Shell route={route}>{pageFor(route)}</Shell>
    </StudyProvider>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
