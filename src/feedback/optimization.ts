export default {
  objectives: {
    '(4,3)':
      'Both coordinates are nonnegative. Add them and compare the sum with the available budget of five.',
    '(6,−1)':
      'The sum sits on the boundary, but the second coordinate is negative. A feasible point must pass each constraint separately.',
  },
  convexity: {
    'A minimum always exists':
      'Consider x² on the open interval (0, 1). Its values approach zero, yet the endpoint is unavailable. Separate existence from uniqueness.',
    'Every point is a minimum':
      'Take two distinct points of equal minimal height. Strict convexity requires their midpoint to lie strictly below the average height. Can both be minimal?',
  },
  hessian: {
    Saddle:
      'A saddle with nonzero Hessian determinant has opposite curvature signs and hence a negative determinant. Here the two principal curvatures have the same sign.',
    'Local minimum':
      'Examine the slice in the x direction. A negative second derivative bends it downward, so nearby points on that slice give smaller values.',
  },
  descent: {
    '1': 'The gradient is 2x. With step one, the new point is x − 2x = −x. Track its distance from zero across two iterations.',
    '1.5':
      'Substitute the step into 1 − 2η. Multiplication by −2 flips the sign and enlarges the distance. Seek a factor with magnitude below one.',
  },
  multipliers: {
    'It makes all functions convex':
      'An equality can even restrict the search to a curved set such as a circle. Which equation checks whether a proposed point lies on that set?',
    'It removes every stationary point':
      'At the top of a circle the height gradient can be parallel to the circle’s normal. The constraint still has to identify the circle’s radius.',
  },
  regularisation: {
    'Repeatedly on the final test set':
      'Repeated comparisons use the test scores to make a modelling decision. Which split can guide this choice while leaving a fresh final evaluation?',
    'By training loss alone':
      'A weak penalty may fit the training rows very closely while doing poorly elsewhere. Compare predictions on separate examples during tuning.',
  },
}
