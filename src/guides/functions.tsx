import {
  type ChapterGuides,
  guide,
  frame,
  graph,
  chain,
  round,
  teal,
  blue,
  orange,
  ink,
  arrow,
  ball,
  text,
  times,
  ivory,
  columns,
  range,
} from './paper.tsx'
export default {
  mapping: guide(
    'Follow an input to its square',
    ['Input x', -2, 2, 1, -2],
    (x) =>
      frame(
        <>
          {text(122, 20, 'Input', ink, 17)}
          {text(402, 20, 'Output', ink, 17)}
          {times(5, (i) => {
            const t = i - 2
            return (
              <>
                {arrow(
                  149,
                  53 + 40 * i,
                  372,
                  65 + Math.abs(t) * 65,
                  t === x ? orange : '#adbeb5',
                  t === x ? 4 : 1.5,
                )}
                {ball(122, 53 + 40 * i, 17, t === x ? orange : teal)}
                {text(122, 54 + 40 * i, round(t), ivory, 16)}
              </>
            )
          })}
          {[0, 1, 4].map((v) => (
            <g key={v}>
              {ball(402, 65 + Math.sqrt(v) * 65, 19, v === x * x ? orange : blue)}
              {text(402, 66 + Math.sqrt(v) * 65, v, ivory, 17)}
            </g>
          ))}
        </>,
        'f(' + round(x) + ') = ' + x * x,
        x
          ? 'The opposite input ' +
              round(-x) +
              ' has the same square. Each input still has exactly one output.'
          : 'Only zero maps to zero. Follow an outside arrow to see two inputs share an output.',
      ),
    'Think of a function as a rule with a list of allowed inputs called the domain. Each allowed input must lead to exactly one result. Different inputs can share a result. The outputs actually reached make up the range.',
    'To test a graph, choose a horizontal coordinate and draw a vertical line. If it hits the graph twice at different heights, that input has two outputs. For the reverse rule to be a function too, each output must point back to a unique input. Restricting a domain can make this possible.',
    'The formula alone may hide a restriction. For real values, √(x − 2) needs x ≥ 2. Putting the same square root in a denominator also excludes x = 2.',
    'A sensor reports y = (x − 3)² for 0 ≤ x ≤ 7. Which readings are possible? Which inputs give 4? Find the largest interval ending at 7 on which the original x can be recovered uniquely.',
    'Locate the minimum first. Compare equal distances on opposite sides of x = 3.',
    [
      'The minimum is 0 at x = 3. At the ends the readings are 9 and 16. Continuity fills the range from 0 to 16.',
      'A reading of 4 means x − 3 is 2 or −2, so x is 5 or 1.',
      'On [3, 7] the rule increases and x = 3 + √y. Extending the interval even slightly to the left gives two inputs with a shared reading.',
    ],
  ),
  slope: guide(
    'Move the second point',
    ['Second height', -3, 7, 0.5, 5],
    (y) => {
      const p = graph(-1, 6, -4, 8, 1, 2),
        m = (y - 1) / 4
      return frame(
        p.draw(
          <>
            {p.ray(0, 1, 4, 1, blue, true)}
            {p.ray(4, 1, 4, y, orange, true)}
            {p.curve((x) => 1 + m * x)}
            {p.dot(0, 1, blue)}
            {p.dot(4, y)}
          </>,
        ),
        'Slope = ' + round(y - 1) + ' / 4 = ' + round(m, 3),
        'The run is four units. The rise is ' +
          round(y - 1) +
          '. The line ' +
          (m > 0 ? 'rises to the right.' : m === 0 ? 'is horizontal.' : 'falls to the right.'),
      )
    },
    'Choose two points and read them in the same order on both axes. How much did the output change? How much input change produced that difference? Dividing gives a rate per one unit of input.',
    'A straight line has the same rate everywhere because the triangles formed by different runs are similar. To rebuild the line, start at a known point (a, b). Moving to x changes the input by x − a, so the output becomes b + m(x − a). Putting a = 0 gives the intercept form.',
    'A vertical line has zero run and an undefined slope. A horizontal line has zero rise and slope zero. Reversing both differences keeps a valid slope unchanged.',
    'A tank holds 74 L after 3 minutes and 44 L after 8 minutes. Assume a constant leak from the start. When does the tank empty? What restriction should you place on the line?',
    'Find the rate first. Work backwards from either measurement to the starting amount.',
    [
      'The rate is (44 − 74)/(8 − 3) = −6 L/min. Three minutes earlier there were 74 + 18 = 92 L.',
      'The model is V(t) = 92 − 6t. Its zero is 92/6 = 15⅓ minutes, or 15 minutes 20 seconds.',
      'Use this line for 0 ≤ t ≤ 15⅓. If the tank stays empty afterwards, the model then switches to zero.',
    ],
  ),
  transformations: guide(
    'Shift the input of a curve',
    ['Horizontal shift h', -3, 3, 0.25, 2],
    (h) => {
      const p = graph(-5, 5, -1, 8, 1, 2)
      return frame(
        p.draw(
          <>
            {p.curve((t) => t * t, blue, -5, 5, true, 2)}
            {p.curve((t) => (t - h) ** 2)}
            {p.dot(h, 0)}
          </>,
        ),
        'Vertex = (' + round(h) + ', 0)',
        'The dashed curve is y = x². The new square becomes zero where x equals ' + round(h) + '.',
      )
    },
    'Pick a landmark such as the lowest point of a parabola. Changing the output by adding 3 increases its height by 3. Changing the input asks which new horizontal coordinate now produces the old value.',
    'For g(x) = f(x − h), the original input a is reached when x − h = a. Solve to get x = a + h. More generally, a landmark (a, b) on f moves to (a + h, sb + k) under s f(x − h) + k. Tracking two or three landmarks often reveals the entire transformation.',
    'The inside shift has an easily missed sign. In f(x + 2) the old input zero is reached at x = −2. A negative multiplier outside the function instead reflects heights across the horizontal axis.',
    'Create a downward-opening parabola with vertex (3, 8) that passes through (5, 0). Where is its second zero? On what interval is it at least 6?',
    'Use y = s(x − 3)² + 8. The known zero determines s.',
    [
      'Substitution gives 0 = 4s + 8, so s = −2. The curve is y = 8 − 2(x − 3)².',
      'The zeros satisfy (x − 3)² = 4. They are x = 1 and x = 5, equally far from the vertex.',
      'The height condition is (x − 3)² ≤ 1. This means 2 ≤ x ≤ 4, inclusive.',
    ],
  ),
  composition: guide(
    'Change the order of two operations',
    ['Input x', -4, 4, 1, 2],
    (x) =>
      frame(
        <>
          <g transform="translate(0 -22) scale(1 .69)">
            {chain([x, x + 3, 2 * (x + 3)], ['Input', 'Add 3', 'Double'], 2)}
          </g>
          <g transform="translate(0 94) scale(1 .69)">
            {chain([x, 2 * x, 2 * x + 3], ['Input', 'Double', 'Add 3'], 2)}
          </g>
        </>,
        'Top ' + round(2 * x + 6) + ' · bottom ' + round(2 * x + 3),
        'Doubling after adding three also doubles the added three. The top output stays three higher.',
      ),
    'Imagine two machines in a row. The output of the first becomes the input to the second. In g(f(x)), the inner brackets identify the first machine. Computing from the inside out helps you remember the order.',
    'Compose f(x) = x + 3 and g(x) = 2x. The forward order g(f(x)) gives 2x + 6. Reversing them gives 2x + 3. To undo the first sequence, undo the last operation first. Divide the final result by two, then subtract three.',
    'Check the intermediate result against the next domain. A square root followed by a reciprocal fails at zero, even though the square root itself accepts zero.',
    'Let f(x) = √(x − 1) and g(x) = 1/x. Find the real domain of each composition. Do the two compositions agree anywhere that both are defined?',
    'Write out both expressions. For the second, separate positive and negative x before multiplying an inequality by x.',
    [
      'For g(f(x)) = 1/√(x − 1), the square root must be strictly positive. This requires x > 1.',
      'For f(g(x)) = √(1/x − 1), require 1/x ≥ 1. Negative x fails. For positive x this gives 0 < x ≤ 1.',
      'Their domains do not overlap. There is no real input where the two outputs can be compared.',
    ],
  ),
  exponentials: guide(
    'Grow by a fixed factor',
    ['Growth per step (%)', 0, 60, 5, 25],
    (r) => {
      const v = range(7).map((i) => 10 * (1 + r / 100) ** i)
      return frame(
        columns(v, range(7), 6, Math.max(...v), 1),
        'After six steps ≈ ' + round(v[6]),
        'Start at 10. Each step multiplies the previous height by ' +
          round(1 + r / 100) +
          '. The horizontal labels count completed steps.',
      )
    },
    'Growing by two each day makes a constant difference. Growing by a factor of two gives a constant ratio. Begin with three and double three times. You see 3, 6, 12, 24. The increments themselves grow.',
    'The starting amount multiplies one copy of the growth factor per step. A positive factor below one models decay. To compare growth over unequal time intervals, convert factors to the same interval. A factor of four over two equal periods corresponds to a positive factor of two per period.',
    'Count elapsed periods carefully. The initial reading is at time zero. Six recorded values starting there span five intervals.',
    'A detector reading is 80 at minute 2 and 270 at minute 5. Assume a constant positive multiplier each minute. Recover the multiplier and the reading at minute zero. Find the first whole minute with a reading above 500.',
    'Divide the measurements. Three equal time intervals separate them.',
    [
      'The ratio is 270/80 = 27/8 = (3/2)³. The multiplier per minute is 1.5.',
      'Two steps before 80, the value was 80/(1.5)² = 320/9, about 35.56.',
      'From minute 5 the next readings are 405 and 607.5. The first reading above 500 occurs at minute 7.',
    ],
  ),
  logarithms: guide(
    'Read an exponent from a height',
    ['Target height', 1, 32, 1, 8],
    (n) => {
      const p = graph(0, 5, 0, 32, 1, 8),
        x = Math.log2(n)
      return frame(
        p.draw(
          <>
            {p.curve((t) => 2 ** t)}
            {p.ray(0, n, x, n, orange, true)}
            {p.ray(x, n, x, 0, blue, true)}
            {p.dot(x, n)}
          </>,
        ),
        'log₂(' + n + ') ≈ ' + round(x, 3),
        'Go across from height ' +
          n +
          ' to the curve y = 2ˣ. The horizontal position tells you which exponent produced that height.',
      )
    },
    'The logarithm answers a missing-exponent question. To find log₂ 8, ask how many factors of two produce eight. Since 2³ = 8, the answer is 3. A target between 8 and 16 gives a result between 3 and 4.',
    'For a fixed positive base other than 1, the exponential is one-to-one. Every positive target has a unique real exponent. Multiplying two powers adds their exponents. Reading that identity backwards explains why the logarithm of a product is a sum of logarithms.',
    'The product rule does not extend to addition. For example, log₂(4 + 4) is 3, while log₂ 4 + log₂ 4 is 4. Real logarithms also require positive arguments.',
    'Each yes/no question can split a list into two groups. How many answers are needed in the worst case to identify one of 1,000 possibilities? What changes with 1,025 possibilities?',
    'After k binary questions there are at most 2ᵏ answer sequences. Round up to a whole question and justify that the bound is reachable.',
    [
      'Nine answers distinguish at most 512 possibilities. Ten distinguish up to 1,024, enough for 1,000.',
      'Assign each choice a unique ten-bit label. Ask for the bits in order. This constructs a strategy meeting the bound.',
      'With 1,025 choices ten bits fall one short. Eleven suffice. For N choices, the minimum worst-case count is the ceiling of log₂ N.',
    ],
  ),
} satisfies ChapterGuides
