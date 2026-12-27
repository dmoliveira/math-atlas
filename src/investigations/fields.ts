import type { Investigation } from './model.ts'

export default {
  introduction:
    'A technician maps a square plate extending from −1 to 1 metre along each axis. The model T(x, y) = 20 + x² − y² gives its temperature in °C. Trace a warm contour, choose a direction for the probe and check whether heat entering the plate balances heat leaving it.',
  stages: {
    'level-curves': {
      idea: 'A contour for 20.75 °C consists of the points where x² − y² = 0.75. On the plate, x² can reach one. The contour therefore reaches the left and right edges but cannot reach the top or bottom, where x² − y² is at most zero.',
      decision: [
        'How should you draw the 20.75 °C contour inside the square?',
        [
          'Plot both branches of x = ±√(0.75 + y²)',
          'The two signs give a branch on each side of the vertical axis. Stop where either branch reaches an edge.',
        ],
        [
          'Plot a circle of radius √0.75',
          'A circle would fix the sum of the squares. Here the difference stays fixed, so raising |y| requires a larger |x|.',
        ],
        [
          'Use only x = √(0.75 + y²)',
          'That describes the right branch. Changing the sign of x leaves the temperature unchanged.',
        ],
      ],
      task: [
        'Find the edge crossing',
        'On the plate T = 20 + x² − y², a probe follows the right edge x = 1 from the centre of that edge towards the top. At what y in metres does it first reach 20.75 °C?',
        'Fix x at one. Solve for y² before choosing a sign.',
        [
          'The temperature on that edge is 21 − y². Equating this to 20.75 gives y² = 0.25.',
          'Moving upwards selects y = 0.5 m. The other point, y = −0.5, is below the start.',
          'Substituting (1, 0.5) gives 20 + 1 − 0.25 = 20.75 °C. Reflecting this point across either axis gives three more crossings.',
        ],
        0.5,
      ],
    },
    partials: {
      idea: 'On a vertical track, x stays fixed as y changes. For T = 20 + x² − y² the variation along this track comes entirely from −y². A local slope has units of degrees per metre. A negative value means that moving in the positive y direction cools the probe.',
      decision: [
        'How can you estimate the y partial using nearby readings at an interior point?',
        [
          'Move equal distances above and below the point at fixed x',
          'Divide the difference between these temperatures by the total distance between the readings. For a quadratic this centred estimate is exact.',
        ],
        [
          'Change both coordinates by the same distance',
          'A diagonal track includes the effect of changing x. That effect can cancel the change from y.',
        ],
        [
          'Divide the current temperature by y',
          'The 20 °C offset would affect the quotient. Adding a constant to all readings leaves the slope unchanged.',
        ],
      ],
      task: [
        'Measure the vertical slope',
        'For T = 20 + x² − y², find the partial derivative with respect to y at (0.25, 0.75) in °C per metre.',
        'Hold x at 0.25 and differentiate −y².',
        [
          'The fixed part is 20 + 0.25². The derivative of the remaining term is −2y.',
          'At y = 0.75 the derivative is −1.5 °C per metre.',
          'A check uses y = 0.80 and 0.70. The change is −0.80² + 0.70² = −0.15 °C over 0.10 m, giving the same slope.',
        ],
        -1.5,
      ],
    },
    gradient: {
      idea: 'At (0.5, 0.5), the gradient of T is (1, −1). It combines the slope along each axis. To predict the change per metre along any straight track, take its dot product with a unit direction. The sign tells you whether the track initially warms or cools.',
      decision: [
        'A probe moves in the direction (3, 4). Which calculation gives a rate per metre?',
        [
          'Take the dot product with (3/5, 4/5)',
          'The direction has length five. Dividing both coordinates by five gives a one-metre displacement along the same track.',
        ],
        [
          'Take the dot product with (3, 4)',
          'That gives the derivative per step of a parameter that advances the probe five metres per unit. Divide by the length for a rate per metre.',
        ],
        [
          'Use the length of the gradient',
          'The length gives the maximum warming rate. The probe must point along the gradient to reach it.',
        ],
      ],
      task: [
        'Predict a reading along a track',
        'At (0.5, 0.5) the temperature gradient is (1, −1) in °C per metre. Find the initial rate in °C per metre for travel in the direction (3, 4).',
        'The length of (3, 4) is √(3² + 4²).',
        [
          'The length is five. A unit step has horizontal component 0.6 and vertical component 0.8.',
          'The temperature changes at 1 × 0.6 − 1 × 0.8 = −0.2 °C per metre.',
          'The positive y motion is larger than the positive x motion. At this point their slopes have opposite signs and equal sizes, so cooling wins.',
        ],
        -0.2,
      ],
    },
    'tangent-plane': {
      idea: 'At (0.5, 0.5), the temperature is 20 °C and the tangent plane predicts 20 + h − k after a displacement (h, k). Expanding the original formula gives 20 + h − k + h² − k². The last two terms tell you both the size and the sign of the error.',
      decision: [
        'Along which displacement is the tangent-plane prediction exact for this plate?',
        [
          'Any displacement with |h| = |k|',
          'The two omitted squares cancel. Along either diagonal direction, the restriction of this surface to a straight line is linear.',
        ],
        [
          'Any horizontal displacement',
          'With k = 0 the error is h². It vanishes only if the probe stays at its starting point.',
        ],
        [
          'Any displacement with h = 0',
          'With h = 0 the error is −k². The tangent plane overestimates temperature along a nonzero vertical displacement.',
        ],
      ],
      task: [
        'Check the linear estimate',
        'For T = 20 + x² − y², use the tangent plane at (0.5, 0.5) to estimate T(0.7, 0.6). What is the exact temperature minus the estimate, in °C?',
        'The displacement is (0.2, 0.1). Compare the linear change with the change from the original formula.',
        [
          'The tangent plane gives 20 + 0.2 − 0.1 = 20.1 °C.',
          'The actual temperature is 20 + 0.7² − 0.6² = 20.13 °C. The signed difference is +0.03 °C.',
          'The same difference comes from the omitted terms, 0.2² − 0.1² = 0.03. Halving both displacements would cut the error to one quarter.',
        ],
        0.03,
      ],
    },
    'double-integrals': {
      idea: 'The whole square averages 20 °C because exchanging x and y reverses each deviation from 20. A horizontal strip breaks that symmetry. Over a symmetric interval from −a to a, the mean of the square of the coordinate is a²/3. For a rectangle, the other side length cancels in the average.',
      decision: [
        'How should you find the mean temperature of a horizontal strip narrower than the plate?',
        [
          'Average the x² and y² terms over their own intervals',
          'The integral of a sum is the sum of the integrals. Divide the total by the area of the strip, using its actual width and height.',
        ],
        [
          'Use the temperature at the centre of the strip',
          'The centre has x = y = 0. The other points include positive and negative deviations, and the longer dimension gets more weight in the squares.',
        ],
        [
          'Cancel the squared terms by reflecting across the x axis',
          'Reflection changes y to −y and leaves y² unchanged. Swapping the coordinates would reverse the deviation, but it takes some points outside the strip.',
        ],
      ],
      task: [
        'Average the central strip',
        'Find the mean of T = 20 + x² − y² in °C over −1 ≤ x ≤ 1 and −0.5 ≤ y ≤ 0.5.',
        'Integrate x² and y² separately. Their rectangle averages are the corresponding one-dimensional averages.',
        [
          'For a uniform interval [−a, a], the integral of t² is 2a³/3. Dividing by length 2a gives a²/3.',
          'The mean of x² is 1/3 and the mean of y² is 1/12. The strip average is 20 + 1/3 − 1/12 = 20.25 °C.',
          'As a check, the area is two square metres. The integral is 40 + 2/3 − 1/6 = 40.5 degree-square-metres. Divide by two to recover the mean.',
        ],
        20.25,
      ],
    },
    divergence: {
      idea: 'Take the heat flux to be the negative temperature gradient with unit conductivity, so F = (−2x, 2y) in watts per square metre. The flux points towards cooler places. To find the net heat rate across an edge of the one-metre-thick plate, project F onto the outward normal and integrate over the side face.',
      decision: [
        'The divergence is zero everywhere. What does this tell you about the sides?',
        [
          'Total outward and inward heat rates balance',
          'Here the two x edges take in heat while the two y edges lose it. Zero divergence describes the net balance.',
        ],
        [
          'Every edge carries zero heat',
          'At x = 1 the horizontal component is −2 along the entire side. A nonzero inflow can balance an outflow elsewhere.',
        ],
        [
          'Heat travels parallel to every edge',
          'Parallel flow would give no normal component anywhere. Here the normal component is constant and nonzero along each edge.',
        ],
      ],
      task: [
        'Compute the right-edge heat rate',
        'A one-metre-thick plate has flux F = (−2x, 2y) in W/m². Find the signed outward heat rate in watts through x = 1, −1 ≤ y ≤ 1. Count inward flow as negative.',
        'The outward normal is (1, 0). The side face is two metres long and one metre thick.',
        [
          'Along the right edge, F · (1, 0) = −2 W/m². The vertical component runs along the edge.',
          'Multiply by the side area of 2 m². The outward rate is −4 W, so four watts enter the plate here.',
          'The left edge also contributes −4 W. Each horizontal edge contributes +4 W, giving zero net rate as predicted by the divergence.',
        ],
        -4,
      ],
    },
  },
  conclusion: [
    'A steeper temperature drop',
    'A new sensor model gives T = 20 + x² − 2y² on the same square. The plate is one metre thick and the flux is F = −∇T with unit conductivity. Does the centre reading still give the average? Is the net outward heat rate still zero? Justify both answers.',
    'Recalculate the two squared terms in the mean. Then compare the normal fluxes on the two pairs of opposite edges.',
    [
      'The centre still reads 20 °C. Each coordinate has mean square 1/3, so the mean is 20 + 1/3 − 2/3 = 59/3 °C. The centre overstates the mean by 1/3 °C.',
      'The flux is (−2x, 4y). Each vertical face contributes −4 W and each horizontal face contributes +8 W. The total outward rate is 8 W.',
      'The divergence is −2 + 4 = 2. Multiplying by the four-square-metre area and one-metre thickness confirms the 8 W net loss. In a steady state a source would have to supply this much heat.',
    ],
  ],
} satisfies Investigation
