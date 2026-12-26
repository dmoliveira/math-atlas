import { task } from './task.ts'
export const modelling = {
  // Data
  centres: task(
    'Adjust only the largest observation until the mean and median coincide.',
    8,
    'With five observations and a median of 4, what total would give a mean of 4?',
    'The total must be 20. The other four observations sum to 12, leaving 8 for the last value. The middle observation stays 4 throughout.',
  ),
  covariance: task(
    'Tilt the point cloud to obtain a population covariance of −2.',
    -0.5,
    'At zero trend the covariance vanishes. Compare the effect of a unit positive trend with its negative.',
    'The horizontal variance is 4 and the fixed residuals contribute zero covariance. A trend of −0.5 therefore gives 4 × (−0.5) = −2.',
  ),
  'least-squares': task(
    'Find either line whose sum of squared errors is 10 above the smallest possible sum.',
    [0, 2],
    'Find the best line first. Then try slopes at equal distances on opposite sides of its slope.',
    'The error is 4 + 10(m − 1)². It reaches 4 at slope 1. Both m = 0 and m = 2 give 14, showing the symmetry of the loss.',
  ),
  validation: task(
    'Select the complexity that gives the smallest error on the held-out validation examples.',
    4,
    'Watch the validation curve as the training curve keeps falling. Check both neighbours of its lowest point.',
    'Validation error falls to 2 at complexity 4 and rises to 2.32 on either side. Selecting the smallest training error would choose a much more complex model.',
  ),
  classification: task(
    'Set the lowest available threshold that produces no false positives.',
    0.62,
    'The threshold includes an observation exactly on the line. Move just beyond the highest negative score.',
    'The highest negative score is 0.61, so 0.62 is the first setting to exclude it. Three positives remain and precision reaches 1, but recall is only 3/5.',
  ),
  pca: task(
    'Choose the available axis with the greatest projected variance.',
    45,
    'Line up the axis with the long direction of the cloud, then compare the neighbouring angles.',
    'The 45° axis gives variance 8.5, larger than at either neighbouring setting. The perpendicular direction at 135° keeps only 0.5. The exact optimum can lie between slider stops.',
  ),
  // Complex numbers
  'imaginary-unit': task(
    'Find the first positive power after one complete revolution that points straight down.',
    7,
    'A full cycle uses four quarter-turns. Starting again at 1, count the extra turns needed to reach −i.',
    'Four turns return to 1 and three more reach −i. Thus i⁷ = i⁴i³ = −i. The earlier exponent 3 points the same way before a full cycle.',
  ),
  conjugates: task(
    'Put the original point in the lower half-plane and make its product with its conjugate 13.',
    -3,
    'The real coordinate is 2. Subtract its square from the product to find the square of the imaginary coordinate.',
    'The product is 4 + b². To reach 13, b² must be 9, and the lower half-plane selects b = −3.',
  ),
  polar: task(
    'Keep the direction fixed and make the real part exactly −1.',
    2,
    'The real coordinate is r cos(120°). The cosine equals −1/2.',
    'A radius of 2 gives 2 × (−1/2) = −1. The imaginary coordinate is then √3 and the point lies in the second quadrant.',
  ),
  'euler-form': task(
    'Undo the first rotation so that the product lands back at +1 on the real axis.',
    -45,
    'Rotations multiply by adding angles. The first factor contributes a positive eighth-turn.',
    'A second turn of −45° cancels the first 45°. The product has unit length and angle zero, so it is 1.',
  ),
  'roots-unity': task(
    'Space the roots exactly 30° apart on the unit circle.',
    12,
    'Divide one complete revolution by the gap between consecutive roots.',
    'Twelve equal steps of 30° cover 360°. The last step returns to the first root, so the circle contains twelve distinct roots.',
  ),
  phasors: task(
    'Combine the two unit phasors to obtain an amplitude equal to just one of them.',
    120,
    'The short diagonal of the parallelogram must have unit length. Its squared length is 2 + 2 cos θ.',
    'A 120° separation gives cosine −1/2. The squared amplitude is 2 − 1 = 1, so the resulting amplitude is also 1.',
  ),
  // Multivariable calculus
  'level-curves': task(
    'Raise the slice until its circular contour has diameter 2.',
    0.5,
    'The diameter is twice the radius. Use r² = 2c to translate the desired radius into a height.',
    'A diameter of 2 means r = 1. The bowl has height r²/2, so the slice must be at c = 0.5.',
  ),
  partials: task(
    'Put the marker where the slice has the same height as at x = 1 but the opposite slope.',
    -1,
    'The slice is symmetric about x = 0. Reflect the input while holding the other coordinate fixed.',
    'The fixed slice has height x²/2 + 0.125. Both inputs ±1 give 0.625. At x = −1 the partial derivative is −1.',
  ),
  gradient: task(
    'Find the direction on the five-degree dial that gives the fastest increase.',
    55,
    'Align the unit arrow with the gradient (3, 4). The exact direction lies between 50° and 55°.',
    'The dot product is greatest in the gradient direction, about 53.13°. On this dial 55° is closest and gives a rate of about 4.997, just below 5.',
  ),
  'tangent-plane': task(
    'Move in the negative x direction until the surface stands exactly 0.125 above its tangent plane.',
    -0.5,
    'On this slice the height difference is h²/2. Pay attention to which way you move.',
    'A gap of 1/8 requires h² = 1/4. The negative step is −0.5. The plane has height 0.125 and the surface has height 0.25.',
  ),
  'double-integrals': task(
    'Choose the coarsest square grid whose midpoint volume is within 0.01 of 2/3.',
    5,
    'Check the whole grid each time. The slider controls cells along each side, so the number of columns is its square.',
    'With four cells per side the error is 1/96, slightly above 0.01. Five give 25 columns and an error of 1/150, about 0.00667.',
  ),
  divergence: task(
    'Keep the rotation but remove all local expansion and contraction.',
    0,
    'Watch the radial component. What happens to the net outward flux when every arrow is tangent to a circle?',
    'With radial strength zero the field rotates without a source or sink. The divergence is 2a = 0 even though arrows away from the origin still move.',
  ),
  // Differential equations
  'rate-laws': task(
    'Choose the starting value that produces a completely horizontal solution.',
    2,
    'The initial slope follows y′ = 2 − y. Set it to zero.',
    'At y = 2 the rate is zero. The constant function y(t) = 2 satisfies the equation at every time.',
  ),
  separation: task(
    'Set the half-life so that precisely 25 of the original 100 units remain after three time units.',
    1.5,
    'How many halvings take 100 to 25? Divide the elapsed time into that many equal intervals.',
    'Two halvings give 100 → 50 → 25. A half-life of 1.5 places the second halving at time 3.',
  ),
  equilibria: task(
    'Find the positive initial population that never changes in this model.',
    10,
    'The growth rate is a product. The population itself must be positive, so make the other factor zero.',
    'For y = 10, the factor 1 − y/10 is zero. The other equilibrium is y = 0, which the question excludes.',
  ),
  'euler-step': task(
    'Use a step size that makes the numerical solution hit zero on its very first update.',
    4,
    'For y′ = −y, the Euler update multiplies by 1 − h. There are four time units in the interval.',
    'Four steps give h = 1, so the multiplier vanishes. The exact solution stays positive. The zero is a numerical artefact of this step size.',
  ),
  oscillation: task(
    'Choose a phase where the oscillator crosses the centre at full speed in the positive direction.',
    270,
    'The position is zero twice per period. Check the sign of the velocity at each crossing.',
    'At 90° the velocity is −1. At 270° the position is zero again and the velocity is +1. The direction distinguishes the two crossings.',
  ),
  damping: task(
    'Find the boundary between oscillatory and non-oscillatory decay.',
    1,
    'Look for the moving curve that matches the dashed critical reference.',
    'A damping ratio of 1 makes the two characteristic roots coincide. Smaller positive ratios produce oscillations. Larger ratios give two real decay rates.',
  ),
}
