import {
  type ChapterGuides,
  guide,
  frame,
  graph,
  teal,
  orange,
  blue,
  jade,
  peach,
  mist,
  ink,
  line,
  text,
  box,
  times,
  round,
} from './paper.tsx'
export default {
  errors: guide(
    'Keep the error fixed, change the scale',
    ['Reference size', 1, 25, 1, 5],
    (r) =>
      frame(
        <>
          {text(29, 35, 'True length', teal, 19, 'start')}
          {text(487, 35, r + ' cm', ink, 19, 'end')}
          {box(29, 57, 17 * r, 36, jade, 4)}
          {text(29, 137, 'Measured length', orange, 19, 'start')}
          {text(487, 137, r + 1 + ' cm', ink, 19, 'end')}
          {box(29, 158, 17 * r + 17, 36, peach, 4)}
          {line(29 + 17 * r, 112, 29 + 17 * r, 207, ink, 2, true)}
        </>,
        '1 cm absolute · ' + round(100 / r, 3) + '% relative',
        'The measurement is always one centimetre too long. Compare that fixed difference with the true length before judging its importance.',
      ),
    'Choose a reference value and state its units. Signed error tells you which way the estimate missed. Absolute error measures the size of the miss. Relative error compares that size to the magnitude of the reference.',
    'A second issue arises when a calculation magnifies measurement error. Subtracting two nearly equal readings can leave a tiny difference. The original uncertainty then looms large compared with that difference. This sensitivity belongs to the problem itself, even if the arithmetic is exact.',
    'Relative error at a zero reference is undefined. Near zero, a mixture of absolute and relative tolerances is often more useful. Extra decimal places from a calculator cannot repair uncertain inputs.',
    'Two positions are recorded as 10.01 m and 10.04 m. Each reading is within 0.01 m of its true value. Bound the true separation. What is the largest possible absolute error in the difference, and its size relative to the reported separation?',
    'Make the first reading as large as allowed and the second as small as allowed. Then reverse those choices.',
    [
      'The true positions lie in [10.00, 10.02] and [10.03, 10.05]. The separation can range from 0.01 to 0.05 m.',
      'The reported difference is 0.03 m. Either extreme differs from it by 0.02 m.',
      'Relative to the reported separation this is 0.02/0.03 ≈ 66.67%. A small uncertainty on each position has a large effect on their difference.',
    ],
  ),
  bisection: guide(
    'Trap a root between two endpoints',
    ['Halvings', 0, 7, 1, 3],
    (n) => {
      let a = 1,
        b = 2
      const rows = [[a, b]]
      for (let i = 0; i < n; i++) {
        const m = (a + b) / 2
        if (m * m < 2) a = m
        else b = m
        rows.push([a, b])
      }
      const X = (v: number) => 56 + 414 * (v - 1)
      return frame(
        <>
          {text(56, 19, '1', ink, 17)}
          {text(470, 19, '2', ink, 17)}
          {text(X(Math.SQRT2), 19, '√2', orange, 17)}
          {line(X(Math.SQRT2), 34, X(Math.SQRT2), 224, orange, 2, true)}
          {times(n + 1, (i) => (
            <>
              {text(24, 47 + 24 * i, i, ink, 14)}
              {line(56, 47 + 24 * i, 470, 47 + 24 * i, mist, 3)}
              {line(X(rows[i][0]), 47 + 24 * i, X(rows[i][1]), 47 + 24 * i, i === n ? blue : teal, 9)}
            </>
          ))}
        </>,
        '[' + round(a, 7) + ', ' + round(b, 7) + ']',
        'For f(x) = x² − 2 the signs at these endpoints differ. The midpoint error is at most ' +
          round((b - a) / 2, 8) +
          '.',
      )
    },
    'If a continuous function is negative at one end of an interval and positive at the other, it has a zero somewhere between. This gives you a bracket, even when the exact answer is unknown.',
    'Evaluate the midpoint. If its value is zero you are done. Otherwise replace the endpoint with the matching sign. The bracket still contains a root and its width has halved. The midpoint of this new interval misses some root by at most half the new width. This provides a stopping condition with a geometric guarantee.',
    'A sign change across a discontinuity can fool the method. The function 1/x changes sign between −1 and 1 yet has no zero. A root such as zero for x² can also exist without any change of sign.',
    'Start with a continuous function bracketed on [−2, 6]. How many halvings ensure the final midpoint is within 0.001 of a root? How many to make the whole interval no wider than 0.001?',
    'After n halvings the width is 8/2ⁿ. Compare the width with twice the requested midpoint error.',
    [
      'The midpoint error is bounded by 4/2ⁿ. For an error at most 0.001 we need 2ⁿ ≥ 4,000.',
      'Since 2¹¹ = 2,048 and 2¹² = 4,096, twelve halvings suffice.',
      'The full-width bound needs 2ⁿ ≥ 8,000. Thirteen halvings give a width of 8/8,192 ≈ 0.000977.',
    ],
  ),
  newton: guide(
    'Follow a tangent to its intercept',
    ['Starting guess', 0.4, 3, 0.1, 2.6],
    (x) => {
      const p = graph(0, 3, -3, 7, 0.5, 2),
        y = x * x - 2,
        z = x - y / (2 * x)
      return frame(
        p.draw(
          <>
            {p.curve((t) => t * t - 2)}
            {p.curve((t) => y + 2 * x * (t - x), blue, 0, 3, false, 2.6)}
            {p.ray(x, 0, x, y, orange, true)}
            {p.dot(x, y)}
            {p.dot(z, 0, blue)}
          </>,
        ),
        'Next guess ≈ ' + round(z, 5) + ' · error ≈ ' + round(Math.abs(z - Math.SQRT2), 5),
        'The blue tangent replaces x² − 2 by a line near the orange point. Its crossing of the horizontal axis gives the next guess.',
      )
    },
    'At a current guess x, replace a smooth curve by the tangent line with height f(x) and slope f′(x). Moving a distance s changes the line’s height by s f′(x). Choose s so the line reaches zero.',
    'This gives the correction s = −f(x)/f′(x). Near a simple root a good tangent can eliminate most of the error in one step. For the positive square root of a, the next estimate is the average of x and a/x. The new error is (x − √a)²/(2x) for positive x.',
    'A nearly horizontal tangent can send the next guess far outside the region of interest. Check the derivative and the proposed step. If a reliable bracket is available, a midpoint step can keep the search inside it.',
    'Starting at x = 1, take two Newton steps for x² − 2 = 0 using exact fractions. Show that a positive guess always gives a next estimate at or above √2.',
    'Use the averaging form and write the difference from √2 over a common denominator.',
    [
      'The first step gives (1 + 2)/2 = 3/2. The next gives (3/2 + 4/3)/2 = 17/12.',
      'Subtracting √2 from the general update gives (x² − 2√2x + 2)/(2x).',
      'This is (x − √2)²/(2x). The numerator is nonnegative and the denominator positive. Equality occurs only at the root.',
    ],
  ),
  interpolation: guide(
    'Blend two measured values',
    ['Fraction along interval', 0, 1, 0.05, 0.4],
    (t) => {
      const p = graph(0, 6, 0, 16, 1, 4),
        x = 1 + 4 * t,
        y = 4 + 8 * t
      return frame(
        p.draw(
          <>
            {p.ray(1, 4, 5, 12)}
            {p.dot(1, 4, blue)}
            {p.dot(5, 12, blue)}
            {p.ray(x, 0, x, y, orange, true)}
            {p.ray(0, y, x, y, orange, true)}
            {p.dot(x, y)}
          </>,
        ),
        'At x = ' + round(x) + ', estimate ' + round(y),
        'Use ' +
          round(100 * (1 - t)) +
          '% of the first reading and ' +
          round(100 * t) +
          '% of the second. The weights sum to one.',
      )
    },
    'Imagine measurements at two times. Choose a new time inside that interval. Its fraction of the elapsed time tells you what fraction of the way to move from the first value towards the second.',
    'For endpoints (a, u) and (b, v), let t = (x − a)/(b − a). The estimate u + t(v − u) equals (1 − t)u + tv. For 0 ≤ t ≤ 1 both weights are nonnegative. This guarantees an estimate between the endpoint values, even if the underlying curve bends.',
    'Outside the measured interval the same formula extrapolates. One weight becomes negative, and the prediction can exceed both readings. Check whether extending the trend has a physical justification.',
    'The actual relation is y = x², but you know only the endpoint values at x = 1 and x = 5. Find the interpolation error at x = 3 and prove where the largest error occurs.',
    'Subtract x² from the line through the two endpoints and complete the square.',
    [
      'The endpoints are (1, 1) and (5, 25). The slope is 6, giving the interpolant 6x − 5.',
      'At x = 3 the line gives 13 and the curve gives 9. The overestimate is 4.',
      'The error is 6x − 5 − x² = 4 − (x − 3)². On this interval it is nonnegative and has maximum 4 at x = 3.',
    ],
  ),
  differences: guide(
    'Compare two estimates of slope',
    ['Step h', 0.05, 1, 0.05, 0.6],
    (h) => {
      const p = graph(0, 2, 0, 8, 0.5, 2),
        f = (x: number) => x ** 3,
        a = 1 - h,
        b = 1 + h
      return frame(
        p.draw(
          <>
            {p.curve(f)}
            {p.ray(a, f(a), b, f(b), blue)}
            {p.ray(1, 1, b, f(b), orange)}
            {p.dot(a, f(a), blue)}
            {p.dot(1, 1)}
            {p.dot(b, f(b))}
          </>,
        ),
        'Forward ' + round(3 + 3 * h + h * h, 4) + ' · central ' + round(3 + h * h, 4),
        'For x³ at 1 the exact slope is 3. The orange step samples ahead. The blue step samples symmetrically, cancelling the leading error.',
      )
    },
    'When you can sample a function but cannot differentiate its formula directly, use a slope between nearby observations. A forward step compares now with later. A central step compares equally spaced samples before and after the point of interest.',
    'For the cubic at x = 1, expansion gives a forward slope of 3 + 3h + h². The central quotient divides the difference of two values by 2h and gives 3 + h². Halving h divides the central error by four in exact arithmetic. This cancellation depends on smoothness and symmetric spacing.',
    'Measurement noise is divided by the step size along with the useful change. Very small steps can magnify noise and floating-point roundoff. Inspect several step sizes before trusting a derivative estimate.',
    'Central estimates at h = 0.2 and h = 0.1 are 3.04 and 3.01. Assume the leading error is C h². Combine the estimates to cancel that error. Why can a smaller step eventually make results worse?',
    'Multiply the finer estimate by four. Its leading error will match the coarser one.',
    [
      'Write the readings as D + 0.04C and D + 0.01C, ignoring higher terms.',
      'Four times the second minus the first gives 3D. Therefore D ≈ (4 × 3.01 − 3.04)/3 = 3.',
      'If either sampled value contains a small fixed error, dividing their difference by 2h amplifies its effect as h shrinks.',
    ],
  ),
  trapezoids: guide(
    'Replace a curve by straight pieces',
    ['Panels', 1, 16, 1, 3],
    (n) => {
      const p = graph(0, 3, 0, 10, 0.5, 2),
        h = 3 / n,
        f = (x: number) => x * x
      return frame(
        p.draw(
          <>
            {times(n, (i) => {
              const x = i * h,
                z = x + h
              return (
                <>
                  {p.path(
                    [
                      [x, 0],
                      [x, f(x)],
                      [z, f(z)],
                      [z, 0],
                    ],
                    '#8dafa4',
                    mist,
                    1.2,
                  )}
                  {p.ray(x, f(x), z, f(z), orange, false, 2.5)}
                </>
              )
            })}
            {p.curve(f, teal)}
            {times(n + 1, (i) => p.dot(i * h, f(i * h), orange, 4))}
          </>,
        ),
        'Estimate ' + round(9 + 4.5 / n ** 2, 5) + ' · exact 9',
        'The chords of x² sit above the curve. The excess area is ' +
          round(4.5 / n ** 2, 5) +
          '. Double the panel count and compare.',
      )
    },
    'For a line segment the area underneath is its width times its mean endpoint height. Connecting neighbouring measurements by line segments therefore turns a table of readings into a sum of trapezoid areas.',
    'Every interior reading is used by two panels. On a uniform grid it receives full weight, while the first and last readings receive half weight. For a convex function the straight chords lie above the graph. Curvature therefore predicts the direction of the error.',
    'Equal spacing is required for the single-width formula. With irregular observations multiply the average height of each pair by the actual time between those observations.',
    'A device draws 2, 5, 4 and 1 watts at times 0, 1, 3 and 6 seconds. Estimate the energy used. Assuming linear change between readings, when has exactly half the estimated energy been used?',
    'Integrate each interval separately. During the middle interval, write the power as 5 − 0.5u with u seconds elapsed since the first second.',
    [
      'The trapezoid energies are 3.5, 9 and 7.5 joules. The total is 20 J and the halfway point lies in the middle interval.',
      'After the first second another 6.5 J is needed. Solve 5u − 0.25u² = 6.5. This gives u = 10 ± √74.',
      'Only 10 − √74 lies between zero and two. The elapsed time from the start is 11 − √74 ≈ 2.398 s.',
    ],
  ),
} satisfies ChapterGuides
