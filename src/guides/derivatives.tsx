import {
  type ChapterGuides,
  guide,
  frame,
  graph,
  chain,
  teal,
  orange,
  blue,
  ivory,
  ball,
  round,
} from './paper.tsx'
export default {
  limits: guide(
    'Aim for a missing point',
    ['Distance from 2', 0.01, 1.5, 0.01, 0.7],
    (d) => {
      const p = graph(0, 4, 2, 6, 1, 1)
      return frame(
        p.draw(
          <>
            {p.curve((x) => x + 2)}
            {p.ray(0, 4, 4, 4, blue, true, 1.7)}
            {p.dot(2 - d, 4 - d)}
            {p.dot(2 + d, 4 + d, blue)}
            {ball(p.X(2), p.Y(4), 5, ivory, teal)}
          </>,
        ),
        'Left ' + round(4 - d) + ' · right ' + round(4 + d),
        'Both outputs are within ' +
          round(d) +
          ' of 4, including the boundary. The open circle marks where the original quotient is undefined.',
      )
    },
    'Imagine standing just to either side of x = 2 on the graph of (x² − 4)/(x − 2). At 1.9 the output is 3.9. At 2.1 it is 4.1. Bring both inputs closer and the outputs close in on four.',
    'Factor the numerator as (x − 2)(x + 2). At every input except 2 the quotient equals x + 2. The output error |(x + 2) − 4| is exactly |x − 2|. This lets you meet any positive error target by taking the input closer than that target. The argument covers a whole interval, beyond the few points you could test.',
    'Substitution giving 0/0 leaves the limit undecided. For instance x/x tends to 1 at zero, while x²/x tends to 0. Compare values on each side after simplifying.',
    'For f(x) = (x² − 9)/(x − 3), choose a distance δ that guarantees |f(x) − 6| < 0.002 whenever 0 < |x − 3| < δ. Then do it for an arbitrary positive tolerance ε.',
    'Factor first. Express the output error in terms of the input error.',
    [
      'For x ≠ 3 the quotient reduces to x + 3. Subtracting 6 gives x − 3.',
      'Thus |f(x) − 6| = |x − 3|. Choose δ = 0.002. The strict bound on the input gives exactly the required bound.',
      'For any ε > 0 take δ = ε. The exclusion of x = 3 keeps the cancelled denominator nonzero throughout the argument.',
    ],
  ),
  continuity: guide(
    'Repair a join in a graph',
    ['Right-hand starting height', -1, 5, 0.25, 3],
    (k) => {
      const p = graph(-2, 2, -2, 6, 1, 2)
      return frame(
        p.draw(
          <>
            {p.curve((x) => 2 + x, teal, -2, 0)}
            {p.curve((x) => k - x / 2, blue, 0, 2)}
            {ball(p.X(0), p.Y(2), 6, ivory, teal)}
            {p.dot(0, k)}
          </>,
        ),
        'Left limit 2 · right limit ' + round(k),
        k === 2
          ? 'The two limits agree with the filled point. The join is continuous even though the slopes differ.'
          : 'At zero the right branch starts at the filled point. Changing a single isolated point could not close this jump.',
      )
    },
    'Follow the graph in from both sides. The left branch approaches 2 while the right branch approaches its starting height. A continuous join needs three things to agree. There must be one limiting height, a defined value at the join and equality between the two.',
    'A missing point on an otherwise unbroken curve can be repaired by filling it at the common limit. A jump requires changing at least one branch. On an entire closed interval, continuity has a powerful consequence. If a function starts below zero and ends above zero it must pass through zero somewhere.',
    'Continuity does not guarantee a single tangent. The absolute value graph passes through the origin without a gap, yet its left and right slopes differ.',
    'Define f(x) = x² for x < 2 and f(x) = ax + b for x ≥ 2. Find a and b so that both height and slope match at 2. Is the curvature also matched?',
    'Use the slope ( (2 + h)² − 4 ) / h as h approaches zero from the left.',
    [
      'The left height tends to 4, so 2a + b = 4. This is the condition for continuity.',
      'The left slope tends to 4 because the quotient simplifies to 4 + h. The right slope is a. Matching gives a = 4 and b = −4.',
      'The left slope 2x changes at rate 2. The right slope stays at 4 and changes at rate zero. The second derivatives fail to match.',
    ],
  ),
  'difference-quotient': guide(
    'Turn a chord into a tangent',
    ['Step h', -1.5, 1.5, 0.05, 1],
    (h) => {
      const p = graph(-1, 3, -1, 7, 1, 2)
      return frame(
        p.draw(
          <>
            {p.curve((x) => x * x)}
            {p.curve((x) => 2 * x - 1, blue, -1, 3, true, 2)}
            {h !== 0 && p.curve((x) => 1 + (2 + h) * (x - 1), orange, -1, 3, false, 2)}
            {p.dot(1, 1, blue)}
            {h !== 0 && p.dot(1 + h, (1 + h) ** 2)}
          </>,
        ),
        h === 0
          ? '0/0 at zero · limiting slope 2'
          : 'Secant slope = 2 + (' + round(h) + ') = ' + round(2 + h),
        'The fixed point is (1, 1). The dashed line has slope 2. Approach from positive and negative steps and compare the slopes.',
      )
    },
    'Average speed divides a distance change by a time interval. To estimate speed at a particular moment, shorten the interval while keeping its starting instant fixed. Geometrically this brings the endpoints of a secant together.',
    'For the square function the output change is (x + h)² − x² = 2xh + h². Division by the nonzero step gives 2x + h. As h shrinks, the extra h vanishes, leaving 2x. The derivative is this limiting slope. It has units of output per unit input.',
    'Tiny steps can cause trouble on a computer. Rounded values of f(x + h) and f(x) can become identical. Their computed difference can be zero even when the exact derivative is large.',
    'A cart follows s(t) = t² + 3t metres. At t = 2 compare the forward rate over 0.5 s with the central rate using times 1.5 and 2.5. Why does the central rate give the exact derivative here?',
    'Compute s(2 + h) and s(2 − h). Look for terms that cancel.',
    [
      'The positions at 1.5, 2 and 2.5 seconds are 6.75, 10 and 13.75 metres. The forward rate is 3.75/0.5 = 7.5 m/s.',
      'The central rate is (13.75 − 6.75)/1 = 7 m/s. The instantaneous rate 2t + 3 also equals 7 m/s.',
      'The symmetric difference cancels the h² terms in this quadratic. The remaining 14h divided by 2h is 7 for every allowed nonzero h.',
    ],
  ),
  'power-rule': guide(
    'Track the slope of a cubic',
    ['Point x', -2, 2, 0.1, 1.2],
    (t) => {
      const p = graph(-2, 2, -9, 9, 1, 4),
        m = 3 * t * t
      return frame(
        p.draw(
          <>
            {p.curve((x) => x ** 3)}
            {p.curve((x) => t ** 3 + m * (x - t), blue, -2, 2, false, 2.5)}
            {p.dot(t, t ** 3)}
          </>,
        ),
        'Height ' + round(t ** 3, 3) + ' · slope ' + round(m),
        'The curve y = x³ climbs on either side of zero. Its tangent becomes horizontal at zero while the curve continues through it.',
      )
    },
    'For a positive integer power, compare a number with the number just beyond it. Expanding (x + h)³ gives x³ + 3x²h + 3xh² + h³. Subtract x³, divide by h and take the limit. Only 3x² survives.',
    'For n factors there are n ways to pick one h and choose x from the other n − 1 factors. These terms give nxⁿ⁻¹h. Every remaining change has at least two factors of h. This explains the power rule for positive integers and why sums of powers can be differentiated a term at a time.',
    'The exponent drops by one after it becomes a coefficient. For 4x³ the result is 12x². A constant contributes zero because its value never changes.',
    'A cube has side s centimetres. Estimate its increase in volume when s goes from 10 to 10.1. Compare with the exact increase and explain the error geometrically.',
    'Picture three thin slabs, three strips along the edges and a tiny corner cube.',
    [
      'The volume s³ has derivative 3s². At s = 10, multiplying 300 cm² by 0.1 cm predicts a gain of 30 cm³.',
      'The exact change is 10.1³ − 10³ = 30.301 cm³. The linear estimate misses 0.301 cm³.',
      'Three face slabs give the linear term. The three edge strips add 3 × 10 × 0.1² = 0.3 cm³. The corner adds 0.1³ = 0.001 cm³.',
    ],
  ),
  'chain-rule': guide(
    'Pass a change through two stages',
    ['Input x', -2, 2, 0.1, 0.5],
    (x) => {
      const u = 3 * x + 1
      return frame(
        chain([round(x), round(u), round(u * u)], ['Input', 'u = 3x + 1', 'y = u²'], 1),
        'dy/dx = ' + round(2 * u) + ' × 3 = ' + round(6 * u),
        'The first stage triples a small change. The second scales it by about twice the current middle value. Multiply those rates.',
      )
    },
    'A car travels along a road whose altitude depends on distance. Its speed tells you metres along the road per second. The slope tells you metres of climb per metre along the road. Multiply them and the distance units cancel, giving metres of climb per second.',
    'Write the intermediate quantity as u = g(x). A small input change Δx produces about g′(x)Δx of change in u. Passing that change through f multiplies it by f′(u). The product gives the derivative of the composition, with the outside derivative evaluated at the current inside value.',
    'For (3x + 1)², twice the bracket gives the rate per unit of the bracket. The bracket itself changes three times as fast as x. Forgetting this factor gives the wrong units and magnitude.',
    'A circular patch grows with radius r(t) = 2 + t² cm, where time is in seconds. Find the rate of area growth at t = 2 and estimate how long the next 1 cm² will take.',
    'Use A = πr². Find the current radius and its rate separately.',
    [
      'At t = 2 the radius is 6 cm and dr/dt = 2t = 4 cm/s.',
      'The area rate is (2πr)(dr/dt) = 48π cm²/s. The units multiply as cm times cm/s.',
      'At this rate another square centimetre takes approximately 1/(48π) ≈ 0.00663 s. The actual time is slightly shorter because the rate increases.',
    ],
  ),
  extrema: guide(
    'Find the largest allowed value',
    ['Right endpoint b', 0.5, 6, 0.25, 4],
    (b) => {
      const p = graph(0, 6, -1, 10, 1, 2),
        f = (x: number) => x * (6 - x),
        m = Math.min(3, b)
      return frame(
        p.draw(
          <>
            {p.curve(f, blue, 0, 6, true, 2)}
            {p.curve(f, teal, 0, b, false, 5)}
            {p.ray(b, 0, b, f(b), blue, true)}
            {p.dot(b, f(b), blue)}
            {p.dot(m, f(m))}
          </>,
        ),
        'Maximum ' + round(f(m), 4) + ' at x = ' + round(m),
        b < 3
          ? 'The peak lies beyond the allowed interval. The best allowed point is the right endpoint.'
          : 'The interval includes the peak. Extending it further cannot raise the maximum.',
      )
    },
    'A maximum compares values in an allowed region. An interior peak with a well-defined tangent must flatten out. Otherwise you could move a little in the uphill direction and increase the value.',
    'For a continuous function on a closed bounded interval, list the endpoints, the interior points with zero derivative and the interior points where the derivative fails to exist. Compare their function values when this list is finite. A sign change from positive to negative slope indicates a local peak.',
    'The equation f′(x) = 0 only produces candidates. The cubic x³ has derivative zero at 0 yet takes both larger and smaller values nearby.',
    'A rectangular pen borders a wall, so only three sides need fencing. There are 24 m of fence. Maximise the area if the pen can extend at most 5 m from the wall. How much area does this constraint cost?',
    'Let x be the distance from the wall. Two sides use that length.',
    [
      'The third side has length 24 − 2x. Area is 24x − 2x², with derivative 24 − 4x.',
      'The unconstrained peak at x = 6 gives 72 m². On [0, 5] the derivative stays positive, making x = 5 optimal.',
      'The remaining side is 14 m and the area is 70 m². The constraint costs 2 m².',
    ],
  ),
} satisfies ChapterGuides
