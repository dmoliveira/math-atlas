export default {
  mapping: {
    'No, never':
      'Test −2 and 2 in a squaring function. Each input has a single output even when the two outputs coincide.',
    'Only for x = 0':
      'Try squaring 3 and −3. Neither input is zero. Compare their outputs before deciding.',
  },
  slope: {
    'The intercept is negative':
      'Draw y = 5 − x. It starts above the origin but loses one unit of height per step to the right.',
    'The graph is vertical':
      'A vertical line has no horizontal run, so its slope is undefined. Picture a line with a run of one and a rise of −2.',
  },
  transformations: {
    'Right by 2':
      'Track the old point at input zero. Solve x + 2 = 0 to find where that point appears now.',
    'Up by 2':
      'The +2 is inside the function. To raise every output by 2, where would you put the +2 relative to the parentheses?',
  },
  composition: {
    'It removes zero':
      'The condition x ≥ 0 keeps zero. Compare what happens to the pair 3 and −3 when only one is allowed.',
    'It makes every output negative':
      'Try 2². Restricting the inputs leaves the squaring operation unchanged. Think about how many inputs used to yield 4.',
  },
  exponentials: {
    '3, 6, 9, 12': 'The difference stays at three. Check the ratios by dividing 6 by 3 and then 9 by 6.',
    '1, 4, 9, 16':
      'These are consecutive squares. Compare 4 divided by 1 with 9 divided by 4 before moving to the next pair.',
  },
  logarithms: {
    '1': 'A logarithm asks for an exponent. Raising ten to the first power gives ten. Which power gives the requested result?',
    '10': 'Ten tells you the base. Write 10 raised to an unknown power equal to 1 and solve for that power.',
  },
}
