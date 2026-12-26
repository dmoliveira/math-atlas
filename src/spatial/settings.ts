import type { Motion } from '../guides/paper.tsx'
import type { View } from './camera.tsx'

export type ModelSettings = [value: number, ...view: View]
export function allowed(v: number, [, min, max, step]: Motion) {
  const index = (v - min) / step
  return Number.isFinite(v) && min <= v && v <= max && Math.abs(Math.round(index) - index) < 1e-7
}
export function parseView(raw: string | undefined, dial: Motion, preset: View): ModelSettings {
  const fallback: ModelSettings = [dial[4], ...preset]
  if (!raw?.startsWith('v=')) return fallback
  const input = raw.slice(2).split(',')
  if (![1, 3].includes(input.length) || input.some((v) => !/^-?\d+(\.\d+)?$/.test(v))) return fallback
  const [value, yaw, tilt] = input.map(Number)
  if (!allowed(value, dial)) return fallback
  const n = Number((dial[1] + dial[3] * Math.round((value - dial[1]) / dial[3])).toFixed(6))
  if (input.length === 1) return [n, ...preset]
  if (
    !Number.isInteger(yaw) ||
    !Number.isInteger(tilt) ||
    yaw < -180 ||
    yaw > 180 ||
    tilt < 0 ||
    tilt > 90
  )
    return fallback
  return [n, yaw, tilt]
}
export function turn(v: number) {
  return ((((Math.round(v) + 180) % 360) + 360) % 360) - 180
}
