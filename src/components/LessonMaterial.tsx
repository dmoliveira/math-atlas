import { lazy, Suspense, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Lesson } from '../content/model.ts'
import { parent } from '../content/catalog.ts'
import type { ChapterText } from '../lessons/text.ts'
import { Investigation } from './Investigation.tsx'
import { LoadGuard } from './LoadGuard.tsx'
import './lesson-material.css'

type Part = 'start' | 'explain' | 'example' | 'problems' | 'review'
type Props = { lesson: Lesson; part: Part; track?: string }

const files = import.meta.glob<ChapterText>(['../lessons/*.ts', '!../lessons/text.ts'], {
  import: 'default',
})
function chapterReader(chapter: string) {
  return lazy(async () => {
    const [texts, { Material }] = await Promise.all([
      files['../lessons/' + chapter + '.ts'](),
      import('./LessonParts.tsx'),
    ])
    return {
      default: (props: Props) => <Material {...props} text={texts[props.lesson.id]} />,
    }
  })
}
const readers = new Map<string, ReturnType<typeof chapterReader>>()

export function LessonMaterial(props: Props) {
  const id = parent(props.lesson).id
  if (!readers.has(id)) readers.set(id, chapterReader(id))
  const Reader = readers.get(id)!
  const first = props.part === 'start' || props.part === 'review'
  return (
    <LoadGuard notice={first}>
      <Suspense fallback={first ? <p role="status">Loading lesson material…</p> : null}>
        <Reader {...props} />
      </Suspense>
    </LoadGuard>
  )
}

export function StudyAid({ lesson, track }: { lesson: Lesson; track?: string }) {
  const [open, show] = useState(false)
  return (
    <details className="study-aid" onToggle={(e) => show(e.currentTarget.open)}>
      <summary>
        Review the method, try three problems and explore the project <ChevronDown />
      </summary>
      {open && (
        <>
          <LessonMaterial lesson={lesson} part="review" track={track} />
          <Investigation chapter={parent(lesson)} lesson={lesson} />
        </>
      )}
    </details>
  )
}
