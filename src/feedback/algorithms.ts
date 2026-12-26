export default {
  'cost-models': {
    'n²': 'A product would fit a loop nested inside another loop. Draw two separate rows of n comparisons and count both rows.',
    'n + 1':
      'The second loop does one comparison per iteration. Try n = 3 and draw a mark for each comparison in each loop.',
  },
  asymptotics: {
    'Θ(n²)':
      'A quadratic upper bound works, but a tight bound also needs a matching lower bound. Divide by n² and see whether the ratio stays above a positive constant.',
    'Θ(1)':
      'The coefficient 100 stays fixed. The factor n keeps growing. Compare the cost at n = 10 with the cost at n = 1,000.',
  },
  'binary-search': {
    'It needs unique elements':
      'Try searching for 5 in [1, 5, 5, 8]. Finding one match works even if there are several. Ask what lets you discard smaller entries together.',
    'It needs an even length':
      'Try a sorted array with five entries. The middle entry is particularly easy to identify. What matters about the values to its left and right?',
  },
  recurrences: {
    'k²': 'At depth one the root already has two children. Compare the next three layer sizes with the squares of their depths.',
    '2k + 1':
      'Adding two nodes at each depth would give three children at depth one. Here every node in a layer produces two children.',
  },
  amortised: {
    'Yes, always':
      'Filling the last empty slot is cheap. Appending once more may move every existing entry. Compare the cost of that single operation with the average.',
    'Only for random values':
      'The resize schedule depends on capacity and item count. Repeating the same value on every append still fills the array.',
  },
  'dynamic-programming': {
    'All paths have equal probability':
      'A count needs no probability model. Draw the final edge of each path into the destination. Can one path have two different final edges?',
    'Each square has four neighbours':
      'The grid may have four neighbours, but the allowed moves only enter from two of them. Check whether their sets of arriving paths overlap.',
  },
}
