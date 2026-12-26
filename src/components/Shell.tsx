import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Box,
  ChartNoAxesColumn,
  ChevronRight,
  Heart,
  Menu,
  Search,
  X,
} from 'lucide-react'
import { currentRoute } from '../lib/location.ts'
import { useStudy } from '../lib/study.tsx'
import { chapters, lessons, parent } from '../content/catalog.ts'
import { paths, studyUrl, REPO, SUPPORT, FORUM } from '../content/paths.ts'
import { models } from '../spatial/catalog.ts'
import { Logo } from './Elements.tsx'
const nav = [
  ['Home', ''],
  ['Topics', 'topics'],
  ['Visual labs', 'labs'],
  ['Practice', 'practice'],
  ['Community', 'community'],
]
const searchIndex = [
  ...paths.map((p) => ({ title: p.title, type: 'Path', url: 'path/' + p.id, extra: p.summary })),
  ...chapters.map((c) => ({ title: c.title, type: 'Topic', url: 'chapter/' + c.id, extra: c.summary })),
  ...chapters.map((c) => ({ title: c.labTitle, type: 'Lab', url: 'lab/' + c.id, extra: c.title })),
  ...models.map((m) => ({
    title: m.title,
    type: '3D model',
    url: 'model/' + m.id,
    extra: '3D ' + m.id + ' ' + m.prompt,
  })),
  ...lessons.map((l) => ({
    title: l.title,
    type: 'Lesson',
    url: 'lesson/' + l.id,
    extra: parent(l).title + ' ' + l.intuition + ' ' + l.explanation,
  })),
  ...chapters.map((c) => ({
    title: c.project[0],
    type: 'Project',
    url: 'project/' + c.id,
    extra: c.project[1],
  })),
  ...[
    ['Topic map and prerequisite routes', 'map'],
    ['Four-year study plan', 'plan'],
    ['Saved pages and notes', 'saved'],
    ['My progress and backup', 'progress'],
    ['Find my level', 'level'],
    ['Community', 'community'],
    ['Chapter projects and applications', 'projects'],
    ['Figure challenges and visual practice', 'challenges'],
    ['Practice and review', 'practice'],
    ['Printable problem sets and worksheets', 'sheet/numbers/1'],
    ['3D lesson models', 'models'],
    ['Video library', 'films'],
    ['Offline library, booklets and PDF', 'books'],
    ['Formula reference and recall', 'reference'],
  ].map(([title, url]) => ({ title, url, type: 'Page', extra: '' })),
]
export const normalise = (v: string) =>
  v
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replaceAll('iz', 'is')
    .replaceAll('maths', 'math')
    .replace(/[’'‘]/g, '')
    .replaceAll('-', ' ')
function QuickSearch({ close }: { close: () => void }) {
  const { s } = useStudy()
  const ref = useRef<HTMLDialogElement>(null)
  const [q, update] = useState('')
  const norm = normalise(q)
  const listed = norm
    ? searchIndex
        .map((x) => ({
          ...x,
          score: normalise(x.title).includes(norm) ? 2 : normalise(x.extra).includes(norm) ? 1 : 0,
        }))
        .filter((x) => x.score)
        .sort((a, b) => b.score - a.score)
    : searchIndex.filter((x) =>
        [
          'level',
          'plan',
          'lab/fields',
          'lesson/fractions',
          'lesson/difference-quotient',
          'chapter/algorithms',
          'films',
        ].includes(x.url),
      )
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    d.querySelector('input')?.focus()
    return () => d.close()
  }, [])
  return (
    <dialog
      className="search-modal"
      aria-label="Search the atlas"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
      onKeyDown={(e) => {
        const active = document.activeElement
        const results = Array.from(ref.current!.querySelectorAll<HTMLElement>('input, a'))
        const idx = results.indexOf(active as HTMLElement)
        if (e.key === 'Enter' && idx === 0 && results[1]) {
          e.preventDefault()
          results[1].click()
        }
        if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
          e.preventDefault()
          results[
            Math.max(0, Math.min(results.length - 1, idx + (e.key === 'ArrowUp' ? -1 : 1)))
          ]?.focus()
        }
      }}
    >
      <div>
        <div className="dialog-input">
          <Search />
          <input
            aria-label="Search lessons, labs and projects"
            placeholder="Search lessons, labs and projects…"
            type="search"
            value={q}
            onChange={(e) => update(e.target.value)}
          />
          <button aria-label="Close search" className="icon-btn" onClick={close}>
            <X />
          </button>
        </div>
        <div className="search-results">
          <div className="eyebrow" role="status">
            {norm ? listed.length + ' results' : 'Suggested destinations'}
          </div>
          {listed.map((x) => (
            <a key={x.url} href={studyUrl(x.url, s.path)} onClick={close}>
              {x.type === 'Lab' ? <Box /> : <BookOpen />}
              {x.title}
              <small>{x.type}</small>
              <ChevronRight />
            </a>
          ))}
          {listed.length === 0 && <p>Try “slope”, “graphs” or “Fourier”.</p>}
        </div>
      </div>
    </dialog>
  )
}
export function Shell({ route, children }: { route: string; children: ReactNode }) {
  const { s, problem } = useStudy()
  // The browser can have a new URL before the lesson has rendered. Mount a
  // panel only on its own page, so focusing the reader never steals its focus.
  const [panel, setPanel] = useState<{ view: 'menu' | 'search'; route: string } | null>(null)
  const overlay = panel?.route === route ? panel.view : null
  const menu = overlay === 'menu'
  const [page] = route.split('/')
  const active =
    (
      {
        chapter: 'topics',
        project: 'topics',
        projects: 'topics',
        path: 'topics',
        map: 'topics',
        plan: 'topics',
        lesson: 'topics',
        lab: 'labs',
        models: 'labs',
        model: 'labs',
        films: 'labs',
        level: 'practice',
        sheet: 'practice',
        challenges: 'practice',
        challenge: 'practice',
        reference: 'topics',
        books: 'topics',
        film: 'labs',
      } as Record<string, string>
    )[page] ?? page
  const links = nav.map(([label, id]) => (
    <a
      key={id}
      aria-current={active === id ? 'page' : undefined}
      href={'#/' + id}
      onClick={() => setPanel(null)}
    >
      {label}
    </a>
  ))
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanel(null)
      if (document.querySelector('dialog[open]')) return
      if (
        e.target instanceof HTMLElement &&
        (e.target.matches('textarea,input,select') || e.target.isContentEditable)
      )
        return
      if ((e.key === '/' && !e.ctrlKey && !e.metaKey) || ((e.ctrlKey || e.metaKey) && e.key === 'k')) {
        e.preventDefault()
        setPanel({ view: 'search', route: currentRoute() })
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  useEffect(() => {
    const destination = currentRoute()
    setPanel((previous) => (previous?.route === destination ? previous : null))
  }, [route])
  return (
    <>
      <button className="skip" onClick={() => document.getElementById('main')?.focus()}>
        Skip to content
      </button>
      <header className="top no-print">
        <div className="wrap header">
          <Logo />
          <nav className="nav" aria-label="Main">
            {links}
          </nav>
          <div className="head-tools">
            <button
              className="search-btn"
              aria-label="Search"
              onClick={() => setPanel({ view: 'search', route: currentRoute() })}
            >
              <Search />
              <span>Search</span>
              <kbd>/</kbd>
            </button>
            <a
              href="#/saved"
              className="icon-btn saved-link"
              title="Bookmarks and notes"
              aria-label="Bookmarks and notes"
              aria-current={page === 'saved' ? 'page' : undefined}
            >
              <Bookmark />
              {s.saved.length > 0 && <i />}
            </a>
            <a
              href="#/progress"
              className="progress-link"
              title="My progress"
              aria-label="My progress"
              aria-current={page === 'progress' ? 'page' : undefined}
            >
              <ChartNoAxesColumn />
              <span>My progress</span>
            </a>
            <button
              aria-label={menu ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menu}
              className="icon-btn menu-toggle"
              onClick={() => setPanel(menu ? null : { view: 'menu', route: currentRoute() })}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {menu && (
          <nav aria-label="Mobile navigation" className="mobile-menu">
            {links}
            <a href="#/saved">Bookmarks & notes</a>
            <a href="#/progress">My progress</a>
          </nav>
        )}
      </header>
      {problem && (
        <div className="alert" role="alert">
          {problem}
        </div>
      )}
      <main id="main" tabIndex={-1} className="wrap" key={route}>
        {children}
      </main>
      <footer className="no-print">
        <div className="wrap footer">
          <div>
            <Logo />
            <p>Free, open mathematics for curious minds.</p>
          </div>
          <div>
            <h3>Study</h3>
            <a href="#/topics">All topics</a>
            <a href="#/map">Topic map</a>
            <a href="#/plan">Four-year plan</a>
            <a href="#/reference">Formula reference</a>
            <a href="#/projects">Chapter projects</a>
            <a href="#/books">Offline library</a>
            <a href="#/models">3D lesson models</a>
            <a href="#/films">Video library</a>
            <a href="#/practice">Practice</a>
            <a href="#/sheet/numbers/1">Problem sets</a>
          </div>
          <div>
            <h3>My atlas</h3>
            <a href="#/level">Find my level</a>
            <a href="#/challenges">Figure challenges</a>
            <a href="#/saved">Bookmarks & notes</a>
            <a href="#/progress">Progress & backup</a>
          </div>
          <div>
            <h3>Get involved</h3>
            <a href={FORUM}>
              Discussions <ArrowUpRight />
            </a>
            <a href={REPO}>
              GitHub <ArrowUpRight />
            </a>
            <a href={SUPPORT}>
              <Heart /> Support the project
            </a>
          </div>
        </div>
        <div className="wrap tail">
          © 2026 <a href="https://github.com/dmoliveira">dmoliveira</a>
          <span>·</span>
          <a href={REPO + '/blob/main/LICENSE'}>MIT licence</a>
          <span>·</span>Study data stays in your browser
        </div>
      </footer>
      {overlay === 'search' && <QuickSearch close={() => setPanel(null)} />}
    </>
  )
}
