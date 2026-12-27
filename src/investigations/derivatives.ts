import type { Investigation } from './model.ts'

export default {
  introduction:
    'Build a rectangular enclosure against a straight wall using 60 m of fence on the other three sides. Test whether moving the end fence farther from the wall always adds useful space, then choose a design that fits the site.',
  stages: {
    limits: {
      idea: 'Let x be the width perpendicular to the wall. Two sides use 2x metres, leaving 60 − 2x for the end fence. The area is A(x) = x(60 − 2x). To compare nearby designs at x = 12, measure the area gained per metre of width change. A zero change would make that ratio undefined.',
      decision: [
        'Which expression gives the average rate of area change when the width goes from 12 to 12 + h?',
        [
          '[A(12 + h) − A(12)]/h',
          'The numerator measures the area difference. The denominator measures the width difference, which must be nonzero.',
        ],
        [
          'A(12 + h)/h',
          'This counts the entire new area. Subtract the original area to isolate the change.',
        ],
        [
          '[A(12 + h) − A(12)]/12',
          'Twelve is the initial width. The width change is h, which can be much smaller.',
        ],
      ],
      task: [
        'Approach one layout from both sides',
        'For the 60 m fence, find the limiting rate of area change in square metres per metre as h tends to zero at width 12 m.',
        'Expand A(12 + h) = (12 + h)(36 − 2h), then subtract 432.',
        [
          'The new area is 432 + 12h − 2h². Subtracting 432 leaves h(12 − 2h).',
          'For h ≠ 0, dividing by h leaves 12 − 2h. This approaches 12 from either side.',
          'At h = −0.1 the quotient is 12.2. At h = 0.1 it is 11.8. The two approach the same rate of 12 m² per metre.',
        ],
        12,
      ],
    },
    continuity: {
      idea: 'A drawing program uses the exact area rule up to width 12 and a linear approximation above it. A continuous join must give the same height from both sides. A sensible approximation can still have the wrong slope, so check the heights before asking how fast they change.',
      decision: [
        'The second rule is B(x) = b + 12(x − 12). Which condition prevents a jump at x = 12?',
        [
          'b = A(12)',
          'The linear term vanishes at the join. The constant b must equal the old area there.',
        ],
        [
          'b = 12',
          'The rate at the join is 12 square metres per metre. The offset b represents an area.',
        ],
        ['b = A(0)', 'A(0) describes a collapsed enclosure. The joining point is twelve metres away.'],
      ],
      task: [
        'Repair a discontinuity',
        'Find b in square metres so that A(x) = x(60 − 2x) for x ≤ 12 joins continuously to b + 12(x − 12) for x > 12.',
        'Evaluate the first rule at twelve and the limit of the second rule from the right.',
        [
          'The first rule gives 12 × 36 = 432. As x approaches twelve from the right, 12(x − 12) tends to zero.',
          'Choose b = 432. Both one-sided limits and the actual value now agree.',
          'The line predicts 444 at x = 13. The exact layout gives 442 there. Matching the join does not make the two rules identical.',
        ],
        432,
      ],
    },
    'difference-quotient': {
      idea: 'The designer tries widths on either side of the chosen layout. For a quadratic, averaging the forward and backward rates cancels their equal and opposite errors. This makes the slope of a secant centred on twelve equal to the tangent slope at twelve.',
      decision: [
        'Which quotient estimates the rate at twelve using widths eleven and thirteen?',
        [
          '[A(13) − A(11)]/2',
          'The two widths differ by two metres. The centre of the interval is twelve.',
        ],
        [
          '[A(13) − A(11)]/1',
          'Each width is one metre from the centre, but the two widths are two metres apart.',
        ],
        [
          '[A(13) − A(12)]/1',
          'This uses only the forward interval. Its rate estimates the slope at the midpoint of that interval.',
        ],
      ],
      task: [
        'Balance two nearby readings',
        'Use the actual areas A(11) = 418 m² and A(13) = 442 m² to find the centred rate at width 12, in square metres per metre.',
        'Divide the area gain by the full change in width.',
        [
          'The area increases by 442 − 418 = 24 m² across two metres. The centred rate is 24/2 = 12 m² per metre.',
          'The rates on the two halves are 432 − 418 = 14 and 442 − 432 = 10. Their average is also twelve.',
          'For A(12 + h) = 432 + 12h − 2h², the even term cancels when subtracting A(12 − h). A general curve need not have this exact cancellation.',
        ],
        12,
      ],
    },
    'power-rule': {
      idea: 'The expansion A(x) = 60x − 2x² separates two effects. A larger width adds area at a constant rate of 60. The shorter end fence removes an increasing amount of that gain. The derivative describes which effect dominates at each width.',
      decision: [
        'Which derivative follows from the power rule for this area?',
        [
          '60 − 4x',
          'The x² term contributes 2x before multiplication by −2. The linear term contributes 60.',
        ],
        [
          '60 − 2x',
          'This equals the remaining fence length. The rule for x² brings down another factor of two.',
        ],
        [
          '60x − 4x',
          'The derivative of 60x is 60. Leaving x in that term would give zero slope at the origin.',
        ],
      ],
      task: [
        'Test a wider layout',
        'Find the instantaneous area change per metre of width at x = 18 for A(x) = 60x − 2x².',
        'Evaluate the derivative 60 − 4x at eighteen.',
        [
          'At eighteen the rate is 60 − 72 = −12 square metres per metre.',
          'Increasing the width now shrinks the area. At eighteen the area is 432 m² and at nineteen it is 418 m².',
          'The full metre costs 14 m². The instantaneous rate describes a local change, and the slope falls by four over that metre.',
        ],
        -12,
      ],
    },
    'chain-rule': {
      idea: 'Suppose a moving boundary makes the width x(t) = 12 + t/2 metres at time t in minutes. The area depends on time through the width. Its derivative with respect to width has units of square metres per metre. Multiply by metres per minute to obtain a rate per minute.',
      decision: [
        'How should the area rate be calculated at time t?',
        [
          '(60 − 4x(t)) × 1/2',
          'Evaluate the area slope at the current width and multiply by the width’s speed.',
        ],
        ['60 − 4t', 'Time is not the width. The current width is 12 + t/2.'],
        [
          '(60 − 4x(t)) ÷ (1/2)',
          'Dividing by the speed gives the wrong units. The width gains half a metre per minute.',
        ],
      ],
      task: [
        'Track the moving boundary',
        'At t = 2 minutes, how fast is the area changing in square metres per minute if x(t) = 12 + t/2 and A(x) = 60x − 2x²?',
        'Find the current width and use the rate of change of width, which is 1/2.',
        [
          'At two minutes the width is thirteen. The derivative with respect to width is 60 − 52 = 8.',
          'The width changes by half a metre per minute. The area changes at 8 × 1/2 = 4 m² per minute.',
          'Substitution gives A(x(t)) = 432 + 6t − t²/2. Its derivative 6 − t also gives four at two minutes.',
        ],
        4,
      ],
    },
    extrema: {
      idea: 'With 80 m of fencing the area is 80x − 2x² and the feasible range is 0 ≤ x ≤ 40. The endpoints are collapsed layouts with area zero. An interior maximum must have a horizontal tangent. Check the sign of the derivative on each side to see whether the area rises and then falls.',
      decision: [
        'Which condition identifies the interior candidate with 80 m of fencing?',
        ['80 − 4x = 0', 'The derivative of the area vanishes. The resulting width is twenty metres.'],
        ['80 − 2x = 0', 'The end fence would have zero length. This gives a collapsed endpoint.'],
        [
          '80 − 2x = x',
          'This makes all three sides equal. The wall allows a longer side without extra fencing, so a square is not required.',
        ],
      ],
      task: [
        'Build the best larger enclosure',
        'Find the maximum area in square metres with 80 m of fencing for three sides and a straight wall for the fourth.',
        'Find the width where the derivative is zero, then evaluate the original area rule.',
        [
          'The derivative is positive before x = 20 and negative afterwards. At x = 20 the end fence is 80 − 40 = 40 m long.',
          'The largest area is 20 × 40 = 800 m². Both endpoints have area zero.',
          'Completing the square gives 800 − 2(x − 20)². The subtracted quantity is nonnegative for every feasible width.',
        ],
        800,
      ],
    },
  },
  conclusion: [
    'Account for a narrow site',
    'The site extends at most 12 m from the wall. Compare the best areas with 60 m and 80 m of fencing. Does the extra fencing still give the full increase of 350 m² predicted for an unrestricted site? Explain why the best choice need not have zero derivative.',
    'Check the derivative throughout [0, 12]. A rising function attains its largest value at the right endpoint.',
    [
      'For 60 m the derivative 60 − 4x stays at least 12 on the allowed interval. The widest feasible design gives 12 × 36 = 432 m².',
      'For 80 m the derivative 80 − 4x stays at least 32. At width twelve the area is 12 × 56 = 672 m².',
      'The gain is 240 m². The unrestricted maxima occur outside the allowed interval. At the boundary the positive slope points towards wider designs that the site cannot accommodate.',
    ],
  ],
} satisfies Investigation
