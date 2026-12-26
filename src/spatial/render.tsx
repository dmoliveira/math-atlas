import type { ReactNode } from 'react'
import { type View } from './camera.tsx'
import { fractions, measurement, helix, stairs, orientation, dice } from './foundations.tsx'
import { search, loops, leastSquares, tangent, cubature, curvature } from './advanced.tsx'
type SpatialModel = (value: number, view: View) => { drawing: ReactNode; caption: string; metric: number }
export const drawings: Record<string, SpatialModel> = {
  fractions,
  measurement,
  'unit-circle': helix,
  riemann: stairs,
  determinants: orientation,
  'sample-spaces': dice,
  'breadth-first': search,
  'cost-models': loops,
  'least-squares': leastSquares,
  'tangent-plane': tangent,
  'double-integrals': cubature,
  hessian: curvature,
}
export function Stage({ drawing, label }: { drawing: ReactNode; label?: string }) {
  return (
    <svg
      viewBox="0 0 640 400"
      className="spatial-drawing"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label || undefined}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawing}
    </svg>
  )
}
