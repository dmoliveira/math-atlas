import {
  type ChapterGuides,
  guide,
  frame,
  graph,
  round,
  teal,
  orange,
  blue,
  lilac,
  jade,
  peach,
  mist,
  range,
  times,
  box,
  text,
} from './paper.tsx'
export default {
  riemann: guide(
    'Build an area from snapshots',
    ['Rectangles', 1, 40, 1, 5],
    (n) => {
      const p = graph(0, 2, 0, 4.5, 0.5, 1),
        w = 2 / n
      const a = range(n).reduce((s, i) => s + w * (w * i) ** 2, 0)
      return frame(
        p.draw(
          <>
            {times(n, (i) => p.bar(w * i, 0, w * (i + 1), (w * i) ** 2, i % 2 ? lilac : mist))}
            {p.curve((x) => x * x)}
            {times(n, (i) => p.dot(w * i, (w * i) ** 2, orange, Math.min(5, 35 / n)))}
          </>,
        ),
        'Left sum ' + round(a, 4) + ' · exact 8/3',
        'Each width is ' +
          round(w, 4) +
          '. Sampling the left edge misses about ' +
          round(8 / 3 - a, 4) +
          ' square units on this increasing curve.',
      )
    },
    'If a tap flows at 3 litres per minute for two minutes, it adds six litres. When the rate varies, split time into short intervals and pretend that the rate stays fixed on each one. Each contribution is a rate multiplied by a duration.',
    'Represent those contributions by rectangles. On an increasing curve the left height gives a lower estimate and the right height gives an upper estimate. With equal widths the middle heights cancel when we subtract the estimates. Their gap equals the width times the overall rise and tends to zero as the slices narrow.',
    'The sum of sampled heights alone changes its units and grows with the sample count. Multiply each height by its interval width. A nonuniform time grid needs a separate width for every term.',
    'For f(x) = x² on [0, 2], how many equal slices guarantee that the upper and lower rectangle sums differ by strictly less than 0.01? Justify the answer without computing either full sum.',
    'Write down the terms for three slices. Cross out the heights that occur in both sums.',
    [
      'The upper sum uses all right endpoints, the lower all left endpoints. Every interior sample cancels in the difference.',
      'Only the width 2/n times the endpoint difference 4 − 0 survives. The gap is 8/n.',
      'The strict requirement 8/n < 0.01 gives n > 800. The smallest whole number is 801.',
    ],
  ),
  antiderivatives: guide(
    'Add a constant to a whole curve',
    ['Starting height C', -3, 3, 0.25, 1],
    (c) => {
      const p = graph(-2, 2, -4, 8, 1, 2)
      return frame(
        p.draw(
          <>
            {p.curve((x) => x * x, blue, -2, 2, true, 2)}
            {p.curve((x) => x * x + c)}
            {p.dot(0, c)}
            {p.curve((x) => 2 * x - 1 + c, orange, 0.3, 1.7, false, 2.5)}
            {p.dot(1, 1 + c)}
          </>,
        ),
        'F(0) = ' + round(c) + ' · slope at 1 = 2',
        'The green graph is x² + C. Its tangent at x = 1 moves vertically but keeps its slope. Every choice has derivative 2x.',
      )
    },
    'A rate tells you how a quantity changes. It leaves the starting amount open. Two tanks filled by identical pumps can stay five litres apart throughout the experiment. Their volume functions differ by a constant.',
    'An antiderivative of f is a function F whose derivative is f. If F and G both work on an interval, the derivative of F − G is zero there. The mean value theorem then forces F − G to be constant. One known height is enough to fix that constant on the interval.',
    'The power antiderivative rule divides by the new exponent. For x⁻¹ this would divide by zero. On intervals avoiding zero, ln|x| has the required derivative 1/x.',
    'A particle has acceleration a(t) = 6t − 2, initial velocity 3 and initial position −1. Recover velocity and position. Where is the particle at time 2?',
    'Integrate twice. Use a new constant and a separate initial condition after each step.',
    [
      'An antiderivative of 6t − 2 is 3t² − 2t + C. The initial velocity fixes C = 3.',
      'Integrating again gives s(t) = t³ − t² + 3t + D. The initial position gives D = −1.',
      'At t = 2 the position is 8 − 4 + 6 − 1 = 9. Differentiating twice recovers the original acceleration.',
    ],
  ),
  'fundamental-theorem': guide(
    'Accumulate signed area',
    ['Upper limit b', 0, 5, 0.1, 3],
    (b) => {
      const p = graph(0, 5, -2, 3, 1, 1),
        f = (x: number) => x - 2
      return frame(
        p.draw(
          <>
            {p.area(f, 0, Math.min(b, 2), '#ffdec8')}
            {b > 2 && p.area(f, 2, b, mist)}
            {p.curve(f)}
            {p.ray(b, 0, b, f(b), blue, true)}
            {p.dot(b, f(b))}
          </>,
        ),
        'Area ' + round((b * b) / 2 - 2 * b) + ' · current rate ' + round(f(b)),
        b < 2
          ? 'The curve is below zero at the upper limit. Increasing the limit decreases the accumulated total.'
          : b === 2
            ? 'The total reaches its minimum where the rate switches from negative to positive.'
            : 'The positive area is paying back the initial negative contribution. At b = 4 the two cancel.',
      )
    },
    'Imagine a running total A(b) beginning at time zero. Move the endpoint slightly to the right. The thin new strip has area close to its width times the current height f(b). Dividing by that width gives the average height of the strip.',
    'If f is continuous, the average height tends to f(b) as the strip narrows. Hence A′(b) = f(b). Any other antiderivative F differs from this accumulation by a constant. Subtracting F at the two endpoints removes the constant and gives the definite integral.',
    'The integral of velocity gives displacement. Opposite directions cancel. To measure total distance, split at direction changes and integrate the magnitude of velocity.',
    'A vehicle has velocity v(t) = t − 2 m/s between times 0 and 5 s. Find the displacement, total distance and the first positive time the vehicle returns to its starting point.',
    'Use the crossing at t = 2 to divide the two triangular regions.',
    [
      'The first triangle contributes −2 m. The second contributes 3 × 3 / 2 = 4.5 m. Displacement is 2.5 m.',
      'Total distance counts both magnitudes, giving 2 + 4.5 = 6.5 m.',
      'The running displacement t²/2 − 2t vanishes at t = 0 and t = 4. The vehicle returns after four seconds.',
    ],
  ),
  substitution: guide(
    'Change the measuring scale',
    ['Upper limit b', 0, 2, 0.05, 1.5],
    (b) => {
      const p = graph(0, 2, 0, 20, 1, 5, [35, 27, 195, 167]),
        q = graph(1, 5, 0, 5, 1, 1, [298, 27, 193, 167]),
        u = 1 + b * b
      const f = (x: number) => 2 * x * (x * x + 1)
      return frame(
        <>
          {p.draw(
            <>
              {p.area(f, 0, b, mist)}
              {p.curve(f)}
              {p.dot(b, f(b))}
            </>,
          )}
          {q.draw(
            <>
              {q.area((x) => x, 1, u, '#dfe6ff')}
              {q.curve((x) => x, blue)}
              {q.dot(u, u)}
            </>,
          )}
        </>,
        'u = ' + round(u, 4) + ' · both integrals ≈ ' + round((u * u - 1) / 2, 4),
        'Left, integrate 2x(x² + 1) from 0 to b. Right, integrate u from 1 to 1 + b². Read the axis scales separately.',
      )
    },
    'Substitution reverses the chain rule. Look for an inner expression and a factor matching its rate of change. With u = x² + 1 the change in u is described by du = 2x dx. The factor 2x accounts for the stretching of the horizontal scale.',
    'The quantity 2x(x² + 1) dx becomes u du. A bound expressed as x = 0 now corresponds to u = 1, and x = b becomes u = b² + 1. Integrating the simpler expression gives u²/2 at the new endpoints. Differentiating after substitution checks the calculation.',
    'Use one variable throughout each integral. Changing the integrand to u while leaving bounds expressed in x usually gives a plausible answer for the wrong interval.',
    'Evaluate the integral of x/(1 + x²)² from 0 to 2. What fraction of the integral over the entire positive half-line is captured before 2?',
    'Choose u = 1 + x². There is only one x in the numerator, so keep the factor one half.',
    [
      'The new bounds are 1 and 5. The integral is one half the integral of u⁻², whose antiderivative is −1/u.',
      'The answer is (1 − 1/5)/2 = 2/5. Replacing 2 by B would give (1 − 1/(1 + B²))/2.',
      'As B grows without bound the second term tends to zero. The full integral is 1/2. The captured fraction is (2/5)/(1/2) = 4/5.',
    ],
  ),
  'geometric-series': guide(
    'Keep half of what remains',
    ['Number of terms', 1, 9, 1, 4],
    (n) => {
      const total = 1 - 2 ** -n
      return frame(
        <>
          {text(28, 42, '1/2 + 1/4 + 1/8 + …', teal, 23, 'start')}
          {box(28, 80, 464, 70, '#eaeee5', 0)}
          {times(n, (i) =>
            box(
              28 + 464 * (1 - 2 ** -i),
              80,
              464 * 2 ** (-i - 1),
              70,
              [jade, lilac, peach][i % 3],
              0,
              '#fffefa',
            ),
          )}
          {text(28, 184, '0', teal, 17)}
          {text(492, 184, '1', teal, 17)}
        </>,
        'Sum ' + round(total, 5) + ' · missing 1/' + 2 ** n,
        'Every new term covers half the current gap. The uncovered part tends to zero, even though no finite step fills the strip.',
      )
    },
    'Start with one half. Each new piece is half the previous length. You can count the pieces directly, or track what remains. After n additions the unfilled part is 1/2ⁿ, so the sum is 1 − 1/2ⁿ.',
    'For any first term a and ratio r, multiply a finite sum S by r. The shifted terms cancel in S − rS, leaving a − arⁿ. If r differs from one, divide by 1 − r. For |r| < 1 the last power tends to zero, which gives the infinite sum.',
    'Terms tending to zero are necessary for convergence, but they do not settle the question for arbitrary series. The geometric argument relies on one fixed ratio between successive terms.',
    'A ball drops from 2 m and rebounds to 60% of its previous height after each bounce. In this ideal model, what total distance does it travel? How much distance is still ahead when it reaches the ground for the third time?',
    'Count the first drop once. Count each later height twice, once up and once down.',
    [
      'The first drop contributes 2 m. The later up-and-down trips begin at 2 × 1.2 = 2.4 m with ratio 0.6.',
      'The full distance is 2 + 2.4/(1 − 0.6) = 8 m.',
      'The first three landings use 2 + 2.4 + 1.44 = 5.84 m. The remaining distance is 2.16 m.',
    ],
  ),
  taylor: guide(
    'Build a curve one term at a time',
    ['Polynomial degree', 0, 8, 1, 2],
    (n) => {
      const p = graph(-2, 2, -1, 8, 1, 2)
      function approx(x: number) {
        let term = 1,
          total = 1
        for (let i = 1; i <= n; i++) {
          term *= x / i
          total += term
        }
        return total
      }
      return frame(
        p.draw(
          <>
            {p.curve(Math.exp, blue, -2, 2, true, 2.6)}
            {p.curve(approx)}
            {p.dot(1, approx(1))}
          </>,
        ),
        'At 1, error ≈ ' + round(Math.abs(Math.E - approx(1)), 6),
        'The dashed curve is exp(x). At zero, the green polynomial matches ' +
          (n === 0
            ? 'only the value.'
            : n === 1
              ? 'the value and slope.'
              : 'the value and the first ' + n + ' derivatives.') +
          ' The fit is strongest near the centre.',
      )
    },
    'The simplest estimate near a known point is a constant. A tangent adds slope information. A quadratic adds the way the slope changes. Taylor polynomials continue this process by making more derivatives agree at the centre.',
    'At zero the kth derivative of xᵏ equals k factorial. Dividing by k! cancels this factor. Every derivative of exp(x) equals exp(x), so all the target values at zero are one. This gives the terms 1, x, x²/2, x³/6 and so on.',
    'Matching several derivatives gives local information. To rely on an estimate far from the centre, bound the omitted part. Some smooth functions even differ from their full Taylor series.',
    'Estimate exp(0.2) with terms up to degree three. Use the bound exp(t) < 1.23 for 0 ≤ t ≤ 0.2 to show that the error is below 0.0001.',
    'The fourth derivative is exp(t). The Taylor remainder is at most its maximum times 0.2⁴/4!.',
    [
      'The estimate is 1 + 0.2 + 0.2²/2 + 0.2³/6 = 1.221333… .',
      'The error is at most 1.23 × 0.0016 / 24 = 0.000082. This is smaller than 0.0001.',
      'The omitted terms are positive, so the exact value lies above the polynomial and below 1.221416.',
    ],
  ),
} satisfies ChapterGuides
