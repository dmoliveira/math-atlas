import { numbers } from './numbers.ts'
import { algebra } from './algebra.ts'
import { geometry } from './geometry.ts'
import { functions } from './functions.ts'
import { derivatives } from './derivatives.ts'
import { integrals } from './integrals.ts'
import { linear } from './linear.ts'
import { probability } from './probability.ts'
import { logic } from './logic.ts'
import { graphs } from './graphs.ts'
import { algorithms } from './algorithms.ts'
import { numerical } from './numerical.ts'
import { data } from './data.ts'
import { complex } from './complex.ts'
import { fields } from './fields.ts'
import { dynamics } from './dynamics.ts'
import { signals } from './signals.ts'
import { control } from './control.ts'
import { optimization } from './optimization.ts'
import { stochastic } from './stochastic.ts'
import type { Chapter, Lesson } from './model.ts'

export const chapters: Chapter[] = [
  numbers,
  algebra,
  geometry,
  functions,
  derivatives,
  integrals,
  linear,
  probability,
  logic,
  graphs,
  algorithms,
  numerical,
  data,
  complex,
  fields,
  dynamics,
  signals,
  control,
  optimization,
  stochastic,
]
export const lessons = chapters.flatMap((c) => c.lessons)
export const getChapter = (id: string) => chapters.find((c) => c.id === id)
export const getLesson = (id: string) => lessons.find((l) => l.id === id)
export const parent = (l: Lesson) => chapters.find((c) => c.lessons.includes(l))!
