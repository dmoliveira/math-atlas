import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  riemann: {
    goal: 'Estimate an accumulation from sampled rates and use lower and upper sums to judge the accuracy of the estimate.',
    recall: [
      'Water enters a tank at a steady 3 litres per minute for four minutes. How much arrives?',
      'Multiply the rate by the time. The minutes cancel and the result is twelve litres. On a rate graph this is the area of a rectangle of width four and height three.',
    ],
    concept: [
      'Turn a rate into an amount',
      'When a rate varies, split the time interval into short pieces. Within each piece, use one sampled rate as if it held for the whole piece. Multiply by the width before adding. This is a Riemann sum. Even with unequal widths, each contribution has the units of the accumulated quantity.',
      'For an increasing rate, the left endpoint gives the smallest height in each slice and the right endpoint the largest. The two rectangle sums therefore enclose the true accumulation. For equal widths, subtract the two sums. Every interior sample cancels, leaving the width times the difference between the final and initial rates.',
    ],
    comparison: {
      caption: 'Estimate the integral of t² from zero to one',
      columns: ['Equal slices', 'Left sum', 'Right sum'],
      rows: [
        ['1', '0', '1'],
        ['2', '0.125', '0.625'],
        ['4', '0.21875', '0.46875'],
      ],
      observation:
        'The gap shrinks from one to one quarter. The true area is one third. A finer partition improves the bound even before you know the exact integral.',
    },
    example: {
      title: 'Estimate water collected from a changing flow',
      problem:
        'For six minutes, the inflow rate is q(t) = 2 + t litres per minute. Use three equal intervals to bracket the total, then compute a midpoint estimate.',
      steps: [
        [
          'Set the width',
          'Each interval lasts two minutes. Read the rate at times zero, two, four and six to get 2, 4, 6 and 8 litres per minute.',
        ],
        [
          'Bound the total',
          'Use the first three rates for the lower sum and the last three for the upper sum. Multiply by the time width.',
          tex`L=2(2+4+6)=24,\quad R=2(4+6+8)=36`,
        ],
        [
          'Sample each midpoint',
          'The midpoint rates at times one, three and five are 3, 5 and 7. The estimated volume is 30 litres.',
          tex`M=2(3+5+7)=30`,
        ],
      ],
      check:
        'The graph is a straight line. The average of the first and last rates is five, giving 30 litres over six minutes. For a linear rate the midpoint estimate is exact on every slice.',
    },
    exercises: [
      [
        'Weight unequal intervals',
        'A flow is 4 L/min for two minutes and 7 L/min for the next three. How many litres arrive?',
        'Use the actual duration of each interval.',
        [
          'The first interval supplies 4 × 2 = 8 litres. The second supplies 7 × 3 = 21 litres.',
          'Adding the contributions gives 29 litres. The longer interval has the larger weight.',
        ],
        29,
      ],
      [
        'Compute a lower sum',
        'Use four left rectangles of equal width to estimate the area under f(x) = 1 + 2x from 0 to 4. What is the estimate?',
        'The four left endpoints are 0, 1, 2 and 3.',
        [
          'The width is one, and the heights are 1, 3, 5 and 7.',
          'The left sum is 1 × (1 + 3 + 5 + 7) = 16. The increasing graph puts the exact area above this estimate.',
        ],
        16,
      ],
      [
        'Interpret a negative rate',
        'A rate is −2 for the first minute and +2 for the next. Why is the signed accumulation zero even though the two rectangles have positive geometric areas?',
        'Label the first interval as a loss and the second as a gain.',
        [
          'The first interval removes two units. The second adds two, giving a net change of zero.',
          'Each rectangle covers two square units on the graph. Their unsigned areas add to four, which measures the total amount moved in either direction.',
        ],
      ],
    ],
    connection: [
      'trapezoids',
      'A rectangle uses a single height. A trapezoid uses both endpoints of the interval and follows a sloping line between them, capturing a linear rate exactly.',
    ],
  },
  antiderivatives: {
    goal: 'Reconstruct a quantity from its rate, use an initial value to determine the integration constant and verify by differentiation.',
    recall: [
      'What is the derivative of 4t² + 7? How does it change if the seven is replaced by 100?',
      'Both derivatives equal 8t. A constant adds the same amount at every time, so it disappears when you measure change.',
    ],
    concept: [
      'Restore the missing starting value',
      'A velocity tells you how fast position changes. To recover a position, find a function whose derivative gives the velocity. If the rate is 6t², try a cube. Differentiating t³ gives 3t², so the required coefficient is two. The antiderivative is 2t³ plus a constant.',
      'Every constant gives the same rate. A measurement at a specified time fixes which member of the family you need. If the known position is at t = 2, substitute two before solving for the constant. Only a measurement at zero directly gives the constant for a polynomial with no other constant term.',
    ],
    comparison: {
      caption: 'Three position functions with velocity 4t',
      columns: ['Position', 'At t = 0', 'At t = 2'],
      rows: [
        ['2t² − 3', '−3', '5'],
        ['2t²', '0', '8'],
        ['2t² + 5', '5', '13'],
      ],
      observation:
        'Each position changes by eight units over the interval. The three curves differ only in their starting levels, so a velocity record cannot identify the starting position by itself.',
    },
    example: {
      title: 'Recover the charge on a capacitor',
      problem:
        'In a simplified model a current is I(t) = 6t² − 4t amperes for t in seconds. Charge Q is measured in coulombs, with Q′(t) = I(t). The measured charge at t = 1 is five coulombs. Find Q(3).',
      steps: [
        [
          'Reverse the power rule',
          'For the square term use a cube with coefficient two. For the linear term use a square with coefficient −2. Keep the unknown constant.',
          tex`Q(t)=2t^3-2t^2+C`,
        ],
        [
          'Use the observation',
          'The two variable terms cancel at t = 1. The observation therefore fixes the constant at five.',
          tex`Q(1)=2-2+C=5`,
        ],
        [
          'Predict the new charge',
          'Evaluate the completed function at three seconds. The answer includes the initial level and the intervening change.',
          tex`Q(3)=54-18+5=41\ \mathrm C`,
        ],
      ],
      check:
        'Differentiation returns 6t² − 4t. The charge grows by 36 coulombs between one and three seconds, and the current is positive over this interval.',
    },
    exercises: [
      [
        'Reverse a derivative',
        'A function has derivative 12x² and value −2 at zero. Find its value at x = 2.',
        'A cube differentiates to three times the square.',
        [
          'An antiderivative is 4x³ + C. The value at zero gives C = −2.',
          'At two the value is 4 × 8 − 2 = 30. Differentiation recovers 12x².',
        ],
        30,
      ],
      [
        'Use a later observation',
        'A car’s velocity is 4t + 3 m/s. At t = 2 s its position is 20 m. What is its position in metres at t = 5 s?',
        'Find the constant from the observation at two seconds.',
        [
          'Position is 2t² + 3t + C. At two, 8 + 6 + C = 20, so C = 6.',
          'At five the position is 50 + 15 + 6 = 71 m.',
        ],
        71,
      ],
      [
        'Explain the constant',
        'A student gives x³ as the only antiderivative of 3x². Find another, and explain why adding a constant always works.',
        'Try lifting the graph vertically by seven.',
        [
          'The derivative of x³ + 7 is also 3x². The added seven has derivative zero.',
          'On an interval, any two antiderivatives differ by a constant because their difference has derivative zero throughout the interval.',
        ],
      ],
    ],
    connection: [
      'rate-laws',
      'An initial value paired with a rate law determines a trajectory. When the rate depends on the unknown quantity itself, this becomes a differential equation.',
    ],
  },
  'fundamental-theorem': {
    goal: 'Use an antiderivative to evaluate a definite integral and separate a net change from the total amount that moved.',
    recall: [
      'If a tank contains 7 litres at noon and 11 litres at one o’clock, what was its net change?',
      'Subtract the earlier reading from the later reading. The net change is four litres, even if water entered and left during the hour.',
    ],
    concept: [
      'Why endpoint subtraction works',
      'Imagine tracking an accumulated quantity A. Over a short interval of width h, adding a nearly constant rate f(x) changes A by approximately f(x)h. Divide by h and shrink the interval. At a point where f is continuous, the derivative of A is f.',
      'Any antiderivative F of f therefore differs from the accumulation by a constant on the interval. Subtracting F at the two endpoints cancels that constant. If f changes sign, this subtraction gives the net change. For total movement, split at sign changes and add the magnitudes of the pieces.',
    ],
    comparison: {
      caption: 'Velocity v(t) = 2t − 4 over four seconds',
      columns: ['Time interval', 'Signed displacement', 'Distance'],
      rows: [
        ['0 to 2', '−4 m', '4 m'],
        ['2 to 4', '+4 m', '4 m'],
        ['0 to 4', '0 m', '8 m'],
      ],
      observation:
        'The two equal triangular regions have opposite signs in the integral. The vehicle comes back to its start after travelling eight metres.',
    },
    example: {
      title: 'Track water through a reversible pump',
      problem:
        'The net flow into a tank is q(t) = 3t − 6 litres per minute from t = 0 to t = 5. Find the net change, total volume moved and the lowest tank level if it starts with ten litres.',
      steps: [
        [
          'Find the reversal time',
          'The flow is negative until t = 2 and positive afterwards. The lowest tank level occurs at that change of direction.',
          tex`3t-6=0\quad\Rightarrow\quad t=2`,
        ],
        [
          'Evaluate the accumulated change',
          'Use F(t) = 1.5t² − 6t. Its values at zero, two and five give the changes over the two pieces.',
          tex`F(0)=0,\quad F(2)=-6,\quad F(5)=7.5`,
        ],
        [
          'Interpret the pieces',
          'The pump removes six litres and adds 13.5 litres. The minimum amount is 10 − 6 = 4 litres. The net change is 7.5 litres.',
          tex`|{-6}|+|13.5|=19.5\ \mathrm L`,
        ],
      ],
      check:
        'A graph of the rate gives two triangles. Their areas are 2 × 6/2 = 6 and 3 × 9/2 = 13.5. The tank finishes with 17.5 litres, and never empties.',
    },
    exercises: [
      [
        'Subtract endpoints',
        'Evaluate the integral of 6x² between x = 1 and x = 3.',
        'Find an antiderivative with a cubic term.',
        [
          'An antiderivative is 2x³. Its values at three and one are 54 and 2.',
          'Subtract to get 52. Adding any constant would change both values by the same amount.',
        ],
        52,
      ],
      [
        'Count distance',
        'A particle has velocity v(t) = t − 1 m/s from t = 0 to t = 3. Find the total distance in metres.',
        'Split at the point where velocity changes sign.',
        [
          'The negative portion is a triangle with base one and height one. Its distance is 0.5 m.',
          'The positive portion has base two and height two, giving 2 m. The total is 2.5 m.',
        ],
        2.5,
      ],
      [
        'Reverse the bounds',
        'Why is the integral of a continuous function from b to a the negative of its integral from a to b?',
        'Write each using the same antiderivative.',
        [
          'In the first order the result is F(a) − F(b). In the other order it is F(b) − F(a).',
          'These differences sum to zero. Reversing the limits reverses the direction in which the accumulation is counted.',
        ],
      ],
    ],
    connection: [
      'double-integrals',
      'An integral adds contributions from short intervals. A double integral extends the same idea to a region divided into small patches.',
    ],
  },
  substitution: {
    goal: 'Choose a new variable, convert the differential and the bounds, and check the resulting integral by the chain rule.',
    recall: [
      'What is the derivative of (1 + x²)⁴?',
      'The outer derivative is four times the inner expression cubed. The derivative of the inner expression is 2x. The product gives 8x(1 + x²)³.',
    ],
    concept: [
      'Look for a changing inner expression',
      'If an integrand contains a power of a complicated expression, name that expression u. Differentiate it to see whether the remaining factors make up du. In x(1 + x²)³, the inner derivative is 2x. The integrand has half that factor, so x dx becomes du/2.',
      'For a definite integral, the original limits are values of x. Calculate the corresponding values of u before integrating in the new variable. A decreasing substitution reverses their order. Keep the sign from the differential as well, so both changes are accounted for.',
    ],
    comparison: {
      caption: 'How to recognise a useful substitution',
      columns: ['Integrand', 'Choose u', 'Replace the other factor'],
      rows: [
        ['x(x² + 1)³', 'x² + 1', 'x dx = du/2'],
        ['(3x − 2)⁵', '3x − 2', 'dx = du/3'],
        ['2x exp(x²)', 'x²', '2x dx = du'],
      ],
      observation:
        'In each case the remaining factor is proportional to the derivative of the chosen inner expression. A constant multiplier can be moved outside the integral.',
    },
    example: {
      title: 'Integrate a decreasing square root',
      problem:
        'Evaluate the integral of x√(9 − x²) from zero to three. Track the sign when the new variable decreases.',
      steps: [
        [
          'Choose the inner expression',
          'The derivative of 9 − x² is −2x. Replace x dx with −du/2. The limits become nine at the start and zero at the end.',
          tex`u=9-x^2,\quad du=-2x\,dx`,
        ],
        [
          'Reverse the bounds',
          'The negative sign cancels the sign from reversing the order. The remaining integral is a power of u.',
          tex`-\tfrac12\int_9^0\sqrt u\,du=\tfrac12\int_0^9 u^{1/2}\,du`,
        ],
        [
          'Evaluate the power',
          'The antiderivative of the square root is two thirds of u to the power three halves. The factor one half leaves a coefficient of one third.',
          tex`\tfrac13(9^{3/2}-0)=\tfrac{27}{3}=9`,
        ],
      ],
      check:
        'An antiderivative in the original variable is −(9 − x²)√(9 − x²)/3. Its derivative gives x√(9 − x²). The integrand is nonnegative over the interval, consistent with a positive result.',
    },
    exercises: [
      [
        'Change a linear input',
        'Evaluate the integral of (2x + 1)² from zero to one.',
        'Take u = 2x + 1. The new limits are one and three.',
        [
          'The differential is du = 2 dx. The transformed integral is half the integral of u² from one to three.',
          'Evaluate u³/6 at the bounds to get (27 − 1)/6 = 13/3.',
        ],
        13 / 3,
      ],
      [
        'Find the inner rate',
        'Evaluate the integral of 3x²(x³ + 2) from x = 0 to x = 2.',
        'The derivative of x³ + 2 is exactly the factor outside the parentheses.',
        [
          'Set u = x³ + 2. Then du = 3x² dx, and the bounds are two and ten.',
          'Integrating u gives u²/2. The result is (100 − 4)/2 = 48.',
        ],
        48,
      ],
      [
        'Diagnose a missing multiplier',
        'A student integrates (4x + 3)² and gets (4x + 3)³/3. Differentiate that candidate, then fix it.',
        'Use the chain rule on the cube.',
        [
          'The derivative of the candidate is 4(4x + 3)². It is four times the required integrand.',
          'Divide the candidate by four. The corrected family is (4x + 3)³/12 + C, where C is constant.',
        ],
      ],
    ],
    connection: [
      'chain-rule',
      'Differentiation checks the entire substitution. The derivative of the inner expression reappears as the factor that accompanied the original integrand.',
    ],
  },
  'geometric-series': {
    goal: 'Find a finite geometric sum, identify when the infinite sum exists and bound the amount left after a chosen number of terms.',
    recall: [
      'A sequence begins 8, 4, 2. What are its next two terms and its common ratio?',
      'Each term is half its predecessor. The next terms are one and one half. The common ratio is 1/2.',
    ],
    concept: [
      'Separate a term from a running total',
      'A geometric sequence has a first term a and a constant ratio r. Its nth term is a times r to the power n − 1. The corresponding series adds the terms. For a finite sum of n terms, multiplying by r shifts the entire list one place, so subtracting leaves just the first term and the shifted last term.',
      'For |r| < 1 the shifted last term approaches zero. The sum approaches a/(1 − r). The remainder after n terms is arⁿ/(1 − r), because the tail begins with arⁿ. With a negative ratio the sign alternates, so use the magnitude of the remainder to bound the error.',
    ],
    comparison: {
      caption: 'The first terms of 8 + 4 + 2 + …',
      columns: ['Terms kept', 'Running total', 'Still to come'],
      rows: [
        ['1', '8', '8'],
        ['3', '14', '2'],
        ['5', '15.5', '0.5'],
      ],
      observation:
        'The limit is sixteen. Each new term halves the amount still missing. The tail after five terms begins at one quarter and adds up to one half.',
    },
    example: {
      title: 'Count signals reflected along a cable',
      problem:
        'A receiver gets a first pulse of amplitude 15 units. Each reflected copy has one quarter of the previous amplitude and the same sign. In this ideal model, find the total amplitude and the error if you keep only three pulses.',
      steps: [
        [
          'Identify the ratio',
          'The amplitudes are 15, 15/4, 15/16 and so on. The ratio is positive and below one, so the infinite sum converges.',
          tex`S=\frac{15}{1-1/4}=20`,
        ],
        [
          'Keep the first three terms',
          'Add the first three amplitudes. The third term is obtained by applying the ratio twice to the initial pulse.',
          tex`S_3=15+\tfrac{15}4+\tfrac{15}{16}=\tfrac{315}{16}`,
        ],
        [
          'Find the missing tail',
          'The fourth pulse has amplitude 15/64. It begins a geometric sum with the same ratio.',
          tex`R_3=\frac{15/64}{1-1/4}=\tfrac5{16}`,
        ],
      ],
      check:
        'The three-pulse sum plus the tail is 315/16 + 5/16 = 20. The error is about 1.56% of the ideal total. This model assumes the amplitudes add with no cancellation.',
    },
    exercises: [
      [
        'Sum a finite list',
        'Find the sum of the first five terms of 3, 6, 12, 24, … .',
        'The ratio is two. Include exactly five terms.',
        [
          'The fifth term is 48. The sum is 3 + 6 + 12 + 24 + 48.',
          'This gives 93. The infinite series would diverge because its terms grow.',
        ],
        93,
      ],
      [
        'Estimate the missing part',
        'An infinite series starts at 20 and has ratio 1/2. How much remains after the first four terms?',
        'Find the next term and sum the tail from there.',
        [
          'The first four terms are 20, 10, 5 and 2.5. The next is 1.25.',
          'The remaining sum is 1.25/(1 − 1/2) = 2.5. This agrees with subtracting 37.5 from the full sum of 40.',
        ],
        2.5,
      ],
      [
        'Test an alternating series',
        'The terms of 1 − 1 + 1 − 1 + … repeat. Does the ordinary infinite sum exist? Explain using two sequences of partial sums.',
        'Calculate the totals after one, two, three and four terms.',
        [
          'The odd partial sums equal one and the even partial sums equal zero. Each subsequence has a different limit.',
          'The full sequence of totals cannot approach a single number. The ratio −1 has magnitude one, outside the convergence condition.',
        ],
      ],
    ],
    connection: [
      'waiting',
      'Probabilities of repeated failures shrink by the same factor on each attempt. A geometric sum lets you find the chance of success within a given number of attempts.',
    ],
  },
  taylor: {
    goal: 'Construct a quadratic Taylor polynomial from local derivatives and estimate the approximation error at a nearby input.',
    recall: [
      'What are the first and second derivatives of p(h) = 4 + 3h + 2h² at h = 0?',
      'The first derivative is 3 + 4h and the second derivative is 4. At zero the first derivative is three and the second is four.',
    ],
    concept: [
      'Match height, slope and bending',
      'Choose a centre a where the function is easy to evaluate. Write h = x − a so that h measures the step away from that centre. The constant term gives f(a). A linear term with coefficient f′(a) makes the approximation leave the centre with the correct slope.',
      'To match the second derivative, add f″(a)h²/2. The divisor is two because differentiating h² twice yields two. The first omitted term controls the error when the next derivative stays bounded. A quadratic error bound involves the cube of the step, so halving the step reduces that bound eightfold.',
    ],
    comparison: {
      caption: 'Estimate √(1 + h) at h = 0.1',
      columns: ['Degree', 'Approximation', 'Value'],
      rows: [
        ['0', '1', '1'],
        ['1', '1 + h/2', '1.05'],
        ['2', '1 + h/2 − h²/8', '1.04875'],
      ],
      observation:
        'The exact value is about 1.048809. The negative quadratic term accounts for the downward curvature of the square-root graph and corrects most of the linear estimate’s excess.',
    },
    example: {
      title: 'Approximate a cosine near zero',
      problem:
        'Estimate cos(0.2) with a quadratic polynomial about zero. Use radians. Can the third derivative certify an absolute error below 0.002?',
      steps: [
        [
          'Evaluate at the centre',
          'Cosine starts at one. Its derivative is negative sine and its second derivative is negative cosine.',
          tex`f(0)=1,\quad f'(0)=0,\quad f''(0)=-1`,
        ],
        [
          'Build the approximation',
          'The linear term vanishes. The quadratic coefficient is minus one half. Insert the step 0.2.',
          tex`P_2(0.2)=1-\tfrac12(0.2)^2=0.98`,
        ],
        [
          'Bound the error',
          'The third derivative is sine, whose absolute value is at most one. The quadratic Taylor remainder is therefore bounded by the cube of the step divided by six.',
          tex`|R_2|\leq\frac{0.2^3}{6}<0.00134`,
        ],
      ],
      check:
        'A calculator gives about 0.980067, so the actual error is about 0.000067. The bound is below 0.002, so it certifies the requested precision.',
    },
    exercises: [
      [
        'Match derivatives',
        'A smooth function has f(2) = 5, f′(2) = −1 and f″(2) = 4. Use the quadratic Taylor polynomial to estimate f(2.5).',
        'The step from the centre is 0.5.',
        [
          'The polynomial is 5 − h + 2h². Its second derivative is four.',
          'Insert h = 0.5 to get 5 − 0.5 + 0.5 = 5.',
        ],
        5,
      ],
      [
        'Compute an error bound',
        'The magnitude of a function’s third derivative is at most six between a and a + 0.1. What upper bound does the quadratic remainder formula give at a + 0.1?',
        'Use M times the cubed step divided by six.',
        [
          'Here M = 6 and the step is 0.1. The bound is 6 × 0.1³/6.',
          'The result is 0.001. The actual error can be smaller.',
        ],
        0.001,
      ],
      [
        'Check a centre',
        'A student approximates f(3.1) with a polynomial centred at three and substitutes 3.1 for h. Explain the correction and how it affects the quadratic term.',
        'The displacement from the centre is the input minus the centre.',
        [
          'The step is 3.1 − 3 = 0.1. A polynomial written in h is evaluated at that displacement.',
          'The correct quadratic factor is 0.01. Using 3.1 would produce 9.61, multiplying the contribution by 961.',
        ],
      ],
    ],
    connection: [
      'tangent-plane',
      'The linear part of a Taylor polynomial is a tangent line. For a surface, two first partial derivatives specify the corresponding tangent plane.',
    ],
  },
} satisfies ChapterText
