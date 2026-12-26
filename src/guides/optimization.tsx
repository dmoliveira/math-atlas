import {
  type ChapterGuides,
  type Point,
  guide,
  frame,
  graph,
  teal,
  blue,
  orange,
  mist,
  ink,
  poly,
  text,
  ball,
  times,
  range,
  round,
} from './paper.tsx'
export default {
  objectives: guide(
    'Slide a line across a feasible set',
    ['Target value c', 0, 14, 0.5, 8],
    (c) => {
      const p = graph(0, 5, 0, 5, 1, 1, [161, 14, 190, 190])
      return frame(
        p.draw(
          <>
            {p.path(
              [
                [0, 0],
                [4, 0],
                [4, 1],
                [2, 3],
                [0, 3],
                [0, 0],
              ],
              teal,
              mist,
            )}
            {p.curve((x) => c - 2 * x, blue, 0, 5, false, 3)}
            {p.dot(4, 1, c === 9 ? orange : teal)}
          </>,
        ),
        '2x + y = ' + c,
        c > 9
          ? 'This target misses the allowed region. Move the blue line back until it touches.'
          : c === 9
            ? 'The last contact is the vertex (4, 1). It achieves the largest objective value.'
            : 'The line still meets the shaded polygon. Try increasing the target while keeping a feasible point.',
      )
    },
    'An optimisation problem needs decisions, a score and rules that say which choices are allowed. The shaded region here satisfies x ≥ 0, y ≥ 0, x ≤ 4, y ≤ 3 and x + y ≤ 5. The objective gives each unit of x twice the value of a unit of y.',
    'All choices with equal score lie on a line. Increasing the score moves this line parallel to itself. On a bounded polygon a linear objective achieves a maximum at a vertex. An entire edge can also tie. Here 2x + y = x + (x + y) ≤ 4 + 5, and (4, 1) reaches that bound.',
    'The best unconstrained point can be unavailable. Verify every constraint at a proposed answer and exhibit a reason no other feasible point scores higher. A sketch gives candidates, while a bound can certify them.',
    'Maximise x + py for 0 ≤ x ≤ 4, 0 ≤ y ≤ 3 and x + y ≤ 5. Find all maximisers in the three cases 0 < p < 1, p = 1 and p > 1.',
    'On the upper sloping edge y = 5 − x, the objective becomes 5p + (1 − p)x.',
    [
      'Since both coefficients are positive, a winner lies on the upper-right edge from (2, 3) to (4, 1). All other points can increase at least one coordinate.',
      'For p < 1 the coefficient of x along the edge is positive, so choose (4, 1). For p > 1 it is negative, so choose (2, 3).',
      'When p = 1 every point on the segment achieves score 5. A linear objective need not have a unique optimum.',
    ],
  ),
  convexity: guide(
    'Compare a curve to its chord',
    ['Mixing weight t', 0, 1, 0.05, 0.4],
    (t) => {
      const p = graph(-2, 3, -0.5, 6, 1, 1),
        x = 3 * t - 1,
        f = (x: number) => x * x,
        c = 1 + 3 * t
      return frame(
        p.draw(
          <>
            {p.curve(f)}
            {p.ray(-1, 1, 2, 4, blue)}
            {p.ray(x, f(x), x, c, orange, true, 3)}
            {p.dot(x, c, blue)}
            {p.dot(x, f(x))}
          </>,
        ),
        'Curve ' + round(f(x), 4) + ' ≤ chord ' + round(c, 4),
        'For x², averaging the two inputs before evaluating saves ' +
          round(c - f(x), 4) +
          ' compared with the same weighted average of their outputs.',
      )
    },
    'Take two points in the domain and slide between them in a straight line. A convex domain contains every intermediate point. A convex function stays at or below the chord joining its two endpoint heights.',
    'Suppose a local minimum of a convex function over a convex set had a better point somewhere else. Moving even a tiny distance towards that point would give a lower chord height, and the function is no higher than its chord. That contradicts the local minimum. This proves every local minimum is global.',
    'Convexity alone allows a flat region of minimisers. Strict convexity prevents two different minimisers on a convex domain, though it cannot guarantee that a minimum is attained on an open or unbounded domain.',
    'For f(x) = x², show that f((1 − t)a + tb) ≤ (1 − t)f(a) + tf(b) for all real a, b and 0 ≤ t ≤ 1 by expanding the difference. Determine every equality case.',
    'Subtract the square of (1 − t)a + tb from (1 − t)a² + tb². Look for a squared difference.',
    [
      'The difference expands to (t − t²)a² − 2t(1 − t)ab + (t − t²)b².',
      'Factor out t(1 − t) to obtain t(1 − t)(a − b)². Both factors are nonnegative on the interval.',
      'Equality occurs at t = 0, t = 1 or a = b. Distinct endpoints with an interior weight give strict inequality.',
    ],
  ),
  hessian: guide(
    'Turn a bowl into a saddle',
    ['Curvature parameter a', -1, 1, 0.1, 0.6],
    (a) => {
      const pt = (x: number, y: number): Point => [
        260 + 55 * x - 40 * y,
        137 + 9 * x + 9 * y - 12 * (x * x + a * y * y),
      ]
      const cells = range(196)
        .map((k) => [Math.floor(k / 14), k % 14])
        .sort(([i, j], [m, n]) => i + j - m - n)
      return frame(
        <>
          {times(cells.length, (k) => {
            const [i, j] = cells[k],
              x = (i - 7) / 3.5,
              y = (j - 7) / 3.5,
              h = 1 / 3.5
            return poly(
              [pt(x, y), pt(x + h, y), pt(x + h, y + h), pt(x, y + h), pt(x, y)],
              '#427767',
              x * x + a * y * y < 0 ? '#ffdcba' : '#bce4d2',
              0.9,
            )
          })}
          {poly(
            range(51).map((i) => pt(i / 12.5 - 2, 0)),
            blue,
            'none',
            3,
          )}
          {poly(
            range(51).map((i) => pt(0, i / 12.5 - 2)),
            orange,
            'none',
            3,
          )}
          {ball(...pt(0, 0), 5, ink)}
          {text(260, 221, 'f(x, y) = x² + ay²', teal, 17)}
        </>,
        'Eigenvalues 2 and ' + round(2 * a),
        a > 0
          ? 'Both coordinate slices bend upwards. The origin is a strict minimum.'
          : a < 0
            ? 'One direction rises and another falls. The stationary point is a saddle.'
            : 'The y direction is flat. Every point with x = 0 is a minimum of this particular function.',
      )
    },
    'At a stationary point, the first-order approximation is flat. Look at how the slope changes as you move. The Hessian arranges second partial derivatives in a matrix. A directional curvature is the quadratic expression uᵀHu for a unit direction u.',
    'For f = x² + ay² the Hessian is diagonal with entries 2 and 2a. Positive curvature in every direction gives a strict local minimum. Curvatures of both signs give a saddle. For a twice continuously differentiable function the Hessian is symmetric, so its eigenvectors provide perpendicular principal directions.',
    'A zero eigenvalue makes the usual second-derivative classification incomplete. The functions x² + y⁴ and x² − y⁴ have the same Hessian at the origin, yet the second has a downhill direction.',
    'Classify the origin for f(x, y) = x² + 2bxy + y² as the real parameter b varies. In the boundary cases, describe all minimisers.',
    'Try the diagonal directions (1, 1) and (1, −1). Complete the square when |b| = 1.',
    [
      'The gradient vanishes at the origin. The Hessian has diagonal entries 2 and off-diagonals 2b. Its eigenvalues are 2(1 + b) and 2(1 − b).',
      'When |b| < 1 both are positive, giving a strict minimum. When |b| > 1 their signs differ, so the origin is a saddle.',
      'At b = 1 the function is (x + y)² and vanishes along y = −x. At b = −1 it is (x − y)² and vanishes along y = x.',
    ],
  ),
  descent: guide(
    'Choose a descent step',
    ['Learning rate η', 0, 1.2, 0.05, 0.7],
    (eta) => {
      const p = graph(-3, 3, 0, 9, 1, 3),
        q = 1 - 2 * eta,
        v = range(7).map((i) => 2 * q ** i)
      return frame(
        p.draw(
          <>
            {p.curve((x) => x * x)}
            {p.path(
              v.map((x) => [x, x * x]),
              blue,
              'none',
              2,
              true,
            )}
            {times(v.length, (i) => p.dot(v[i], v[i] ** 2, i === 6 ? orange : blue, i === 6 ? 7 : 4))}
          </>,
        ),
        'x₆ ≈ ' + round(v[6], 4) + ' · factor ' + round(q),
        eta === 0
          ? 'No movement occurs with a zero step.'
          : Math.abs(q) >= 1
            ? 'The error fails to shrink. Points outside the plotting window are clipped.'
            : q < 0
              ? 'The iterates cross the minimum on each step while getting closer.'
              : 'The steps move towards zero without crossing to the opposite side.',
      )
    },
    'The gradient points in the direction of steepest local increase for ordinary Euclidean distance. Take a small step in the opposite direction to seek a lower value. The learning rate specifies how much of that gradient to use.',
    'For f(x) = x² the derivative is 2x. A gradient update gives xₖ₊₁ = (1 − 2η)xₖ. Convergence from every starting point requires the magnitude of this factor to be below one. The entire sequence for this quadratic can be predicted from the first step.',
    'The direction can be downhill locally while an oversized step lands above the starting value. Rescaling the objective rescales the gradient, so a fixed numerical learning rate may behave very differently after changing units.',
    'For fixed-step gradient descent on f(x, y) = x² + 4y², find the range of positive learning rates that converge from every starting point. Compare η = 0.2 with η = 0.3.',
    'Write a separate update multiplier for each coordinate. Both must shrink in magnitude.',
    [
      'The gradient is (2x, 8y). The multipliers are 1 − 2η and 1 − 8η.',
      'Their absolute values must both be below one. The joint condition is 0 < η < 1/4.',
      'At 0.2 the factors are 0.6 and −0.6. At 0.3 they are 0.4 and −1.4, so any nonzero y grows in magnitude.',
    ],
  ),
  multipliers: guide(
    'Touch the nearest contour',
    ['Allowed x', 0, 4, 0.1, 1],
    (x) => {
      const p = graph(-1, 5, -1, 5, 1, 1, [159, 13, 192, 192]),
        y = 4 - x,
        r = Math.hypot(x, y)
      return frame(
        p.draw(
          <>
            {times(4, (i) => ball(p.X(0), p.Y(0), 32 * (i + 1), 'none', '#b6ccc1', 1.3))}
            {p.ray(-1, 5, 5, -1, blue)}
            {ball(p.X(0), p.Y(0), 32 * r, 'none', teal, 2.4)}
            {p.ray(0, 0, x, y, orange, true)}
            {p.dot(x, y)}
          </>,
        ),
        'x² + y² = ' + round(r * r),
        'The point stays on x + y = 4. The green contour is centred at zero. At the minimum the line and contour share a tangent.',
      )
    },
    'When a constraint forces a point to stay on a curve, only tangent directions are available for a small move. At a regular interior optimum the derivative of the objective along every such direction must vanish.',
    'The gradient of the constraint is perpendicular to its level curve. If that gradient is nonzero, the objective gradient at a constrained optimum must be parallel to it. Introduce a scalar λ and solve ∇f = λ∇g together with the constraint. The multiplier records the scale and sign of the alignment.',
    'The multiplier equations identify candidates. Compare their values and check endpoints, corners and points where the constraint gradient vanishes. A tangency can represent a maximum as well as a minimum.',
    'Minimise x² + 2y² subject to x + y = 6. Use a multiplier and then confirm the global minimum by substituting the constraint directly.',
    'The gradient components 2x and 4y must equal the same multiplier.',
    [
      'The equations 2x = λ and 4y = λ give x = 2y. The constraint yields y = 2, x = 4 and λ = 8.',
      'The candidate value is 16 + 8 = 24. Substitute x = 6 − y into the objective to obtain 36 − 12y + 3y².',
      'Completing the square gives 24 + 3(y − 2)². This proves the candidate is the unique global minimum.',
    ],
  ),
  regularisation: guide(
    'Trade fit for a smaller coefficient',
    ['Penalty λ', 0, 5, 0.1, 1],
    (n) => {
      const p = graph(-1, 6, 0, 30, 1, 10),
        x = 4 / (1 + n),
        f = (w: number) => (w - 4) ** 2 + n * w * w
      return frame(
        p.draw(
          <>
            {p.curve((w) => (w - 4) ** 2, blue, -1, 6, true, 2)}
            {p.curve(f)}
            {p.dot(x, f(x))}
          </>,
        ),
        'Best w ≈ ' + round(x, 4) + ' · fit loss ≈ ' + round((x - 4) ** 2, 3),
        'The dashed fit loss favours w = 4. Add λw² to get the green objective. Its minimum moves towards zero as the penalty grows.',
      )
    },
    'A model that follows every movement of a small training sample may change dramatically when a few observations change. A penalty makes large coefficients more expensive. The selected coefficient balances fitting the recorded values with a preference for small magnitude.',
    'For the objective (w − 4)² + λw², differentiating gives 2(w − 4) + 2λw. Solving for zero gives 4/(1 + λ). With λ ≥ 0 the second derivative is positive. The minimiser is unique and shrinks continuously towards zero.',
    'A penalty on coefficients depends on feature units. Standardise using training data when features need comparable treatment. Choose penalty strength using validation performance and hold the test set aside for the final comparison.',
    'For λ ≥ 0, minimise (w − 4)² + λ|w|. At what value of λ does the optimal w first become exactly zero? Compare with the minimiser of (w − 4)² + λw².',
    'Consider w > 0 and w < 0 separately, then inspect the corner at zero.',
    [
      'For w > 0 the slope is 2(w − 4) + λ. The stationary point is 4 − λ/2, positive only for λ < 8.',
      'For w < 0 the slope is 2(w − 4) − λ, always negative. The best nonpositive candidate is zero.',
      'The convex objective is minimised at max(0, 4 − λ/2). The optimal coefficient with the absolute penalty reaches zero at λ = 8, while 4/(1 + λ) stays positive for every finite nonnegative λ.',
    ],
  ),
} satisfies ChapterGuides
