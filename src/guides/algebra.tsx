import {
  type ChapterGuides,
  guide,
  frame,
  teal,
  orange,
  ink,
  jade,
  peach,
  blue,
  ivory,
  box,
  ball,
  line,
  text,
  times,
  numberLine,
  graph,
  round,
} from './paper.tsx'
export default {
  expressions: guide(
    'See the distributive law',
    ['Width x', 1, 8, 1, 4],
    (x) =>
      frame(
        <>
          {text(105 + x * 18, 26, 'x = ' + x, teal)}
          {text(105 + x * 36 + 36, 26, '+ 2', orange)}
          {text(65, 115, '3', ink, 24)}
          {times(3, (j) =>
            times(x + 2, (i) => box(105 + 36 * i, 53 + 40 * j, 33, 37, i < x ? jade : peach, 4)),
          )}
          {text(260, 206, '3 × ' + x + ' + 3 × 2', ink, 24)}
        </>,
        '3(' + x + ' + 2) = ' + 3 * (x + 2),
        'Each of the three rows has two extra squares. The orange area stays at six while the green area changes.',
      ),
    'An expression is a recipe for a number. A variable names an input you have yet to choose. Read 3(x + 2) as three copies of a row, each containing x ordinary squares and two extra squares. You can count all the rows or count the two colours separately.',
    'Grouping by colour gives 3x + 6 for every whole-number width. The distributive law makes this equality valid for negative and fractional inputs too. Equal expressions agree for every allowed input. A single disagreement is enough to disprove a proposed simplification.',
    'The sign before a group belongs to the whole group. In 7 − (x − 3), distributing −1 gives 7 − x + 3, so the expression is 10 − x.',
    'A square garden has side x metres. A path 2 m wide surrounds the outside. Express the path area two ways. If the garden side doubles, does the path area also double?',
    'Each dimension grows at both ends. Count four rectangular edges and four corner squares.',
    [
      'The outside square has side x + 4. Subtracting the garden gives (x + 4)² − x² = 8x + 16 square metres.',
      'Four strips of length x and width 2 contribute 8x. Four corners of area 4 add 16.',
      'Doubling x gives 16x + 16. Twice the original area is 16x + 32. The corners are counted only once in the larger path.',
    ],
  ),
  equations: guide(
    'Balance two unknown weights',
    ['Weight x', 1, 8, 1, 3],
    (x) => {
      const d = (2 * x + 2 - 10) * 5
      return frame(
        <>
          {text(118, 27, '2x + 2', teal, 23)}
          {text(402, 27, '10', blue, 23)}
          {line(260, 138, 260, 207, ink, 7)}
          {line(204, 208, 316, 208, ink, 8)}
          {line(104, 137 + d, 416, 137 - d, ink, 5)}
          {ball(260, 137, 9, peach, ink)}
          {times(2, (i) => {
            const u = 104 + i * 312,
              v = 137 + (1 - 2 * i) * d
            return (
              <>
                {line(u - 65, v, u + 65, v, i ? blue : teal, 6)}
                {i ? (
                  times(10, (j) => ball(u - 44 + (j % 5) * 22, v - 15 - Math.floor(j / 5) * 22, 10, blue))
                ) : (
                  <>
                    {times(2, (j) => (
                      <>
                        {box(u - 57 + 44 * j, v - 47, 41, 43, jade)}
                        {text(u - 37 + 44 * j, v - 24, x, ink)}
                      </>
                    ))}
                    {times(2, (j) => ball(u + 46, v - 15 - 22 * j, 10, orange))}
                  </>
                )}
              </>
            )
          })}
        </>,
        '2 × ' + x + ' + 2 ' + (d === 0 ? '=' : d > 0 ? '>' : '<') + ' 10',
        d === 0
          ? 'Balanced. Remove two units from each side and divide what remains into two equal shares.'
          : 'Try a ' + (d > 0 ? 'smaller' : 'larger') + ' weight. The heavier side hangs lower.',
      )
    },
    'An equation asks which inputs make two expressions equal. Testing values can find a solution, as the balance shows. To find it systematically, peel away one operation at a time and keep both sides equal.',
    'Subtract 2 from both sides of 2x + 2 = 10. Each side now weighs 8, so the two identical boxes weigh 4 each. These moves are reversible. Check by rebuilding the original expression with x = 4. This last step catches errors made while undoing operations.',
    'Multiplying both sides by zero makes every equation look like 0 = 0. The original information disappears. Use reversible operations or check each candidate in the original statement.',
    'Two plans cost 15 + 3h and 6 + 4.5h for h hours. When do they cost the same? Which should a team choose for eight hours, and what if the second plan adds a fixed fee of 12?',
    'Collect the h terms on one side and the fixed fees on the other. Keep h nonnegative.',
    [
      'Subtract 3h and then 6 from the equality. This leaves 9 = 1.5h, so h = 6. Both plans cost 33.',
      'For eight hours the costs are 39 and 42. The first plan is cheaper by 3.',
      'The new second cost is 18 + 4.5h. Its excess over the first is 3 + 1.5h, which stays positive for every allowed h.',
    ],
  ),
  inequalities: guide(
    'Reflect an inequality',
    ['Test value x', -4, 4, 1, 2],
    (x) => {
      const upper = numberLine(-4, 4, 65),
        lower = numberLine(-8, 8, 174, 2)
      return frame(
        <>
          {text(260, 23, 'x > 1', teal, 19)}
          {upper.axisLine}
          {line(upper.X(1), 65, 480, 65, jade, 6)}
          {ball(upper.X(1), 65, 6, ivory, teal)}
          {text(260, 133, '−2x < −2', blue, 19)}
          {lower.axisLine}
          {line(40, 174, lower.X(-2), 174, blue, 5)}
          {ball(lower.X(-2), 174, 6, ivory, blue)}
          {line(upper.X(x), 54, upper.X(x), 63, orange, 2)}
          {line(lower.X(-2 * x), 163, lower.X(-2 * x), 172, orange, 2)}
          {ball(upper.X(x), 54, 5, orange)}
          {ball(lower.X(-2 * x), 163, 5, orange)}
        </>,
        'x = ' + round(x) + ' · −2x = ' + round(-2 * x),
        x > 1
          ? 'Both comparisons hold. Multiplication by a negative reverses the order.'
          : x === 1
            ? 'Neither strict inequality includes its open endpoint.'
            : 'Both comparisons are false. The two tests still agree.',
      )
    },
    'An equation can pick out a point. An inequality often describes a whole interval. Put an open circle at 1 for x > 1. Fill the circle if 1 is allowed. Test one value on each side before shading.',
    'Adding the same amount translates two points without changing their order. Multiplying by −1 reflects them across zero. A point originally on the right ends up on the left. A further positive scale changes the distances while keeping this new order. This explains the reversed comparison sign.',
    'If a multiplier contains x, first determine its sign. When the sign can change, split the argument into cases and exclude any value that would make a denominator zero.',
    'A sensor accepts a voltage v when twice the voltage differs from 9 by less than 3. Find the interval. A dial selects tenths of a volt. How many selectable voltages pass?',
    'Write both a lower and an upper bound on 2v − 9.',
    [
      'The requirement is −3 < 2v − 9 < 3. Add 9 throughout to obtain 6 < 2v < 12.',
      'Division by positive 2 gives 3 < v < 6. Neither endpoint passes.',
      'The dial values run from 3.1 through 5.9. Count integers from 31 to 59 inclusive to get 29 values.',
    ],
  ),
  systems: guide(
    'Meet at a common solution',
    ['Total x + y', 2, 10, 1, 7],
    (s) => {
      const p = graph(0, 8, 0, 10, 1, 2),
        x = (s - 1) / 2
      return frame(
        p.draw(
          <>
            {p.curve((t) => s - t)}
            {p.curve((t) => t + 1, blue)}
            {p.dot(x, x + 1)}
          </>,
        ),
        '(x, y) = (' + x + ', ' + (x + 1) + ')',
        'The falling line has x + y = ' +
          s +
          '. The rising line keeps y = x + 1. Only the marked point meets both conditions.',
      )
    },
    'One total can have many explanations. For x + y = 7 you can take one unit from x and add it to y. The total stays the same. Plotting all the possibilities gives a straight line.',
    'A second rule such as y = x + 1 restricts the possibilities. Substitute this value of y into the first rule. You get x + x + 1 = 7, so x = 3 and y = 4. Graphically, substitution has located the crossing. Algebraically, it reduces two unknowns to one.',
    'Parallel lines with different intercepts have no common point. Rewriting the same line twice gives infinitely many solutions. A count of equations alone cannot establish uniqueness.',
    'A workshop has 30 small and large kits in total. Small kits contain four bolts each, large kits seven. Can the workshop have used 159 bolts? What about 160? Explain without trying every pair.',
    'Start with 30 small kits and replace one at a time by a large kit.',
    [
      'Thirty small kits would use 120 bolts. Each replacement raises the total by three. With L large kits the count is 120 + 3L.',
      'For 159 bolts, 3L = 39, giving 13 large and 17 small kits. Check 13 × 7 + 17 × 4 = 159.',
      'For 160 bolts the increase of 40 is indivisible by three. The real-valued system has a solution, but the kit counts must be integers.',
    ],
  ),
  powers: guide(
    'Double with each step',
    ['Exponent n', -3, 6, 1, 3],
    (n) =>
      frame(
        <>
          {times(10, (i) => {
            const x = 48 + i * 47,
              v = 2 ** (i - 3)
            return (
              <>
                {box(x - 16, 184 - 2.4 * v, 32, 2.4 * v, i === n + 3 ? peach : jade, 2)}
                {text(x, 208, round(i - 3), i === n + 3 ? orange : ink, 16)}
              </>
            )
          })}
          {line(25, 185, 496, 185, ink, 1.5)}
          {text(45, 39, '2^(' + round(n) + ') = ' + round(2 ** n, 3), teal, 23, 'start')}
        </>,
        'Factor = ' + round(2 ** n, 3),
        'Move one position right to double. Move left to halve. Continuing past exponent zero creates the reciprocals.',
      ),
    'An exponent counts repeated factors. Three copies of 2 make 2 × 2 × 2 = 8. To add another factor, multiply the current result by 2. To remove one, divide by 2.',
    'Move left from 2³ through 4 and 2. The next value is 1, which explains 2⁰. Continue to 1/2 and 1/4. Writing 2⁻² means taking the reciprocal of 2². Fractional exponents undo powers in a different way. For a positive base, raising to one half gives its positive square root.',
    'Parentheses decide whether a minus sign is included in the power. Squaring −3 gives (−3)² = 9. The expression −3² means −(3²) = −9.',
    'A square image has 2¹⁰ pixels along each side. A smaller version halves both dimensions four times. What fraction of the original pixels remains? How many bytes does the smaller image need at three bytes per pixel?',
    'Track one side using powers of two, then square to count pixels.',
    [
      'One side shrinks from 2¹⁰ to 2⁶ = 64 pixels. The width fraction is 1/16.',
      'Area scales by the square, so the remaining fraction is 1/256. The small image has 2¹² = 4,096 pixels.',
      'The pixel data take 3 × 4,096 = 12,288 bytes before compression or headers.',
    ],
  ),
  quadratics: guide(
    'Slide a parabola through zero',
    ['Vertical shift k', -4, 3, 0.5, -2],
    (k) => {
      const p = graph(-2, 6, -5, 6, 1, 2),
        r = Math.sqrt(Math.abs(k))
      return frame(
        p.draw(
          <>
            {p.curve((x) => (x - 2) ** 2 + k)}
            {p.dot(2, k, blue)}
            {k <= 0 && (
              <>
                {p.dot(2 - r, 0)}
                {p.dot(2 + r, 0)}
              </>
            )}
          </>,
        ),
        k > 0
          ? 'No real roots'
          : k === 0
            ? 'One repeated root at 2'
            : 'Roots ≈ ' + round(2 - r) + ' and ' + round(2 + r),
        'For y = (x − 2)² + k the lowest point is (2, ' +
          round(k) +
          '). Its height determines how often the curve meets the horizontal axis.',
      )
    },
    'The equation x² = 9 has two real answers. Both 3 and −3 square to 9. In the graph, each solution is a point where the curve y = x² − 9 crosses zero.',
    'More generally, writing a quadratic as a shifted square exposes its symmetry. The expression x² − 4x + 1 is (x − 2)² − 3. Its minimum is −3. Setting it to zero gives two values equally far from 2, namely 2 + √3 and 2 − √3. Factoring and completing the square describe the same crossings.',
    'You may use the zero-product rule only when the product equals zero. Dividing by x in x² = 3x loses the valid root x = 0. Factor x(x − 3) instead.',
    'A rectangular enclosure uses 32 m of fence. Which side lengths give area 60 m²? Can the same fence enclose 65 m² as a rectangle? Prove your decision.',
    'Let the width be x. Write the other side using half the perimeter. Complete the square in the area formula.',
    [
      'The length is 16 − x and the area is x(16 − x). Setting it to 60 gives (x − 6)(x − 10) = 0.',
      'The two choices describe the same 6 m by 10 m rectangle, turned through a right angle.',
      'For any width, x(16 − x) = 64 − (x − 8)². A square is nonnegative, so the largest area is 64 m². An area of 65 m² is impossible.',
    ],
  ),
} satisfies ChapterGuides
