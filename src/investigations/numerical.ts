import type { Investigation } from './model.ts'

export default {
  introduction:
    'A root finder must solve f(x) = x² − 3 on [1, 2]. Use the same simple curve to compare residuals, root errors, tangent steps and area estimates. Decide what the stopping rule actually guarantees.',
  stages: {
    errors: {
      idea: 'An estimate x̂ can be close to a root r in two different senses. The absolute error |x̂ − r| measures a horizontal distance. The residual |f(x̂)| measures a vertical distance from the axis. For a positive candidate, factoring x̂² − 3 gives the relation |x̂ − √3| = |f(x̂)|/(x̂ + √3).',
      decision: [
        'For a candidate of 1.75 and reference √3, which expression measures the absolute error in the root?',
        [
          '|1.75 − √3|',
          'The estimate and reference are both horizontal coordinates. Subtract them and take the magnitude.',
        ],
        [
          '|1.75² − 3|',
          'This is the absolute residual. It measures how far the function value is from zero.',
        ],
        [
          '|1.75 − √3|/√3',
          'This compares the absolute error with the reference size. It gives relative error.',
        ],
      ],
      task: [
        'Measure a relative error',
        'For x̂ = 1.75 and r = √3, find the relative error as a percentage. Enter the percentage as a number.',
        'Divide the absolute error by √3 before multiplying by 100.',
        [
          'The absolute error is 1.75 − √3 ≈ 0.017949. The residual is 1.75² − 3 = 0.0625.',
          'The relative error is (1.75 − √3)/√3 ≈ 0.010363. As a percentage this is about 1.036%.',
          'The residual divided by 1.75 + √3 gives the same absolute error. The scale of the function affects the residual.',
        ],
        100 * (1.75 / Math.sqrt(3) - 1),
      ],
    },
    bisection: {
      idea: 'The signs at one and two are opposite and f is continuous. Keep the half containing a sign change. For this curve the root is unique on the bracket because x² increases for positive x. Each update halves the width, so the final midpoint has a known distance bound even without an exact root.',
      decision: [
        'The first midpoint is 1.5 and f(1.5) = −0.75. Which interval should be kept?',
        [
          '[1.5, 2]',
          'The new left endpoint has the same sign as the old left endpoint. The right endpoint is still positive.',
        ],
        [
          '[1, 1.5]',
          'Both ends are negative. The increasing function stays negative on this entire half.',
        ],
        ['[1, 2]', 'The old bracket still contains the root, but retaining it would make no progress.'],
      ],
      task: [
        'Report the bracket midpoint',
        'Starting from [1, 2], make three bisection updates for x² − 3. What is the midpoint of the resulting interval?',
        'The first two midpoints are 1.5 and 1.75. Use the signs of the function values to update the correct endpoint.',
        [
          'After two updates the bracket is [1.5, 1.75]. Its midpoint is 1.625 and f(1.625) = −0.359375.',
          'The third update gives [1.625, 1.75]. The new midpoint is (1.625 + 1.75)/2 = 1.6875.',
          'The midpoint is within 0.0625 of the root because the bracket has width 0.125. The third tested midpoint and the last bracket midpoint are different.',
        ],
        1.6875,
      ],
    },
    newton: {
      idea: 'At a positive guess x the tangent slope is 2x. Solving for the zero of the tangent gives the next estimate (x + 3/x)/2. Subtracting √3 from this expression gives (x − √3)²/(2x). This identity explains why a positive guess moves to the upper side of the root.',
      decision: [
        'Which correction should be subtracted from x = 1.75 in the Newton update?',
        [
          '0.0625/3.5',
          'The residual here is positive and the tangent slope is 3.5. Their ratio measures the horizontal correction.',
        ],
        ['0.0625', 'Subtracting the residual directly assumes a tangent slope of one.'],
        [
          '3.5/0.0625',
          'This inverts the correction. A small vertical error should lead to a small step on this steep tangent.',
        ],
      ],
      task: [
        'Take the second tangent step',
        'Starting at two, the first Newton estimate is 1.75. Find the next estimate for x² − 3. Enter a fraction or a decimal.',
        'Write 1.75 as 7/4 and subtract (1/16)/(7/2).',
        [
          'At 7/4 the function value is 1/16 and the derivative is 7/2. Their ratio is 1/56.',
          'Subtracting gives 7/4 − 1/56 = 97/56 ≈ 1.732143.',
          'The residual is 97²/56² − 3 = 1/3,136. It is much smaller than 1/16, but still above 0.0001.',
        ],
        97 / 56,
      ],
    },
    interpolation: {
      idea: 'The samples at 1.5 and two have opposite signs. Connect the two points with a straight line and find where it crosses the axis. The vertical fraction of the way to zero equals the horizontal fraction of the way along the line. Convexity tells you on which side of the root the estimate lies.',
      decision: [
        'The endpoint values are −0.75 and 1. What fraction of the vertical rise takes the line to zero?',
        ['0.75/1.75', 'The required rise is 0.75 and the full rise is 1 − (−0.75) = 1.75.'],
        [
          '1/1.75',
          'This is the remaining rise after the crossing. It measures the fraction from the right endpoint.',
        ],
        [
          '0.75/0.5',
          'This divides a vertical rise by a horizontal run. The interpolation fraction compares rises with rises.',
        ],
      ],
      task: [
        'Locate the chord crossing',
        'Interpolate linearly between (1.5, −0.75) and (2, 1). At what x does the interpolating line cross zero?',
        'Move 3/7 of the way across the horizontal interval of length 1/2.',
        [
          'The interpolation fraction is 0.75/1.75 = 3/7.',
          'The crossing occurs at 1.5 + (3/7)(1/2) = 12/7 ≈ 1.714286.',
          'The true residual with its sign is (12/7)² − 3 = −3/49. The chord lies above the convex curve, so its zero is to the left of √3.',
        ],
        12 / 7,
      ],
    },
    differences: {
      idea: 'A solver may have access only to function values. Estimate the derivative at x = 1.75 with a centred difference on either side. The numerator measures the full change across a gap of 2h. For a quadratic the terms in h² cancel, producing the exact derivative in exact arithmetic.',
      decision: [
        'Which expression estimates the slope at 1.75 with samples at 1.5 and two?',
        ['[f(2) − f(1.5)]/0.5', 'The samples span half a unit. Their midpoint is 1.75.'],
        [
          '[f(2) − f(1.5)]/0.25',
          'This uses the distance from the centre to one endpoint. The full sample gap is twice as large.',
        ],
        [
          '[f(2) + f(1.5)]/0.5',
          'A slope measures a change, so the numerator needs a difference of values.',
        ],
      ],
      task: [
        'Estimate the tangent from samples',
        'For f(x) = x² − 3, find the centred difference at 1.75 with step h = 0.25.',
        'The two values are 1 and −0.75. Divide their difference by 2h.',
        [
          'The numerator is 1 − (−0.75) = 1.75. The denominator is 0.5.',
          'The result is 3.5, matching the analytic derivative 2 × 1.75.',
          'In general the numerator is (x + h)² − (x − h)² = 4xh. Division by 2h gives 2x whenever h ≠ 0.',
        ],
        3.5,
      ],
    },
    trapezoids: {
      idea: 'A root describes one point on a curve. The signed integral measures the net area over an interval. To estimate that area, join the sampled values by straight segments. A negative height makes a negative contribution. This curve is convex, so each chord gives an upper estimate of the signed area.',
      decision: [
        'How should the three values f(1), f(1.5) and f(2) be weighted for two panels of width 0.5?',
        [
          '0.25, 0.5 and 0.25',
          'The two end values each occur once with half the panel width. The middle value occurs in both panels.',
        ],
        [
          '0.5, 0.5 and 0.5',
          'The total weight should be the interval length, one. This gives a total of 1.5.',
        ],
        [
          '0.25, 0.25 and 0.25',
          'The middle sample belongs to two trapezoids. It needs twice the weight of an endpoint.',
        ],
      ],
      task: [
        'Estimate a signed integral',
        'Use two trapezoids to estimate the integral of x² − 3 from one to two. The heights at 1, 1.5 and 2 are −2, −0.75 and 1.',
        'Use the weighted sum and keep the signs of the heights.',
        [
          'The estimate is 0.25(−2) + 0.5(−0.75) + 0.25(1) = −0.625.',
          'The exact integral is the change in x³/3 − 3x, giving −2/3.',
          'The estimate exceeds the exact result by 1/24. This is consistent with the curve lying below the straight chords.',
        ],
        -0.625,
      ],
    },
  },
  conclusion: [
    'Compare stopping rules',
    'Stop each method when |x² − 3| < 0.0001. Starting at two for Newton and [1, 2] for bisection, count the updates or midpoint tests. Give a bound on the root error from the residual alone and explain why the same test on a rescaled function would need a new tolerance.',
    'For bisection test the midpoint before halving. For any x in [1, 2], the factor x + √3 is greater than two.',
    [
      'Newton produces 1.75, 97/56 and approximately 1.732050810. The corresponding residuals are 0.0625, about 0.000319 and about 0.0000000085. It stops after three updates.',
      'Bisection tests 1.5, 1.75, 1.625 and so on. The first twelve tests miss the tolerance. The thirteenth midpoint is 1.7320556640625 with residual about 0.0000168.',
      'The root error equals the residual divided by x + √3, so it is below 0.00005 on this interval. Multiplying the entire function by ten leaves the root unchanged and multiplies the residual by ten. Scale the tolerance accordingly.',
    ],
  ],
} satisfies Investigation
