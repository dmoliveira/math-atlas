import { lazy, Suspense } from 'react'
import { parent } from '../content/catalog.ts'
import type { Lesson } from '../content/model.ts'
import { LoadGuard } from './LoadGuard.tsx'

type Hints = Record<string, Record<string, string>>
const chapters = import.meta.glob<Hints>('../feedback/*.ts', { import: 'default' })

function load(chapter: string) {
  return lazy(async () => {
    const messages = await chapters['../feedback/' + chapter + '.ts']()
    return {
      default: ({ id, answer }: { id: string; answer: string }) => <>{messages[id][answer]}</>,
    }
  })
}
const cache = new Map<string, ReturnType<typeof load>>()

export function ChoiceHelp({ lesson, answer }: { lesson: Lesson; answer: string }) {
  const chapter = parent(lesson).id
  if (!cache.has(chapter)) cache.set(chapter, load(chapter))
  const Note = cache.get(chapter)!
  return (
    <LoadGuard notice={false}>
      <Suspense fallback="Loading a hint…">
        <Note id={lesson.id} answer={answer} />
      </Suspense>
    </LoadGuard>
  )
}
