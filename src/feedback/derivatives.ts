export default {
  limits: {
    '1.5':
      'Averaging the two heights creates a third height. Can points on either side be made arbitrarily close to that average?',
    'Whichever value is drawn at the point':
      'Cover the dot at the exact input. The nearby heights on the two sides are still different.',
  },
  continuity: {
    'A jump':
      'Move the point itself without moving either branch. Will the left and right heights now approach the same value?',
    'A vertical asymptote':
      'Nearby heights remain unbounded however you change the single point. A repair needs a finite target height.',
  },
  'difference-quotient': {
    'It always gives slope zero':
      'Both the change in output and the step vanish. The expression 0/0 cannot distinguish a flat line from a steep one.',
    'It selects the wrong axis':
      'The axes stay fixed as the step shrinks. Write out the quotient and inspect the bottom of the fraction.',
  },
  'power-rule': {
    'The constant itself':
      'Draw the line y = 7. Its height is seven, but how much does that height change when you move one unit right?',
    'Undefined everywhere':
      'Pick two points one unit apart on a horizontal line. Their difference quotient exists at every nonzero spacing.',
  },
  'chain-rule': {
    'An added 5':
      'The outer change per unit of inner change must combine with the inner change per unit of x. Think of converting rates by multiplication.',
    'A factor of x':
      'The inner function is linear. Its slope is constant, so the extra factor cannot vary with x.',
  },
  extrema: {
    'A local maximum':
      'Just to the right of zero the cube is positive. A local maximum would have to be at least as high as every nearby value.',
    'A local minimum':
      'Try a small negative input. Its cube is below zero, which rules out a lowest point in that neighbourhood.',
  },
}
