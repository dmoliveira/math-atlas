import { task, type ChapterTasks } from './task.ts'

export default {
  errors: task(
    'Measure a residual',
    'A root finder returns x = 1.73 for x² − 3 = 0. What is the absolute residual at that candidate?',
    'residual',
    0.0071,
    'Substitute the candidate into the equation and take the absolute value. This measures the error in the function value.',
    'Squaring gives 2.9929. The function value is 2.9929 − 3 = −0.0071, giving an absolute residual of 0.0071. The distance to the root is a different quantity.',
  ),
  bisection: task(
    'Keep a root bracketed',
    'For f(x) = x² − 3, start with [1, 2]. Perform two bisection updates while retaining opposite signs at the endpoints. What is the upper endpoint now?',
    'x',
    1.75,
    'Test 1.5 first. Keep the half with a sign change, then test its midpoint.',
    'The first midpoint has value −0.75, so keep [1.5, 2]. The second midpoint is 1.75 and gives 0.0625. The new bracket is [1.5, 1.75].',
  ),
  newton: task(
    'Follow the tangent',
    'Newton’s method solves x² − 3 = 0 starting from x = 2. What is the first updated estimate?',
    'x',
    1.75,
    'Find the function value and derivative at the starting point. Subtract their ratio from the starting point.',
    'Here f(2) = 1 and f′(2) = 4. The tangent crosses zero at 2 − 1/4 = 1.75. Substitution gives a much smaller residual of 0.0625.',
  ),
  interpolation: task(
    'Replace the curve with a chord',
    'A solver knows f(1) = −2 and f(2) = 1. At which x does the straight line through these two samples cross zero?',
    'x',
    5 / 3,
    'The vertical change is three units. How far through that change is zero?',
    'Reaching zero requires a rise of 2 out of 3 units. Move two thirds of the way from 1 to 2. The estimate is 1 + 2/3 = 5/3.',
  ),
  differences: task(
    'Estimate a slope from samples',
    'A solver records f(1.9) = 0.61 and f(2.1) = 1.41. Using the centred difference, estimate f′(2).',
    'slope',
    4,
    'The samples lie 0.1 to either side. Divide by the full separation of the two sample positions.',
    'The output change is 1.41 − 0.61 = 0.8. The two inputs differ by 0.2, so the slope estimate is 0.8/0.2 = 4.',
  ),
  trapezoids: task(
    'Integrate a signed residual',
    'A root finder samples f(x) = x² − 3 at x = 1, 1.5 and 2. Apply the composite trapezoidal rule to estimate the signed integral over [1, 2].',
    'integral',
    -0.625,
    'Use two intervals of width 0.5. The middle sample contributes to both trapezoids.',
    'The heights are −2, −0.75 and 1. The estimate is 0.5 × (−2/2 − 0.75 + 1/2) = −0.625. Negative area dominates on this interval.',
  ),
} satisfies ChapterTasks
