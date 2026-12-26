import { numbers } from './numbers.ts'
import { algebra } from './algebra.ts'
import { geometry } from './geometry.ts'
import { functions } from './functions.ts'
import type { Chapter, Lesson } from './model.ts'

export const chapters: Chapter[] = [numbers, algebra, geometry, functions]
export const lessons = chapters.flatMap((c) => c.lessons)
export const getChapter = (id: string) => chapters.find((c) => c.id === id)
export const getLesson = (id: string) => lessons.find((l) => l.id === id)
export const parent = (l: Lesson) => chapters.find((c) => c.lessons.includes(l))!
