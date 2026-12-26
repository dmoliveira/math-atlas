export default {
  'level-curves': {
    'Both coordinates':
      'Fixing both coordinates pins you to a single point. Trace a whole curve on a weather map and consider the number printed beside the line.',
    'Slope direction':
      'Follow a circular contour around a hill. The steepest direction turns as you go around. Which field reading stays unchanged?',
  },
  partials: {
    'It becomes one':
      'One is the derivative of x with respect to x. Hold y at a particular number, say 3, and see whether a y-only term changes as x moves.',
    'It is multiplied by x':
      'Compare the term at (x, y) and (x + h, y). The same number appears twice. What survives subtraction?',
  },
  gradient: {
    'The gradient direction':
      'A unit vector along the gradient produces the largest rate of increase. Which angle makes the cosine in the dot product vanish?',
    'The opposite gradient direction':
      'Reversing direction changes the sign of the steepest rate. Instead, try a small movement along a level curve.',
  },
  'tangent-plane': {
    'Only the value':
      'Imagine tilting a flat board around a fixed point. Its height there stays the same. What information specifies both tilts?',
    'Only the second derivatives':
      'Every plane has the same zero second derivatives. Compare two planes with different slopes to find the missing information.',
  },
  'double-integrals': {
    'Its perimeter':
      'Cover the region with tiny squares. Each contribution is one times a small patch of area. The sum uses the interior as well as the boundary.',
    'Always 1':
      'Integrate over a 2 by 3 rectangle. A height of one must still be multiplied by the size of the base.',
  },
  divergence: {
    'Clockwise rotation alone':
      'Picture a rigid spinning wheel. A small box gains as much flow as it loses. Divergence asks about the balance of crossings through the box.',
    'Zero velocity':
      'A velocity can vanish at an isolated point while nearby arrows spread apart. Inspect a tiny boundary around the point instead.',
  },
}
