import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  limits: {
    goal: 'Separate a function’s value from its limit, justify a cancellation and recognise when two approaches give different answers.',
    recall: [
      'For x = 2.9 and x = 3.1, how far is each input from 3?',
      'The differences are −0.1 and +0.1. Both distances are 0.1 because distance uses the absolute value of the difference.',
    ],
    concept: [
      'Approach a point without using it',
      'A limit describes how the outputs behave when inputs approach a target. You can approach from the left by using smaller inputs, or from the right by using larger ones. For a two-sided limit, both approaches must settle near the same number. The value assigned at the target can be changed without changing these nearby outputs.',
      'A table can suggest a limit. To justify it, show how a small input error controls the output error. For the rule 3x + 1 near x = 2, the output differs from seven by exactly three times the distance of x from two. To guarantee an error below 0.03, keep the input distance below 0.01.',
    ],
    comparison: {
      caption: 'Approach 2 in the rule 3x + 1',
      columns: ['Distance from 2', 'From the left', 'From the right'],
      rows: [
        ['0.1', '6.7', '7.3'],
        ['0.01', '6.97', '7.03'],
        ['0.001', '6.997', '7.003'],
      ],
      observation:
        'Each tenfold reduction of the input distance reduces the output error tenfold. Given any positive tolerance, dividing it by three supplies a suitable input distance.',
    },
    example: {
      title: 'Remove a hole in a square-root expression',
      problem:
        'Find the limit of (√x − 2)/(x − 4) as x approaches four. Direct substitution gives zero divided by zero. How can you find a simpler rule for nearby inputs?',
      steps: [
        [
          'Use a difference of squares',
          'Multiplying the numerator by √x + 2 turns the product into x − 4. Multiply the denominator by the same positive number to preserve the quotient.',
          tex`\frac{(\sqrt x-2)(\sqrt x+2)}{(x-4)(\sqrt x+2)}`,
        ],
        [
          'Cancel away from four',
          'The factor x − 4 is nonzero at all neighbouring inputs other than four. Cancel it there.',
          tex`\frac{\sqrt x-2}{x-4}=\frac{1}{\sqrt x+2}\quad(x\ne4)`,
        ],
        [
          'Evaluate the simpler expression',
          'The new denominator approaches four from both sides and stays away from zero. Its reciprocal approaches one quarter.',
          tex`\lim_{x\to4}\frac{\sqrt x-2}{x-4}=\frac14`,
        ],
      ],
      check:
        'At x = 3.99 the simpler rule gives about 0.25016. At x = 4.01 it gives about 0.24984. Both are close to 0.25. The original quotient remains undefined at four.',
    },
    exercises: [
      [
        'Cancel a common factor',
        'Find the limit of (x² + 2x)/x as x approaches zero.',
        'Factor the numerator before replacing x with zero.',
        [
          'For x ≠ 0, the numerator is x(x + 2), so the quotient equals x + 2.',
          'As x approaches zero, x + 2 approaches two. The missing point in the original expression has no effect on the limit.',
        ],
        2,
      ],
      [
        'Choose a tolerance',
        'For f(x) = 5x − 1 near x = 3, find the largest distance δ such that |x − 3| < δ guarantees |f(x) − 14| < 0.02.',
        'Factor the difference between the output and 14.',
        [
          'The output error is |5x − 15| = 5|x − 3|. To keep it below 0.02, use an input distance below 0.02/5.',
          'The largest such δ is 0.004. Any larger bound admits a distance of 0.004, which gives error exactly 0.02.',
        ],
        0.004,
      ],
      [
        'Compare one-sided limits',
        'Does |x|/x have a two-sided limit at zero? Describe what a table using only positive inputs would miss.',
        'For negative x, the absolute value equals −x.',
        [
          'For every positive x the ratio equals one. For every negative x it equals −1.',
          'The two one-sided limits disagree. A table using only positive inputs would miss the entire left-hand behaviour.',
        ],
      ],
    ],
    connection: [
      'continuity',
      'When a finite two-sided limit exists, you can ask whether the function actually takes that value at the point. That extra condition is continuity.',
    ],
  },
  continuity: {
    goal: 'Check a join for continuity and distinguish a removable hole, a jump and a corner using one-sided values and slopes.',
    recall: [
      'If f(x) = 2x + 1, what do the values at 1.9 and 2.1 suggest about the limit at 2?',
      'The values are 4.8 and 5.2. Both are close to five. The linear rule reaches five at two, and its error is twice the input distance from two.',
    ],
    concept: [
      'Check height before slope',
      'For a function defined by separate rules, evaluate the rule on each side as you approach the join. Then look at the rule that actually includes the joining point. A continuous join needs all three values to agree. A single open dot can hide a missing value even when the two branches meet at the same height.',
      'At a corner, the height test succeeds but the two tangent slopes differ. For the absolute value function, the graph descends with slope −1 to the left of zero and climbs with slope +1 to the right. There is no shared tangent slope, so the derivative fails there.',
    ],
    comparison: {
      caption: 'Three possible joins at x = 0',
      columns: ['Rule', 'Limits from left and right', 'At zero'],
      rows: [
        ['x² with f(0) = 3', '0 and 0', 'Removable mismatch'],
        ['0 for x < 0, 1 otherwise', '0 and 1', 'Jump'],
        ['|x|', '0 and 0', 'Continuous corner'],
      ],
      observation:
        'Changing one value can repair the first row. The second needs a change to a whole branch. The third already has the correct height, but a derivative would require matching slopes too.',
    },
    example: {
      title: 'Join a curved path to a straight path',
      problem:
        'A path follows y = x² + 1 for x < 1 and y = 3x − 1 for x ≥ 1. Is the join continuous? Find a straight branch that also matches the incoming slope.',
      steps: [
        [
          'Check the two heights',
          'The curve approaches two as x tends to one from the left. The line approaches two from the right and gives two at the join.',
          tex`1^2+1=2,\quad3(1)-1=2`,
        ],
        [
          'Compare the slopes',
          'From the left, the difference quotient at the join simplifies to 2 + h. The incoming slope is two, while the straight branch has slope three.',
          tex`\frac{(1+h)^2-1}{h}=2+h`,
        ],
        [
          'Choose a matching line',
          'Use a line with slope two through (1, 2). Its intercept is zero, so replace the outgoing rule by y = 2x.',
          tex`y-2=2(x-1)\quad\Rightarrow\quad y=2x`,
        ],
      ],
      check:
        'Both branches now meet at height two with slope two. The curve still bends to the left of the join, whereas the new straight branch has constant slope.',
    },
    exercises: [
      [
        'Fill a hole',
        'A rule is f(x) = (x² − 16)/(x − 4) for x ≠ 4. What value of f(4) makes the function continuous?',
        'Factor the numerator as a difference of squares.',
        [
          'For x ≠ 4 the quotient reduces to x + 4. Both sides approach eight.',
          'Set f(4) = 8. This fills the hole at the shared limiting height.',
        ],
        8,
      ],
      [
        'Match two branches',
        'Let f(x) = 4 − x for x < 2 and f(x) = 3x + b for x ≥ 2. Find b for continuity at 2.',
        'Set the left limiting height equal to the value of the right branch at two.',
        [
          'The left height tends to 4 − 2 = 2. The right rule gives 6 + b.',
          'Solving 6 + b = 2 gives b = −4. The slopes still differ, so there is a corner.',
        ],
        -4,
      ],
      [
        'Diagnose a jump',
        'A function is −1 for negative x and 1 for positive x. A student assigns zero at x = 0 to make it continuous. Explain whether that works.',
        'Check the two limits separately before considering the chosen value.',
        [
          'The left limit is −1 and the right limit is 1. Neither branch changes when a value is assigned at zero.',
          'No choice of f(0) can equal both limits. This jump cannot be repaired by changing only the value at zero.',
        ],
      ],
    ],
    connection: [
      'extrema',
      'A continuous corner can be a minimum even though its derivative is undefined. Such points belong on your list of candidates when you search for extrema.',
    ],
  },
  'difference-quotient': {
    goal: 'Build a difference quotient from a motion model, take its limit and interpret the derivative with the right units.',
    recall: [
      'A cyclist moves from 18 m to 30 m between seconds 4 and 7. What is the average velocity?',
      'The displacement is 12 m and the elapsed time is three seconds. Dividing gives 4 m/s. This is the average over the whole interval.',
    ],
    concept: [
      'Make the interval smaller',
      'To estimate the slope at time t, compare the positions at t and t + h. Subtract in the same order in the numerator and denominator. The denominator is h because the two times differ by exactly h. The quotient measures average velocity on that interval.',
      'A positive h looks ahead. A negative h uses an earlier point and reverses both changes. If both approaches give the same finite limit, that value is the instantaneous velocity. The derivative is a rate, so a position in metres and time in seconds yield metres per second.',
    ],
    comparison: {
      caption: 'Secant slopes of s(t) = t² near t = 2',
      columns: ['Gap h in seconds', 'Displacement in metres', 'Average velocity'],
      rows: [
        ['0.5', '2.25', '4.5 m/s'],
        ['0.1', '0.41', '4.1 m/s'],
        ['−0.1', '−0.39', '3.9 m/s'],
      ],
      observation:
        'The displacement itself tends to zero. Dividing by the time gap gives a rate approaching four. Setting the gap to zero before simplifying would lose that information.',
    },
    example: {
      title: 'Find the moment a cart turns',
      problem:
        'A cart’s position in metres is s(t) = 12t − 2t² for time t in seconds. Derive its velocity from the difference quotient and find when it changes direction.',
      steps: [
        [
          'Expand the new position',
          'The terms in t alone reproduce the old position. The remaining terms describe the signed displacement over a time gap h.',
          tex`s(t+h)-s(t)=12h-4th-2h^2`,
        ],
        [
          'Divide before taking the limit',
          'For nonzero h, cancel one factor of h. The term −2h tends to zero, leaving a velocity that decreases linearly with time.',
          tex`\frac{s(t+h)-s(t)}{h}=12-4t-2h`,
        ],
        [
          'Locate the change of sign',
          'Set the limiting rate to zero. Before three seconds the velocity is positive, and after three it is negative.',
          tex`v(t)=12-4t,\quad v(3)=0`,
        ],
      ],
      check:
        'At t = 2 the cart is at 16 m. At t = 3 it reaches 18 m. At t = 4 it is back at 16 m. The positions on either side support the direction change.',
    },
    exercises: [
      [
        'Use a finite gap',
        'For f(x) = x² + 1, find the average rate of change between x = 3 and x = 3.5.',
        'Evaluate both outputs and divide their difference by 0.5.',
        [
          'The outputs are 10 and 13.25. The change is 3.25.',
          'Divide by 0.5 to get 6.5. This is the slope of the secant through those two points.',
        ],
        6.5,
      ],
      [
        'Take the limiting slope',
        'For s(t) = 3t² − t in metres, find the instantaneous velocity at t = 2 in metres per second using a difference quotient.',
        'Expand s(2 + h) and subtract s(2).',
        [
          'The old position is 10. The new one is 10 + 11h + 3h².',
          'For h ≠ 0 the quotient is 11 + 3h. Its limit is 11 m/s.',
        ],
        11,
      ],
      [
        'Check an interval ending at a corner',
        'For f(x) = |x|, the average rate between −1 and 1 is zero. Does that mean the derivative at zero is zero?',
        'Compare slopes from zero to h for positive and negative h.',
        [
          'The endpoints have equal heights, so the long secant has slope zero. For a gap h from zero the slope is |h|/h.',
          'The quotient equals one for positive h and −1 for negative h. The two sides disagree, so the derivative at zero does not exist.',
        ],
      ],
    ],
    connection: [
      'differences',
      'If you only have sampled measurements, the difference quotient is a way to estimate a derivative. The spacing of the samples affects the error.',
    ],
  },
  'power-rule': {
    goal: 'Differentiate a polynomial term by term, derive the power rule for a cube and use the derivative to estimate a small change.',
    recall: [
      'Expand (x + h)². Which part survives after subtracting x² and dividing by h?',
      'The expansion is x² + 2xh + h². Subtracting x² leaves 2xh + h². With h nonzero, dividing by h gives 2x + h.',
    ],
    concept: [
      'Count the terms that survive',
      'For a cube, multiplying three copies of x + h produces one term x³, three terms x²h, three terms xh² and one term h³. The original x³ cancels. Dividing by h leaves 3x² + 3xh + h². Only 3x² survives as h tends to zero.',
      'For a positive whole power n, there are n ways to choose exactly one h from n factors. Each choice leaves n − 1 factors of x. This gives the derivative nx raised to the power n − 1. A fixed coefficient scales the derivative. A constant has derivative zero because it contributes no change.',
    ],
    comparison: {
      caption: 'What each term contributes to the derivative',
      columns: ['Original term', 'Operation', 'Derivative'],
      rows: [
        ['5x⁴', 'Multiply by four, lower the power', '20x³'],
        ['−3x', 'Keep the coefficient', '−3'],
        ['+8', 'No input dependence', '0'],
      ],
      observation:
        'Adding the three contributions gives 20x³ − 3. The constant eight shifts the graph vertically while leaving every slope unchanged.',
    },
    example: {
      title: 'Estimate the extra material for a circular plate',
      problem:
        'A disk has radius 10 cm. Its edge is extended to radius 10.02 cm. Use the derivative of the area to estimate the increase and compare with the exact area of the added ring.',
      steps: [
        [
          'Differentiate the area rule',
          'Area is π times the square of the radius. Its derivative gives the change in square centimetres per centimetre of radius.',
          tex`A(r)=\pi r^2,\quad A'(r)=2\pi r`,
        ],
        [
          'Estimate the change',
          'Use the derivative at the original radius and multiply by the small increase in radius.',
          tex`\Delta A\approx 20\pi(0.02)=0.4\pi`,
        ],
        [
          'Evaluate the exact difference',
          'Expand the difference of the two squared radii. The linear estimate leaves out the square of the small increase.',
          tex`\Delta A=\pi(10.02^2-10^2)=0.4004\pi`,
        ],
      ],
      check:
        'The estimate is about 1.257 cm² and the exact increase about 1.258 cm². The error is 0.0004π cm². Halving the radius change would reduce this error by a factor of four.',
    },
    exercises: [
      [
        'Differentiate term by term',
        'Find the derivative of 4x³ − 5x² + 2x − 7 at x = 2.',
        'Differentiate each term first. Substitute the input after simplifying.',
        [
          'The derivative is 12x² − 10x + 2. The constant drops out.',
          'At x = 2 the value is 48 − 20 + 2 = 30.',
        ],
        30,
      ],
      [
        'Estimate a change',
        'A square has side length 8 cm. Estimate the increase in area in square centimetres if the side grows by 0.05 cm. Use the derivative at the original size.',
        'The derivative of s² with respect to s is 2s.',
        [
          'At s = 8 the rate is 16 square centimetres per centimetre of side length.',
          'Multiplying by 0.05 gives 0.8 cm². The exact increase is 0.8025 cm², which includes the small corner square.',
        ],
        0.8,
      ],
      [
        'Explain a sum rule',
        'Why does adding the constant eight to a function have no effect on its derivative? Use a difference quotient.',
        'Write the new function as g(x) = f(x) + 8.',
        [
          'The change in g over a gap h is f(x + h) + 8 − f(x) − 8. The two constants cancel.',
          'Every nonzero-gap quotient equals the quotient for f. Their limits agree wherever the derivative exists.',
        ],
      ],
    ],
    connection: [
      'taylor',
      'A first derivative produces a linear estimate. Taylor approximations add terms from higher derivatives to account for bending and reduce the error.',
    ],
  },
  'chain-rule': {
    goal: 'Choose between product and chain rules, apply both in one derivative and explain the units of a related rate.',
    recall: [
      'If an outer rule squares its input and an inner rule doubles x, what is the combined expression?',
      'The inner rule produces 2x. Squaring it gives (2x)² = 4x². The factor of two is squared along with x.',
    ],
    concept: [
      'Identify the last operation',
      'For a product such as x(1 + x²), both factors change. Its derivative has a contribution from changing the first factor with the second held fixed and another from changing the second with the first held fixed. Their sum gives the total rate.',
      'For a nested expression such as (1 + x²)³, the last operation is cubing. Name the inner value u = 1 + x². The outer derivative is 3u² per unit of u. The inner derivative is 2x units of u per unit of x. Multiplying gives 6x(1 + x²)² per unit of x.',
    ],
    comparison: {
      caption: 'Recognise the structure before differentiating',
      columns: ['Expression', 'Last operation', 'Derivative'],
      rows: [
        ['3x²', 'Scale by three', '6x'],
        ['x(x + 2)', 'Multiply two factors', '(x + 2) + x'],
        ['(x + 2)³', 'Cube an inner value', '3(x + 2)²'],
      ],
      observation:
        'The derivative of the inner x + 2 is one in the last row. Replacing it with 2x + 2 would introduce a factor of two.',
    },
    example: {
      title: 'Differentiate a growing signal',
      problem:
        'An output is y = t²(3t + 1)². Find its rate of change at t = 1. Identify where each factor in your derivative comes from.',
      steps: [
        [
          'Separate the factors',
          'The first factor is t². Its derivative is 2t. The second factor is a square of an inner function.',
          tex`u=t^2,\quad v=(3t+1)^2`,
        ],
        [
          'Apply the chain rule inside the product',
          'Differentiating the square gives twice its input. The input has derivative three, so the second factor changes at six times the inner value.',
          tex`v'=2(3t+1)\cdot3=6(3t+1)`,
        ],
        [
          'Add the two changes',
          'One term comes from the first factor changing and the other from the second. At t = 1 the contributions are 32 and 24.',
          tex`y'=2t(3t+1)^2+6t^2(3t+1)`,
        ],
      ],
      check:
        'Expanding gives 9t⁴ + 6t³ + t². Its derivative at one is 36 + 18 + 2 = 56. This agrees with the sum of the two contributions.',
    },
    exercises: [
      [
        'Include the inner rate',
        'Find the derivative of (4x − 1)³ at x = 1.',
        'Differentiate the cube and multiply by the slope of its input.',
        [
          'The outer derivative is 3(4x − 1)². The inner derivative is four.',
          'At one the product is 3 × 3² × 4 = 108.',
        ],
        108,
      ],
      [
        'Track a changing area',
        'A rectangle has length t + 3 and width 2t in centimetres, where t is measured in seconds. How fast does its area grow at t = 4 in square centimetres per second?',
        'Differentiate the two lengths and use both terms of the product rule.',
        [
          'The area is (t + 3)(2t). Its derivative is 1 × 2t + (t + 3) × 2.',
          'At four seconds the contributions are eight and fourteen. The rate is 22 cm²/s.',
        ],
        22,
      ],
      [
        'Audit a derivative',
        'A student differentiates (x² + 3)² and gets 2(x² + 3). Use x = 0 to explain what is missing.',
        'The original graph is symmetric about x = 0. What slope should it have there?',
        [
          'The proposed answer gives six at zero. The graph is a smooth even function, so its slope at zero is zero.',
          'The inner derivative 2x is missing. The full derivative is 4x(x² + 3), which vanishes at zero.',
        ],
      ],
    ],
    connection: [
      'partials',
      'The product rule keeps one factor fixed at a time. Partial derivatives extend this idea to a function with several independent inputs.',
    ],
  },
  extrema: {
    goal: 'Find all candidates for a maximum or minimum on a closed interval and distinguish a local turning point from the best overall value.',
    recall: [
      'Which is larger, f(0) or f(3), for f(x) = 4x − x²?',
      'The values are zero and three. Comparing the endpoints tells you which endpoint is better, but an interior value such as f(2) = 4 can be larger.',
    ],
    concept: [
      'Look for candidates before choosing',
      'At an interior peak of a differentiable graph, the slope must be zero. Otherwise a small move in one direction increases the output. A flat tangent can occur at other points too. Check the slope just before and after each candidate. A change from positive to negative signals a local maximum.',
      'A closed interval adds two endpoints where a best value can occur. Include corners where the derivative fails as well. Evaluate the original function at every candidate. Comparing derivatives alone would compare rates instead of heights.',
    ],
    comparison: {
      caption: 'Stationary points at x = 0',
      columns: ['Function', 'Sign of slope across zero', 'Conclusion'],
      rows: [
        ['x²', 'Negative to positive', 'Local minimum'],
        ['−x²', 'Positive to negative', 'Local maximum'],
        ['x³', 'Positive on both sides', 'Keeps increasing'],
      ],
      observation:
        'All three have derivative zero at the origin. The change in sign distinguishes turning points from a point where the graph briefly flattens.',
    },
    example: {
      title: 'Find the highest and lowest readings',
      problem:
        'A signal is modelled by f(x) = x³ − 3x on the interval [−2, 3]. Find the global maximum and minimum, including every input at which each occurs.',
      steps: [
        [
          'Locate interior candidates',
          'The derivative is a difference of squares. Its two zeros lie inside the given interval.',
          tex`f'(x)=3x^2-3=3(x-1)(x+1)`,
        ],
        [
          'Test the endpoints too',
          'Evaluate the original cubic at the two ends and at both stationary points.',
          tex`f(-2)=-2,\quad f(-1)=2`,
        ],
        [
          'Compare all four outputs',
          'The remaining values are −2 and 18. The largest value is 18 at three. The smallest value is −2 at both −2 and one.',
          tex`f(1)=-2,\quad f(3)=18`,
        ],
      ],
      check:
        'The derivative is positive to the left of −1, negative between −1 and 1, and positive to the right of 1. The local peak at −1 is lower than the right endpoint.',
    },
    exercises: [
      [
        'Locate a stationary point',
        'At which x does the function 6x − 2x² have its maximum on the real line?',
        'Set the first derivative equal to zero and check the sign of the second.',
        [
          'The derivative is 6 − 4x. It vanishes at x = 1.5.',
          'The second derivative is −4 and the parabola opens downwards. Its maximum occurs at 1.5.',
        ],
        1.5,
      ],
      [
        'Respect the interval',
        'Find the largest value of f(x) = 8x − x² on [0, 3].',
        'The unrestricted peak lies outside the interval. Check the endpoints.',
        [
          'The derivative 8 − 2x is positive throughout [0, 3], so the function increases there.',
          'The endpoint values are zero and 24 − 9 = 15. The largest allowed value is 15.',
        ],
        15,
      ],
      [
        'Check a flat tangent',
        'A student claims that x⁴ has no minimum at zero because the second derivative there is zero. How can you decide directly?',
        'Look at the sign of a fourth power.',
        [
          'The value at zero is zero, and all other real inputs give a positive fourth power. So zero is a strict global minimum.',
          'The second derivative 12x² vanishes at zero. The second derivative test is inconclusive there, so the direct comparison supplies the answer.',
        ],
      ],
    ],
    connection: [
      'hessian',
      'For functions of two variables, a surface can bend upward along one direction and downward along another. The Hessian test examines those directions together.',
    ],
  },
} satisfies ChapterText
