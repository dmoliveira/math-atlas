import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  errors: {
    goal: 'Measure absolute and relative error, propagate an input uncertainty and distinguish a sensitive problem from an unstable calculation.',
    recall: [
      'A measured length is 9.8 m and a reference length is 10 m. How far apart are they?',
      'The difference is −0.2 m in the order measured minus reference. The absolute error is the magnitude of that difference, 0.2 m.',
    ],
    concept: [
      'Choose a scale for the error',
      'Absolute error is the size of the discrepancy in the original units. Relative error divides by the magnitude of a known nonzero reference. A discrepancy of one millimetre can be a large fraction of a small feature and a tiny fraction of a long beam. Near a zero reference, use a stated absolute tolerance.',
      'Conditioning describes sensitivity of the mathematical problem to the input. If two measured lengths are nearly equal, a small change in either can be large compared with their difference. Stability describes how a method handles numerical errors. Algebraically equivalent expressions can behave differently when the machine rounds intermediate results.',
    ],
    comparison: {
      caption: 'A fixed error of 0.01 m at different scales',
      columns: ['Reference length', 'Absolute error', 'Relative error'],
      rows: [
        ['10 m', '0.01 m', '0.1%'],
        ['1 m', '0.01 m', '1%'],
        ['0.05 m', '0.01 m', '20%'],
      ],
      observation:
        'An identical discrepancy can appear much larger after division by a small reference. At zero, the relative error is undefined.',
    },
    example: {
      title: 'Evaluate a small difference without cancellation',
      problem:
        'Compute √(1 + x) − 1 for x = 0.0001. A calculator rounds the square root to four decimal places. How can you preserve a meaningful answer?',
      steps: [
        [
          'Inspect the direct subtraction',
          'The square root is about 1.000049999. Rounding it to four decimal places gives 1.0000. Subtracting one would then give zero.',
        ],
        [
          'Rewrite the expression',
          'Multiply numerator and denominator by the conjugate. This replaces the subtraction of nearly equal values with a small numerator you already know.',
          tex`\sqrt{1+x}-1=\frac{x}{\sqrt{1+x}+1}`,
        ],
        [
          'Use the rounded denominator',
          'The denominator is close to two. Dividing the known input by that value gives a useful result if the final answer is kept in scientific notation.',
          tex`0.0001/2=5\times10^{-5}`,
        ],
      ],
      check:
        'The exact value is about 0.00004999875. The rewritten expression avoids losing the small difference in an intermediate subtraction. Keep enough final digits to display the result.',
    },
    exercises: [
      [
        'Compute relative error',
        'A reference is 80 units and an estimate is 82. What is the relative error as a proportion?',
        'Divide the absolute difference by 80.',
        [
          'The absolute error is |82 − 80| = 2 units.',
          'The relative error is 2/80 = 0.025, equivalent to 2.5%.',
        ],
        0.025,
      ],
      [
        'Bound a product',
        'A square has measured side length 5 cm with absolute error at most 0.1 cm. Find the greatest possible area in square centimetres.',
        'Use the largest possible side length.',
        [
          'The true length lies between 4.9 and 5.1 cm. Squaring is increasing over this positive interval.',
          'The largest possible area is 5.1² = 26.01 cm². The nominal area is 25 cm².',
        ],
        26.01,
      ],
      [
        'Test a residual',
        'Two proposed roots give residuals of 0.01 in the equations x = 0 and 0.001x = 0. Can the same residual imply very different errors in x?',
        'Solve each equation with the right-hand side changed to 0.01.',
        [
          'For the first equation, x = 0.01 gives residual 0.01 and has error 0.01 from the root.',
          'For the second, x = 10 gives the same residual but has error ten. A residual must be interpreted in the scale of the equation.',
        ],
      ],
    ],
    connection: [
      'newton',
      'An iterative root finder can report a small residual at a poor estimate. The local slope helps translate the residual into an estimated correction.',
    ],
  },
  bisection: {
    goal: 'Maintain a sign-changing bracket for a continuous function and calculate a guaranteed error bound for its midpoint.',
    recall: [
      'A continuous curve has negative height at one point and positive height at a later point. What must happen somewhere in between?',
      'It must pass through height zero at least once. Continuity prevents it from jumping across zero. This is the intermediate value property.',
    ],
    concept: [
      'Preserve a root inside the interval',
      'Start with a continuous function and two endpoints of opposite sign. Test the midpoint. If it is zero, the search is complete. Otherwise keep the midpoint and the endpoint with the opposite sign. Continuity guarantees a root inside the retained bracket.',
      'A bracket of width W becomes W/2ᵏ after k halvings. Its midpoint is at most half that width from any root inside. Use this guaranteed distance to choose when to stop. A small function value alone gives little information about the distance to a root on a very flat graph.',
    ],
    comparison: {
      caption: 'Bisect a bracket of width 4',
      columns: ['Halvings', 'Remaining width', 'Midpoint error bound'],
      rows: [
        ['0', '4', '2'],
        ['2', '1', '0.5'],
        ['5', '0.125', '0.0625'],
      ],
      observation:
        'Every additional halving divides the bound by two. Width and midpoint error are different quantities, so check which one the problem requests.',
    },
    example: {
      title: 'Bracket the cube root of five',
      problem:
        'Apply three bisection updates to f(x) = x³ − 5 on [1, 2]. Give the new bracket and an error bound for its midpoint.',
      steps: [
        [
          'Check the first midpoint',
          'The endpoint values are −4 and 3. At 1.5 the cube is 3.375, below five. Keep the interval from 1.5 to two.',
          tex`f(1.5)=-1.625`,
        ],
        [
          'Keep the positive endpoint',
          'The next midpoint is 1.75. Its cube exceeds five, so it becomes the new upper endpoint.',
          tex`f(1.75)=0.359375`,
        ],
        [
          'Update once more',
          'The midpoint 1.625 gives a negative value, so the final interval is [1.625, 1.75]. Its midpoint is 1.6875.',
          tex`\frac{1.75-1.625}{2}=0.0625`,
        ],
      ],
      check:
        'The initial width was one. Three halvings leave width 1/8, giving the same error bound of 1/16. The actual root is about 1.710, inside the bracket.',
    },
    exercises: [
      [
        'Update a bracket',
        'Start with f(x) = x² − 6 on [2, 3]. After one bisection update, what is the new upper endpoint?',
        'Evaluate at the midpoint 2.5.',
        [
          'The midpoint gives 2.5² − 6 = 0.25, which is positive.',
          'The lower endpoint has negative value, so retain [2, 2.5]. The upper endpoint is 2.5.',
        ],
        2.5,
      ],
      [
        'Choose a stopping count',
        'A bracket has width two. How many halvings guarantee a midpoint error at most 0.01?',
        'The initial error bound is one. Divide it by powers of two.',
        [
          'After six halvings the bound is 1/64, about 0.0156. This exceeds the target.',
          'After seven it is 1/128, about 0.0078. Seven is the smallest sufficient count.',
        ],
        7,
      ],
      [
        'Check a missing assumption',
        'The function f(x) = 1/x has opposite signs at −1 and 1. Does that bracket guarantee a root? Explain.',
        'Check whether the function is defined and continuous on the whole interval.',
        [
          'The function is undefined at zero and has no real zero. Its signs change across a discontinuity.',
          'The intermediate value property requires continuity throughout the bracket. The first midpoint is already undefined here.',
        ],
      ],
    ],
    connection: [
      'binary-search',
      'Bisection and binary search both preserve a candidate interval and halve it. A sign change certifies a continuous root, while sorted order certifies where a key could lie.',
    ],
  },
  newton: {
    goal: 'Derive a Newton update from a tangent line, compute successive estimates and recognise a step that needs a safeguard.',
    recall: [
      'A line has value six at x = 2 and slope three. At what input does it cross zero?',
      'To lose six units of height at slope three, move two units left. The crossing is at x = 0.',
    ],
    concept: [
      'Follow the tangent to the axis',
      'At a current guess x, a small displacement h changes a smooth function by approximately f′(x)h. Set the predicted value f(x) + f′(x)h equal to zero and solve. The proposed correction is −f(x)/f′(x). Adding it to the current guess gives the next estimate.',
      'Newton’s method can converge quickly near a simple root, meaning a root with nonzero derivative. Far from the root, the tangent may cross the axis far away. Check for a zero or very small derivative before dividing. With a reliable bracket you can reject a step outside it and bisect instead.',
    ],
    comparison: {
      caption: 'Newton updates for x² − 5 starting at three',
      columns: ['Current guess', 'Function value', 'Next guess'],
      rows: [
        ['3', '4', '2.333333'],
        ['2.333333', '0.444444', '2.238095'],
        ['2.238095', '0.009070', '2.236069'],
      ],
      observation:
        'The residual shrinks rapidly as the estimate nears √5. Values in the table are rounded after each full-precision calculation.',
    },
    example: {
      title: 'Find a cube root with two tangent steps',
      problem:
        'Use Newton’s method on f(x) = x³ − 10 starting at x = 2. Compute two updates and compare their residuals.',
      steps: [
        [
          'Derive the correction',
          'The slope is 3x². Dividing the function value by this slope gives the amount to subtract at a nonzero guess.',
          tex`x_{\mathrm{new}}=x-\frac{x^3-10}{3x^2}`,
        ],
        [
          'Take the first step',
          'At two the residual is −2 and the slope is twelve. The correction is positive because the tangent crosses the axis to the right.',
          tex`x_1=2+\tfrac{2}{12}=\tfrac{13}{6}`,
        ],
        [
          'Repeat at the new point',
          'The first estimate has residual 37/216 and slope 169/12. Subtract their ratio to get the next guess.',
          tex`x_2=\tfrac{13}{6}-\tfrac{37}{3042}\approx2.15450`,
        ],
      ],
      check:
        'The first residual has magnitude about 0.1713. The second is about 0.00096. Both are much smaller than the original magnitude of two. The true root is about 2.15443.',
    },
    exercises: [
      [
        'Take a tangent step',
        'For f(x) = x² − 7, start at x = 3. What is the next Newton estimate?',
        'The residual is two and the derivative is six.',
        [
          'At three the tangent has slope six and height two. Subtract 2/6 from the current input.',
          'The next estimate is 3 − 1/3 = 8/3.',
        ],
        8 / 3,
      ],
      [
        'Check a linear equation',
        'For f(x) = 4x − 9, start at x = −5. What root does one Newton step give?',
        'The tangent to a straight line is the line itself.',
        [
          'The residual at −5 is −29 and the slope is four.',
          'The new guess is −5 + 29/4 = 9/4. It makes the original function zero.',
        ],
        9 / 4,
      ],
      [
        'Explain a failure',
        'A student tries Newton’s method for x³ − 1 = 0 with initial guess zero. What fails? Suggest a safe way to locate the root.',
        'Find the derivative at zero and inspect the signs at zero and two.',
        [
          'The derivative is 3x², which vanishes at zero. The Newton correction would divide by zero.',
          'The continuous function has opposite signs at zero and two. Bisection on this bracket tests one first and finds the exact root.',
        ],
      ],
    ],
    connection: [
      'bisection',
      'A sign-changing bracket gives a fallback when a Newton step is too large. Combining a fast tangent step with a bracket can preserve a guaranteed error bound.',
    ],
  },
  interpolation: {
    goal: 'Estimate a value between two samples using linear weights, check the result and identify the extra assumptions in extrapolation.',
    recall: [
      'A time lies three quarters of the way from 4 seconds to 12 seconds. What time is it?',
      'The interval has width eight seconds. Three quarters of it is six seconds. Starting at four gives ten seconds.',
    ],
    concept: [
      'Use the fraction of the input interval',
      'Suppose samples are recorded at a and b with a < b. For an input x, the fraction of the way across is t = (x − a)/(b − a). A straight line then moves the same fraction of the way from the first output to the second. The estimate is the first output plus t times their difference.',
      'Equivalently, the two endpoint weights are 1 − t and t. They sum to one. For an interior input both are nonnegative, so the estimate lies between the endpoint values. Outside the interval one weight is negative. The estimate then depends on extending the observed trend beyond the data.',
    ],
    comparison: {
      caption: 'Interpolate between (2, 8) and (6, 20)',
      columns: ['Input x', 'Fraction across', 'Estimate'],
      rows: [
        ['2', '0', '8'],
        ['3', '1/4', '11'],
        ['5', '3/4', '17'],
        ['6', '1', '20'],
      ],
      observation:
        'The slope is three output units per input unit. Moving from three to five increases the estimate by six, exactly as the endpoint weights predict.',
    },
    example: {
      title: 'Estimate a crossing time from two samples',
      problem:
        'A probe reads 14 °C at minute three and 26 °C at minute nine. Assuming linear change, estimate when it reaches 21 °C. How would you check this estimate?',
      steps: [
        [
          'Find the output fraction',
          'The temperature rises by twelve degrees in total. Reaching 21 requires a rise of seven degrees from the first sample.',
          tex`t=\frac{21-14}{26-14}=\frac7{12}`,
        ],
        [
          'Apply the fraction to time',
          'The interval lasts six minutes. Seven twelfths of it is three and a half minutes.',
          tex`x=3+\tfrac7{12}(9-3)=6.5`,
        ],
        [
          'Verify with a slope',
          'The temperature rises at two degrees per minute. After 3.5 minutes beyond the first sample, it has risen by seven degrees.',
          tex`14+2(6.5-3)=21`,
        ],
      ],
      check:
        'The estimate lies within the recorded interval. A reading near minute 6.5 could test the linear assumption. The two endpoints alone cannot establish the true path between them.',
    },
    exercises: [
      [
        'Blend endpoint values',
        'A reading is 15 at x = 2 and 35 at x = 10. Find the linear estimate at x = 4.',
        'The requested input is one quarter of the way across.',
        [
          'The output rises by twenty over the full interval. One quarter of that rise is five.',
          'The estimated value is 15 + 5 = 20.',
        ],
        20,
      ],
      [
        'Recover an input',
        'A straight line passes through (0, 12) and (5, 2). At what x does it have value six?',
        'Find the fraction of the ten-unit fall that has occurred.',
        [
          'The output must fall by six out of ten units. That is 0.6 of the interval.',
          'The input is 0 + 0.6 × 5 = 3. The line 12 − 2x also gives six there.',
        ],
        3,
      ],
      [
        'Identify extrapolation',
        'A student uses samples at x = 1 and x = 4 to estimate the output at x = 7. Find the two weights and explain the risk.',
        'Compute the fraction (7 − 1)/(4 − 1).',
        [
          'The fraction is two, so the weights are −1 and 2. The estimate extends the line by another full interval.',
          'The output is no longer guaranteed to lie between the sample values. A change in the trend after x = 4 can make the estimate unreliable.',
        ],
      ],
    ],
    connection: [
      'trapezoids',
      'The trapezoidal rule integrates the straight line between each pair of samples. Its accuracy depends on how closely those lines approximate the original curve.',
    ],
  },
  differences: {
    goal: 'Estimate a derivative from table values, compare forward and centred formulas and quantify the effect of measurement noise.',
    recall: [
      'Two samples at times 1 and 3 have readings 4 and 10. What rate does the secant between them give?',
      'The reading increases by six over two time units. The average rate between the samples is three per time unit.',
    ],
    concept: [
      'Place the samples around the point',
      'A forward difference compares f(x + h) with f(x). A centred difference compares f(x + h) with f(x − h), which are separated by 2h. The forward estimate needs a sample on just one side. The centred estimate uses both sides and is often more accurate for smooth functions.',
      'For a quadratic, the terms in h² are the same in both samples and cancel exactly. A cubic leaves a term proportional to h² after division by 2h. Reducing h then improves the approximation, but the same division magnifies any fixed noise in the two readings.',
    ],
    comparison: {
      caption: 'Estimate the derivative of x³ at x = 1',
      columns: ['Step h', 'Forward difference', 'Centred difference'],
      rows: [
        ['0.5', '4.75', '3.25'],
        ['0.1', '3.31', '3.01'],
        ['0.01', '3.0301', '3.0001'],
      ],
      observation:
        'The true derivative is three. The centred error equals h² in this example. A tenfold reduction of h cuts that error by a factor of 100 for exact data.',
    },
    example: {
      title: 'Estimate speed from noisy positions',
      problem:
        'A vehicle is at 17.1 m at t = 1.9 s and 18.7 m at t = 2.1 s. Each recorded position has error at most 0.02 m. Estimate the velocity at two seconds and bound the contribution of measurement errors.',
      steps: [
        [
          'Calculate the gap',
          'The two samples are 0.1 seconds on either side of the target. The full time interval is 0.2 seconds.',
          tex`2h=2.1-1.9=0.2`,
        ],
        [
          'Compute the centred estimate',
          'Use the signed position difference over the full interval. The result is in metres per second.',
          tex`\frac{18.7-17.1}{0.2}=8`,
        ],
        [
          'Bound the noise',
          'One reading could be high by 0.02 m and the other low by the same amount. Their difference could therefore be off by 0.04 m.',
          tex`\frac{0.02+0.02}{0.2}=0.2`,
        ],
      ],
      check:
        'The true secant rate lies between 7.8 and 8.2 m/s. To guarantee an error bound for the instantaneous velocity, you would also need information about how the motion bends between samples.',
    },
    exercises: [
      [
        'Use a centred difference',
        'The readings are f(4.5) = 20 and f(5.5) = 32. What is the centred estimate of f′(5)?',
        'Use the full distance between the two inputs.',
        [
          'The input gap is 5.5 − 4.5 = 1. The output difference is twelve.',
          'The estimate is 12/1 = 12.',
        ],
        12,
      ],
      [
        'Measure a truncation error',
        'Use a forward difference with h = 0.25 for f(x) = x² at x = 3. How much does the estimate exceed the true derivative?',
        'Expand (3 + h)² and cancel the constant term.',
        [
          'The quotient is (6h + h²)/h = 6 + h. At h = 0.25 it gives 6.25.',
          'The exact slope is six. The excess is 0.25.',
        ],
        0.25,
      ],
      [
        'Explain the noise trade-off',
        'Each sample has an unknown error of magnitude at most ε. Why can halving h double the noise contribution to a centred difference?',
        'Bound the difference between the two sample errors.',
        [
          'The difference between the errors has magnitude at most 2ε. The denominator is 2h, giving a noise bound of ε/h.',
          'Halving h doubles this bound, even though the smooth-function approximation error may shrink. The best step depends on both effects.',
        ],
      ],
    ],
    connection: [
      'taylor',
      'Taylor expansions show which powers of the step size cancel between samples. This explains the higher accuracy of centred differences for smooth functions.',
    ],
  },
  trapezoids: {
    goal: 'Estimate an integral from unevenly spaced readings and identify the sign of the error for a convex or concave graph.',
    recall: [
      'A trapezoid has parallel sides of lengths two and six, separated by three units. What is its area?',
      'Average the parallel lengths to get four, then multiply by the separation. The area is twelve square units.',
    ],
    concept: [
      'Integrate a straight-line approximation',
      'Connect neighbouring samples by straight segments. On each interval, the area under the segment is the width times the average of the two endpoint heights. For uneven sample times, calculate every width separately. A long interval should contribute more than a short interval at the same average height.',
      'A convex curve lies below its chords, so the trapezoidal estimate is at least the integral over that interval. A concave curve lies above its chords. A linear function coincides with the connecting segments, making the rule exact. These comparisons also apply to signed areas below the axis.',
    ],
    comparison: {
      caption: 'Estimate the integral of x² from zero to one',
      columns: ['Equal panels', 'Trapezoidal estimate', 'Excess over 1/3'],
      rows: [
        ['1', '1/2', '1/6'],
        ['2', '3/8', '1/24'],
        ['4', '11/32', '1/96'],
      ],
      observation:
        'Doubling the panel count reduces the excess by a factor of four for this quadratic. Each chord sits above the graph between its endpoints.',
    },
    example: {
      title: 'Estimate energy from an irregular log',
      problem:
        'A device draws 3 W at time zero, 7 W at 2 seconds, 5 W at 5 seconds and 1 W at 6 seconds. Estimate the energy in joules and the average power over the six seconds.',
      steps: [
        [
          'Find the interval widths',
          'The sample times are uneven. The intervals last two, three and one seconds. Their average powers are five, six and three watts.',
        ],
        [
          'Add the contributions',
          'Multiply each average by its own duration. A watt times a second is one joule.',
          tex`E\approx2(5)+3(6)+1(3)=31\ \mathrm J`,
        ],
        [
          'Recover the average',
          'Divide the estimated energy by the total duration. This accounts for how long each rate lasted.',
          tex`\bar P\approx\frac{31}{6}=5.167\ \mathrm W`,
        ],
      ],
      check:
        'The average lies between the smallest and largest readings. The simple average of the four readings is four watts. That would underestimate energy here because the device spends longer near the higher readings.',
    },
    exercises: [
      [
        'Integrate two panels',
        'At x = 0, 1 and 2 a function has values 2, 4 and 8. Estimate its integral using two trapezoids.',
        'Each interval has width one.',
        [
          'The first panel has average height three and the second has average height six.',
          'Their areas are three and six, giving a total estimate of nine.',
        ],
        9,
      ],
      [
        'Use uneven spacing',
        'A flow is 6 L/min at t = 0, 2 L/min at t = 2 and 4 L/min at t = 5. Estimate the volume in litres using trapezoids.',
        'Use widths two and three minutes.',
        [
          'The first interval contributes 2 × (6 + 2)/2 = 8 litres.',
          'The next contributes 3 × (2 + 4)/2 = 9 litres. The total is 17 litres.',
        ],
        17,
      ],
      [
        'Compare to an exact integral',
        'The function f(x) = 4 − x² is sampled at zero and two. Does a single trapezoid give an underestimate or overestimate? Verify with an antiderivative.',
        'The graph bends downwards, and its endpoint heights are four and zero.',
        [
          'The chord sits below the concave graph. The trapezoid has area 2 × (4 + 0)/2 = 4.',
          'The antiderivative 4x − x³/3 gives 8 − 8/3 = 16/3 over the interval. The estimate falls short by 4/3.',
        ],
      ],
    ],
    connection: [
      'riemann',
      'A trapezoid averages the two rectangle heights on the same interval. For equal widths, the whole trapezoidal estimate is the average of the left and right sums.',
    ],
  },
} satisfies ChapterText
