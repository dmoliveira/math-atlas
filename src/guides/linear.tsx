import {
  type ChapterGuides,
  guide,
  frame,
  graph,
  round,
  teal,
  blue,
  orange,
  ink,
  ivory,
  lilac,
  peach,
  arrow,
  line,
  text,
  ball,
  box,
  pi,
  times,
} from './paper.tsx'
export default {
  vectors: guide(
    'Add arrows tip to tail',
    ['Vertical component b', -3, 3, 0.25, 2],
    (b) => {
      const p = graph(-2, 7, -3, 3, 1, 1, [116, 14, 288, 192])
      return frame(
        p.draw(
          <>
            {arrow(p.X(0), p.Y(0), p.X(3), p.Y(0), blue, 4)}
            {arrow(p.X(3), p.Y(0), p.X(3), p.Y(b), orange, 4)}
            {arrow(p.X(0), p.Y(0), p.X(3), p.Y(b), teal, 3)}
          </>,
        ),
        '(3, 0) + (0, ' + round(b) + ') = (3, ' + round(b) + ')',
        'The direct displacement has length ' +
          round(Math.hypot(3, b), 3) +
          '. Its horizontal component stays fixed when the vertical component changes.',
      )
    },
    'A vector records an amount in each independent direction. Walking three blocks east and two north is represented by (3, 2) once east and north define the positive axes. Starting on another street changes the endpoint, yet the displacement stays the same.',
    'Place the tail of the second arrow at the tip of the first. Adding horizontal and vertical changes separately gives the combined arrow. Multiplying by a scalar stretches both components together. Dividing a nonzero vector by its length gives a unit vector in its direction.',
    'Distinguish the length of a sum from the sum of lengths. Two arrows of length five in opposite directions add to zero. A zero vector cannot be normalised because its length is zero.',
    'A robot moves by (3, 4) metres, then travels 10 m in the direction (−4, 3). Find its final displacement, straight distance from the start and total distance travelled.',
    'Turn the second direction into a unit vector before multiplying it by ten.',
    [
      'The direction has length 5. Its unit vector is (−4/5, 3/5), so the second displacement is (−8, 6).',
      'Add components to get (−5, 10). Its length is √125 = 5√5 m, about 11.18 m.',
      'The route length is 5 + 10 = 15 m. The straight distance is shorter because the robot turned.',
    ],
  ),
  'dot-product': guide(
    'Project one arrow onto another',
    ['Angle θ (°)', 0, 180, 5, 55],
    (n) => {
      const a = (n * pi) / 180,
        x = 260 + 120 * Math.cos(a),
        y = 196 - 120 * Math.sin(a)
      return frame(
        <>
          {line(76, 196, 444, 196, ink, 1.5)}
          {arrow(260, 196, 440, 196, blue, 3)}
          {line(x, y, x, 196, orange, 2, true)}
          {line(260, 196, x, 196, orange, 6)}
          {arrow(260, 196, x, y, teal, 4)}
          {ball(260, 196, 5, ink, ivory)}
          {text(260, 221, 'Signed projection', orange, 17)}
        </>,
        'a · b = 3 × 2 × cos θ ≈ ' + round(6 * Math.cos(a), 3),
        'The blue reference points right. The orange component of the green vector is ' +
          round(2 * Math.cos(a), 3) +
          '. The dot product changes sign as the angle crosses 90°.',
      )
    },
    'Suppose a pull acts at an angle to a cart’s motion. Only the component along the motion contributes to work. Projecting one vector onto a unit direction gives a signed length. A backward component has a negative sign.',
    'Compute the squared length of a − b by expanding its components. The cross term is −2 times the sum of pairwise products. The cosine rule gives that same cross term as −2‖a‖‖b‖ cos θ. Comparing the two expressions turns coordinate arithmetic into a statement about angles.',
    'The dot product with a direction vector measures a projection scaled by that direction’s length. Normalise the direction before reading off the projected length. A zero dot product indicates a right angle only when both vectors are nonzero.',
    'Split v = (5, 1) into a part along u = (1, 2) and a part perpendicular to it. Show that the lengths of the two pieces satisfy Pythagoras.',
    'Write the parallel part as cu. The remaining vector v − cu must have zero dot product with u.',
    [
      'Since v · u = 7 and u · u = 5, the coefficient is c = 7/5. The parallel part is (7/5, 14/5).',
      'Subtract it from v to obtain (18/5, −9/5). The dot product with u is 18/5 − 18/5 = 0.',
      'The squared lengths are 49/5 and 81/5. Their sum is 26, exactly 5² + 1².',
    ],
  ),
  'matrix-products': guide(
    'Combine the columns of a matrix',
    ['Second coefficient t', -1, 2, 0.1, 1],
    (t) => {
      const p = graph(-3, 6, -3, 5, 1, 1, [152, 14, 216, 192])
      return frame(
        p.draw(
          <>
            {arrow(p.X(0), p.Y(0), p.X(2), p.Y(1), blue, 4)}
            {arrow(p.X(2), p.Y(1), p.X(2 - t), p.Y(1 + 2 * t), orange, 4)}
            {arrow(p.X(0), p.Y(0), p.X(2 - t), p.Y(1 + 2 * t), teal, 3)}
          </>,
        ),
        'A(1, ' + round(t) + ') = (' + round(2 - t) + ', ' + round(1 + 2 * t) + ')',
        'Start with the first column (2, 1). Multiply the second column (−1, 2) by ' +
          round(t) +
          ' and add it to the first. The green arrow is the result.',
      )
    },
    'Write a vector as a horizontal unit step and a vertical unit step, each scaled by its coordinate. A linear transformation respects addition and scaling. Once you know the images of the two unit steps, every other output follows.',
    'Store those images as the columns of A. The first output coordinate combines the first entries of both columns, which form the first row. The dot product of that row with the input gives the first output. Column combination and row multiplication are two descriptions of one operation.',
    'In ABv the rightmost map B acts first. The number of outputs from B must equal the number of inputs expected by A. Even when both orders are defined they can give different results.',
    'Let S double the horizontal coordinate and leave the vertical one fixed. Let R rotate a vector 90° anticlockwise. Compute RS and SR on (1, 2). Are there nonzero vectors on which the two orders agree?',
    'Write the two outputs for (x, y), using R(x, y) = (−y, x).',
    [
      'S takes (1, 2) to (2, 2). R then gives (−2, 2). Reversing the order gives R(1, 2) = (−2, 1) followed by (−4, 1).',
      'For a general input, RS(x, y) = (−y, 2x), while SR(x, y) = (−2y, x).',
      'Equality forces −y = −2y and 2x = x, so y = x = 0. Only the zero vector works.',
    ],
  ),
  determinants: guide(
    'Flatten and flip a parallelogram',
    ['Second height h', -2, 2, 0.1, 1.5],
    (h) => {
      const p = graph(-1, 5, -2, 2, 1, 1, [116, 14, 288, 192])
      return frame(
        p.draw(
          <>
            {p.path(
              [
                [0, 0],
                [3, 0],
                [4, h],
                [1, h],
                [0, 0],
              ],
              teal,
              h < 0 ? '#ffddba' : '#c6e8d8',
            )}
            {arrow(p.X(0), p.Y(0), p.X(3), p.Y(0), blue, 4)}
            {arrow(p.X(0), p.Y(0), p.X(1), p.Y(h), orange, 4)}
          </>,
        ),
        'det A = ' + round(3 * h) + ' · area ' + round(Math.abs(3 * h)),
        h === 0
          ? 'Both columns lie on one line. A whole dimension has collapsed.'
          : 'The base is three. Flipping the sign of the height reverses orientation and preserves the area.',
      )
    },
    'The two columns of a 2 by 2 matrix carry a unit square into a parallelogram. Its unsigned area is the base length times perpendicular height. The determinant also remembers whether the column order has preserved or reversed orientation.',
    'For first column (a, c), the perpendicular vector (−c, a) has the same length. Its dot product with the second column (b, d) multiplies signed height by base length. The result is ad − bc. If the first column is zero, the formula and the area both give zero.',
    'A negative determinant records a reversal. Only a zero determinant prevents a square matrix from being inverted. A very small determinant by itself says little about numerical conditioning unless you know the scale.',
    'A transformation has columns (2, 1) and (4, k). A triangle of area 3 becomes a triangle of area 12. Find all k and identify which choices reverse orientation.',
    'The ratio of areas gives the magnitude of the determinant. Keep both possible signs.',
    [
      'The area scale is 12/3 = 4. Here the determinant is 2k − 4.',
      'For 2k − 4 = 4, k = 4. For 2k − 4 = −4, k = 0.',
      'The choice k = 0 reverses orientation. The choice k = 4 preserves it. Both maps have nonzero determinant.',
    ],
  ),
  elimination: guide(
    'Subtract a multiple of a row',
    ['Multiplier k', 0, 4, 0.5, 2],
    (k) => {
      const a = 2 - k,
        b = 3 - k,
        c = 8 - 3 * k
      return frame(
        <>
          {text(260, 28, 'R₂ ← R₂ − kR₁', ink, 21)}
          {times(3, (i) => {
            const x = 100 + 159 * i
            return (
              <>
                {box(x - 59, 57, 118, 54, lilac)}
                {text(x, 84, [1, 1, 3][i], ink, 23)}
                {box(x - 59, 123, 118, 54, i === 0 ? peach : '#dceae1')}
                {text(x, 150, round([a, b, c][i]), ink, 23)}
                {text(x, 205, ['x', 'y', 'Total'][i], ink, 17)}
              </>
            )
          })}
          {line(339, 51, 339, 183, teal, 2)}
        </>,
        'New row   [' + [a, b, c].map((v) => round(v)).join(' , ') + ']',
        a === 0
          ? 'The first entry is zero. The second equation now reads y = 2, leaving x = 1.'
          : 'The row represents an equation. Subtract the same multiple in every column, including the total.',
      )
    },
    'Put each equation in the same variable order. Keep a column for every unknown, including zero coefficients. The last column holds the right side. Each row is now a compact record of one condition.',
    'Replace the second row by itself minus k times the first. Every old solution still works because it satisfies both original equations. Adding k times the first row back recovers the original system. This reversibility is why elimination preserves all solutions, including cases with a free variable.',
    'A row of zeros on the left needs a careful look at the right. A nonzero total is a contradiction. A zero total is redundant. Count pivot columns among the unknowns only.',
    'Solve x + y + z = 4 and 2x + 3y + 4z = 10. Describe all solutions. Which of them have every coordinate nonnegative?',
    'Remove x from the second row, then leave z as a free parameter.',
    [
      'Subtract twice the first equation from the second. The new equation is y + 2z = 2.',
      'Set z = t. Then y = 2 − 2t, and x = 4 − y − z = 2 + t. Every real t gives a solution.',
      'Nonnegativity requires t ≥ 0, t ≤ 1 and t ≥ −2. Their intersection is the interval [0, 1].',
    ],
  ),
  eigenvectors: guide(
    'Look for unchanged directions',
    ['Direction (°)', 0, 180, 5, 45],
    (n) => {
      const a = (n * pi) / 180,
        x = Math.cos(a),
        y = Math.sin(a)
      return frame(
        <>
          {line(51, 187, 469, 187, ink, 1.5)}
          {line(260, 21, 260, 215, ink, 1.5)}
          {arrow(260, 187, 260 + 176 * x, 187 - 44 * y, orange, 5)}
          {arrow(260, 187, 260 + 88 * x, 187 - 88 * y, blue, 4)}
          {ball(260, 187, 4, ink)}
          {text(36, 30, 'Input', blue, 19, 'start')}
          {text(480, 30, 'Image', orange, 19, 'end')}
        </>,
        'A v = (' + round(2 * x) + ', ' + round(y / 2) + ')',
        n % 90 === 0
          ? 'The image lies on the same line. This direction belongs to an eigenvector.'
          : 'The map doubles x and halves y. The two arrows point along different lines.',
      )
    },
    'A linear map usually changes both direction and length. An eigenvector is a nonzero vector carried into a scalar multiple of itself. A positive multiplier keeps its direction, a negative one reverses it and zero sends it to the origin.',
    'If Av = λv, applying A again gives A(λv) = λAv = λ²v. After n repetitions the multiplier is λⁿ. When the input can be written as a sum of eigenvectors, you can evolve each part separately and then add them.',
    'The zero vector satisfies A0 = λ0 for every number λ. Excluding it makes the definition informative. A zero eigenvalue is allowed when a nonzero direction collapses.',
    'A map doubles the first coordinate and halves the second. Start at (1, 32). After how many whole steps will the first coordinate first exceed the second? What direction does the vector approach?',
    'Compare 2ⁿ with 32/2ⁿ. Then divide the vertical component by the horizontal one.',
    [
      'After n steps the vector is (2ⁿ, 32/2ⁿ). The first component is larger when 4ⁿ > 32.',
      'At n = 2 the vector is (4, 8). At n = 3 it is (8, 4), so step three is the first crossing.',
      'The slope is 32/4ⁿ, which tends to zero. The direction approaches the positive horizontal axis even as the length grows.',
    ],
  ),
} satisfies ChapterGuides
