import { fundamentals } from './fundamentals.tsx'
import { computing } from './computing.tsx'
import { systems } from './systems.tsx'
import { surfaces } from './surfaces.tsx'
import type { Experiment } from './plot.tsx'

export const experiments: Record<string, Experiment> = {
  ...fundamentals,
  ...computing,
  ...systems,
  ...surfaces,
}
export const guide: Record<string, string> = {
  numbers:
    'Both strips use the same whole. Each mark along the bottom is one whole unit. The second strip subdivides every piece without changing the amount.',
  algebra:
    'The green and orange lines both follow y = mx + b. The point marks their intersection when it lies in the window. The lines can also meet beyond the edges.',
  geometry:
    'On a circle of radius 1, cosine gives the horizontal position and sine the vertical one. The graph at right shows both as the angle changes.',
  functions:
    'The dashed curve is f(x). Compare it with the solid curve s f(x − h) + k. The dot marks the shifted image of the original point at x = 0.',
  derivatives:
    'The green curve is f(x) = x². The solid secant joins two points. The dashed line is the exact tangent. At h = 0 the secant is undefined, but the limiting slope exists.',
  integrals:
    'The orange curve is y = x². Each rectangle uses one sample from its slice. Area equals the sum of all heights times their common width.',
  linear:
    'Move the entries of the matrix with rows (a, b) and (c, d). The blue and orange vectors are the images of the two unit axes. The shaded area is the absolute determinant.',
  probability:
    'Assume independent trials with the same success probability. Each bar gives the probability of that many successes. Counts above the number of trials have probability zero.',
  logic:
    'Set either input to false (0) or true (1). The table highlights your input row. Compare all four rows to decide whether two expressions are equivalent.',
  graphs:
    'All edges work in both directions. A solid line marks a cheapest route from A to D. The direct dashed or solid link crosses B–C without a junction. Ties show one optimal path.',
  algorithms:
    'Compare exact operation counts for two model algorithms. The horizontal scale expands as n grows. The multiplier changes the crossover without changing asymptotic order.',
  numerical:
    'Approximate the positive root of x² − c. Each orange tangent meets the horizontal axis at the next guess. The blue dot marks the latest estimate.',
  data: 'The line is y = mx + b. Dashed verticals mark residuals for seven observations at x = 0 through 6. Compare your settings with the least-squares values.',
  complex:
    'A and B are two complex numbers. The orange product multiplies their radii and adds their angles. A dashed circle shows radius one. Axes may rescale to keep the product visible.',
  fields:
    'Choose a surface and move the point. The saddle is (x² − y²)/2 and the bowl is (x² + y²)/2. Terrain combines two Gaussian hills. Ripples use cos(2.4r), where r is distance from the origin.',
  dynamics:
    'An ideal spring starts one unit from rest position with zero velocity. It obeys x″ + 2ζω₀x′ + ω₀²x = 0. Compare with the dashed critically damped response.',
  signals:
    'The green cosine runs for one second. Orange dots are uniform samples, including both endpoints. The dashed blue curve appears when a lower frequency fits the same samples.',
  control:
    'The model y′ = −y + K(1 − y) starts at zero. The horizontal target is 1. The solid curve is exact. Orange Euler steps can leave the plot if the numerical method becomes unstable.',
  optimization:
    'The loss is (x² + 3y²)/2. Starting from (1.5, 1), each step multiplies x by 1 − η and y by 1 − 3η. The trace stops at the grid boundary. Readouts continue for all steps.',
  stochastic:
    'The state probabilities always sum to one. Green is A and blue is B. The horizontal dashed line shows the stationary probability of A when it is unique.',
}
