import { task, type ChapterTasks } from './task.ts'

export default {
  'level-curves': task(
    'Trace an isotherm',
    'A plate has temperature T(x, y) = 20 + x² − y². At x = 0.8, which nonnegative value of y lies on the 20-degree contour?',
    'm',
    0.8,
    'Set the temperature equal to the contour value and cancel the constant term.',
    'The contour satisfies x² − y² = 0. With x = 0.8, the possibilities are y = ±0.8. The specified nonnegative branch gives 0.8 m.',
  ),
  partials: task(
    'Move a sensor east',
    'The temperature on a plate is T(x, y) = 20 + x² − y². What is its partial derivative with respect to x at (0.5, 0.5)?',
    '°C/m',
    1,
    'Hold the second coordinate fixed. Only the x² term varies in this direction.',
    'Differentiating in x gives 2x. Substituting x = 0.5 gives 1 °C per metre. This is the local change for motion parallel to the x axis.',
  ),
  gradient: task(
    'Find the steepest warming',
    'At a sensor the temperature gradient is (1, −1) degrees per metre. What is the greatest directional derivative over all unit directions?',
    '°C/m',
    Math.sqrt(2),
    'A unit direction gives its largest dot product when aligned with the gradient.',
    'The maximum dot product equals the gradient length √(1² + (−1)²) = √2 ≈ 1.414. The maximising unit direction is (1, −1)/√2.',
  ),
  'tangent-plane': task(
    'Predict a nearby temperature',
    'At (0.5, 0.5) a plate has temperature 20 °C and gradient (1, −1) °C/m. Estimate temperature at (0.6, 0.3) using the tangent plane.',
    '°C',
    20.3,
    'Form the displacement from the known point, then add its dot product with the gradient to the known temperature.',
    'The displacement is (0.1, −0.2). The linear change is 1 × 0.1 + (−1) × (−0.2) = 0.3 °C. Add it to 20 to obtain 20.3 °C.',
  ),
  'double-integrals': task(
    'Average over the plate',
    'On the square −1 ≤ x, y ≤ 1, the temperature is T(x, y) = 20 + x² − y². What is the mean temperature over the square?',
    '°C',
    20,
    'Swapping x and y pairs every positive departure from 20 with an equal negative departure.',
    'The integrals of x² and y² over this symmetric square are equal. Only the constant contributes to the integral, giving 20 × 4 = 80. Dividing by area 4 gives 20 °C.',
  ),
  divergence: task(
    'Check a flux balance',
    'A model heat flux is F(x, y) = (−2x, 2y). What is its divergence at the sensor (0.5, 0.5)?',
    'divergence',
    0,
    'Add the first component’s x derivative and the second component’s y derivative.',
    'The two derivatives are −2 and 2. Their sum is zero everywhere. Local inflow along one axis balances outflow along the other, even where the flux itself is nonzero.',
  ),
} satisfies ChapterTasks
