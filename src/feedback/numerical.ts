export default {
  errors: {
    'Estimate equals zero with nonzero reference':
      'Try an estimate of 0 with a true value of 5. The numerator is 5 and the denominator has magnitude 5, so division is possible.',
    'Reference is negative':
      'A negative reference has a positive magnitude. For a reference of −3 the denominator is 3. Which reference would make it vanish?',
  },
  bisection: {
    'It makes the function linear':
      'The curve y = x³ is continuous and bends. Think about what would go wrong if the graph could skip a height while changing sign.',
    'It ensures exactly one root':
      'A continuous cubic can cross the axis three times. The sign test needs at least one crossing somewhere between the endpoints.',
  },
  newton: {
    'A negative function value':
      'A negative numerator simply affects which direction you move. Write the Newton correction as a fraction and inspect its denominator.',
    'A negative derivative':
      'A line sloping down can still meet the horizontal axis. Sketch a horizontal tangent above the axis and try to find its intercept.',
  },
  interpolation: {
    'The output is a decimal':
      'Halfway between two observations you may get a fractional answer. Locate the input relative to the two measured inputs.',
    'The two sample values differ':
      'Different output heights give the joining line a slope. You can follow that same line both between and beyond its two measured points.',
  },
  differences: {
    'The derivative is squared':
      'Check the units. A change in height divided by a horizontal distance gives a slope. Subtract the two sample positions x + h and x − h.',
    'The midpoint is zero':
      'Try a midpoint of 7 with h = 1. The samples are at 6 and 8. Their spacing still has the same form.',
  },
  trapezoids: {
    'Any continuous curve':
      'A continuous graph may bow away from the segment joining its endpoints. Sketch a hump whose two endpoint heights are zero.',
    'Every quadratic':
      'For y = x² on [0, 1], the chord gives area 1/2. Compare it with the area 1/3 under the parabola.',
  },
}
