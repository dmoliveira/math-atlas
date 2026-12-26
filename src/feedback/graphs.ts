export default {
  counting: {
    '20': 'Adding counts treats the two positions as alternatives. For each choice in the first position, you can fill the second in ten ways.',
    '90': 'Ninety leaves out 00 through 09. The first position has the same number of choices as the second one.',
  },
  combinations: {
    'Divide by two again':
      'Swapping the two people creates a different assignment. Dividing again would identify still more arrangements rather than distinguishing the two roles.',
    'Use combinations unchanged':
      'List the assignments of Ana and Bo to the two positions. A combination records the pair only once. How many distinct job assignments did you find?',
  },
  degree: {
    '4': 'A four-sided perimeter uses four edges but misses opposite corners. Draw every connection, including both diagonals.',
    '12': 'Each of four vertices has three neighbours. That counts each undirected edge from both ends. How can you undo the double count?',
  },
  trees: {
    'No cycle':
      'There is already a unique path between the chosen vertices. Follow that path outward and use the new edge to return.',
    'Two components':
      'Adding a connection cannot separate vertices that were reachable before. Look at the old path between the two endpoints.',
  },
  'breadth-first': {
    'Last-in, first-out stack':
      'A stack can send you straight to a newly discovered grandchild while a child is still waiting. Which container serves the earliest arrival first?',
    'An unordered set alone':
      'A set can mark visited vertices, but it need not remember discovery order. How will you finish the current layer before the next one?',
  },
  'shortest-paths': {
    'Zero cost':
      'Adding zero can create ties, but it cannot lower a path cost. Look for an edge that can make a longer route cheaper after a vertex has been finalised.',
    'Positive fractional cost':
      'Half a unit is still an increase in distance. The proof needs extensions of paths to preserve or increase their current cost.',
  },
}
