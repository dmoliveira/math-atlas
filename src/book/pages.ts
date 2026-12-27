import { chapters } from '../content/catalog.ts'
import type { Chapter } from '../content/model.ts'

export const site = 'https://dmoliveira.github.io/math-atlas/'
export const url = (part: string) => site + '#/' + part

export const pagesPerLesson = 6
const perChapter = chapters[0].lessons.length
export const lessonPage = (index: number) => 2 + index * pagesPerLesson
export const firstKey = lessonPage(perChapter)
export const projectPage = firstKey + 2
export const firstStage = projectPage + 3
export const finalStage = firstStage + perChapter
export const firstTour = finalStage + 1
export const chapterPages = firstTour + perChapter - 1
export const bookPages = 2 + chapterPages * chapters.length
export const bookOffset = (chapter: Chapter) => 2 + chapterPages * chapters.indexOf(chapter)
