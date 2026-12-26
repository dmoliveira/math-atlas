export default {
  expressions: {
    '2x − 4':
      'Try x = 4. The expression in parentheses vanishes. Does your expanded expression also vanish?',
    '2x + 8':
      'Doubling a negative amount keeps its sign. Check just the constant term by setting x to zero.',
  },
  equations: {
    'Only zero works':
      'Try x = 7 in the original equation. Does multiplying 7 by zero give a different result?',
    'There is no solution': 'A single working value disproves that claim. Start by substituting x = 1.',
  },
  inequalities: {
    '[2, ∞)':
      'A square bracket includes its endpoint. Test whether 2 itself satisfies the strict inequality.',
    '(−∞, 2)':
      'That interval contains 1. Mark 2 on a number line and try the inequality with one number on each side.',
  },
  systems: {
    'Exactly two solutions':
      'Two equations can describe the same line. Pick three different points on the first line and double each side of the first equation.',
    'No solution':
      'Take a point that works in the first equation. Would multiplying both sides by two break its equality?',
  },
  powers: {
    '25': 'You have finished the squaring step. What nonnegative number multiplied by itself produces 25?',
    '−5': 'The square removes the sign before the root is taken. The square-root symbol asks for the nonnegative root.',
  },
  quadratics: {
    Two: 'Both factors are x − 5. Write the value that makes each factor vanish, then count different values only.',
    None: 'A square cannot be negative, but it can be zero. Try the input that makes the expression in parentheses vanish.',
  },
}
