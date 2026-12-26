import { quantity } from './quantity.ts'
import { core } from './core.ts'
import { computing } from './computing.ts'
import { modelling } from './modelling.ts'
import { advanced } from './advanced.ts'
import type { Task } from './task.ts'
export const challenges: Record<string, Task> = {
  ...quantity,
  ...core,
  ...computing,
  ...modelling,
  ...advanced,
}
