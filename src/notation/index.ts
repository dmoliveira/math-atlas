import { quantity } from './quantity.ts'
import { core } from './core.ts'
import { computing } from './computing.ts'
import { modelling } from './modelling.ts'
import { advanced } from './advanced.ts'
import type { Reading } from './read.ts'
export const readings: Record<string, Reading> = {
  ...quantity,
  ...core,
  ...computing,
  ...modelling,
  ...advanced,
}
