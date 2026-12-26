export default {
  riemann: {
    Left: 'The left edge of each slice is its lower end on an increasing graph. Sketch one rectangle of each type on a single slice.',
    'They match for any width':
      'Try y = x on the interval from 0 to 1 with just one rectangle. Compare the two possible heights.',
  },
  antiderivatives: {
    'It corrects a rounding error':
      'Both x² and x² + 4 differentiate exactly to 2x. The difference survives even if no decimals are used.',
    'It fixes the upper bound':
      'An indefinite integral has no endpoints. Compare the derivatives of two functions that differ only by a vertical shift.',
  },
  'fundamental-theorem': {
    'The result doubles':
      'Write F(b) − F(a), then swap a and b. Which operation changes the first difference into the second one?',
    'The integral always vanishes':
      'Integrate the constant 1 from 0 to 2. Swapping the limits reverses travel along a nonzero interval.',
  },
  substitution: {
    '3 du':
      'Differentiation gives du = 3 dx. Solve this equality for the smaller change dx by undoing the multiplication.',
    'du + 2':
      'The constant shift moves both endpoints the same distance. It cancels when you take the difference between nearby u values.',
  },
  'geometric-series': {
    'Ratio 1':
      'With this ratio each term stays at one. List the first four partial sums. Are they closing in on a finite value?',
    'Ratio −2':
      'Alternating signs alone do not settle a series. Track the magnitudes 1, 2, 4, 8. Do the terms approach zero?',
  },
  taylor: {
    'Only curvature':
      'A first-order polynomial is a line. It can tilt, but it has no curvature. Which features can it copy at the contact point?',
    'Every derivative':
      'Compare x² with its tangent at zero. Their second derivatives differ even though the line fits locally.',
  },
}
