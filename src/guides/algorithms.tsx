import {
  type ChapterGuides,
  quantity,
  guide,
  frame,
  teal,
  orange,
  ink,
  blue,
  mist,
  jade,
  lilac,
  peach,
  box,
  line,
  text,
  times,
  range,
  graph,
  round,
} from './paper.tsx'
export default {
  'cost-models': guide(
    'Trace a triangular loop',
    ['Rows n', 1, 9, 1, 5],
    (n) =>
      frame(
        <>
          {times(n, (i) =>
            times(i + 1, (j) => box(42 + j * 23, 18 + i * 23, 20, 20, i === n - 1 ? peach : jade, 4)),
          )}
          {text(275, 70, 'for i = 1 … ' + n, ink, 18, 'start')}
          {text(290, 110, 'for j = 1 … i', teal, 18, 'start')}
          {text(307, 150, 'visit(i, j)', orange, 18, 'start')}
        </>,
        quantity((n * (n + 1)) / 2, 'visit') + ' · ' + n + ' in the last row',
        'One square is one call to visit. The inner loop length follows the row number, so the full grid would overcount.',
      ),
    'Choose one operation you can count precisely. Examples include a comparison between keys or a write to an array. State what n measures. The time of a single operation can vary between machines, while its count is a property of the algorithm and the input.',
    'For a loop where row i makes i visits, add the row lengths. A second rotated copy makes a rectangle with n rows and n + 1 columns. Divide by two to get the count. For data-dependent early exits, distinguish the best case, worst case and an average over a specified input distribution.',
    'Two nested loops can still make only linearly many visits. If a single pointer advances across the array and never moves backwards, it advances at most n times across all iterations.',
    'A search checks an unsorted list of 100 distinct keys from the start. The target is absent with probability 0.2. Otherwise every position is equally likely. Find the best, worst and expected number of comparisons.',
    'Condition on whether the target is present. An unsuccessful search inspects every key.',
    [
      'The first position gives a best case of 1. The final position or an absent target costs 100 comparisons.',
      'Conditional on success, the mean position is (1 + 100)/2 = 50.5.',
      'Weighting both cases gives 0.8 × 50.5 + 0.2 × 100 = 60.4 comparisons per search on average.',
    ],
  ),
  asymptotics: guide(
    'Locate the crossover',
    ['Input size n', 1, 40, 1, 14],
    (n) => {
      const p = graph(0, 40, 0, 1600, 10, 400)
      return frame(
        p.draw(
          <>
            {p.curve((x) => 20 * x)}
            {p.curve((x) => x * x, blue)}
            {p.dot(n, 20 * n)}
            {p.dot(n, n * n, blue)}
          </>,
        ),
        '20n = ' + 20 * n + ' · n² = ' + n * n,
        n === 20
          ? 'The counts meet at 20.'
          : n < 20
            ? 'The quadratic rule has the smaller count here. Its growth will eventually overtake the line.'
            : 'The linear rule has the smaller count here. The gap grows with n.',
      )
    },
    'Separate an exact cost from its growth rate. Doubling n doubles a linear term and quadruples a quadratic term. A large constant can matter for small inputs while the higher power decides the eventual comparison.',
    'An upper bound O(g) means that some fixed multiple of g bounds the cost for every sufficiently large input size. A lower bound Ω(g) reverses the comparison. When both hold the order is Θ(g). To prove a claim, give constants and a starting size, then justify the inequalities for all later sizes.',
    'An upper bound can be loose. A linear cost also belongs to O(n²). Claiming a tight quadratic order needs a matching lower bound.',
    'Show that T(n) = 4n² + 7n + 3 is Θ(n²) for n ≥ 1. Then find the smallest whole n₀ from which T(n) ≤ 5n² always holds.',
    'For an easy upper bound replace each lower power by n². For the tighter bound solve n² − 7n − 3 ≥ 0.',
    [
      'For n ≥ 1 we have 4n² ≤ T(n) ≤ (4 + 7 + 3)n² = 14n². These constants prove the tight order.',
      'The tighter condition requires n² − 7n − 3 ≥ 0. Its positive root is (7 + √61)/2, between 7 and 8.',
      'The quadratic is nonnegative for all n ≥ 8 and fails at 7. Thus n₀ = 8.',
    ],
  ),
  'binary-search': guide(
    'Discard half of a sorted list',
    ['Search step', 0, 3, 1, 1],
    (n) => {
      const windows = [
          [0, 14],
          [8, 14],
          [8, 10],
          [10, 10],
        ],
        [l, r] = windows[n],
        m = Math.floor((l + r) / 2)
      return frame(
        <>
          {text(260, 37, 'Find 21 among the odd numbers', ink, 20)}
          {times(15, (i) => (
            <>
              {box(14 + 33 * i, 85, 30, 58, i === m ? peach : i >= l && i <= r ? jade : '#e1e5df', 5)}
              {text(29 + 33 * i, 115, 2 * i + 1, ink, 16)}
              {text(29 + 33 * i, 162, i, blue, 13)}
            </>
          ))}
          {line(16 + 33 * l, 191, 42 + 33 * r, 191, teal, 4)}
        </>,
        'Indices ' + l + ' to ' + r + ' · compare ' + (2 * m + 1) + ' with 21',
        m === 10
          ? 'Found at index 10 after four comparisons.'
          : m < 10
            ? 'The midpoint is too small. Discard it and every smaller value.'
            : 'The midpoint is too large. Discard it and everything to its right.',
      )
    },
    'In a sorted sequence, comparing the target to the midpoint can eliminate an entire side. Keep an inclusive interval of indices where an answer could still be. If the target exists, the invariant says at least one copy is inside that interval.',
    'For a midpoint m that is too small, replace the left boundary by m + 1. If it is too large, use m − 1 on the right. The tested index leaves the interval, so each unsuccessful step strictly reduces its size. After k halvings about n/2ᵏ candidates remain. This leads to logarithmic search time with constant-time indexing.',
    'Using the old midpoint itself as the next boundary can repeat a one-element interval forever. Decide whether your right endpoint is inclusive or exclusive and derive all updates with that convention.',
    'Search for the first occurrence of 4 in [1, 2, 4, 4, 4, 9]. Use a half-open interval [lo, hi). How should equality change the update? What does the final index mean if the target is absent?',
    'Maintain that indices below lo hold smaller values and indices at or above hi hold values at least as large as the target.',
    [
      'Start with [0, 6). At index 3 the value is 4, so keep it as a possible boundary by setting hi = 3.',
      'Index 1 holds 2, so set lo = 2. Index 2 holds 4, so set hi = 2. The search ends at 2.',
      'The boundary is the first index with value at least the target, or the list length. Check the bounds and equality before reporting a match.',
    ],
  ),
  recurrences: guide(
    'Unfold the recursion tree',
    ['Split levels', 0, 4, 1, 2],
    (n) =>
      frame(
        <>
          {times(n + 1, (i) =>
            times(2 ** i, (j) => {
              const w = 400 / 2 ** i
              return (
                <>
                  {box(23 + j * w, 16 + i * 44, w - 4, 33, i === n ? peach : lilac, 5)}
                  {text(21 + (j + 0.5) * w, 33 + i * 44, 16 / 2 ** i, ink, 16)}
                  {j === 0 && text(463, 33 + i * 44, '16', teal, 17)}
                </>
              )
            }),
          )}
        </>,
        'Work shown = ' + 16 * (n + 1),
        'The block count doubles while work per block halves. Each row still costs 16. Expand through four splits to reach the base cases.',
      ),
    'Translate a recursive algorithm into a cost for its children plus the work it does outside those children. For two halves and a linear merge, the recurrence is T(n) = 2T(n/2) + n. Specify a stopping cost as well.',
    'At depth i, there are 2ⁱ problems of size n/2ⁱ. Their total merge work is n. For a power of two there are log₂ n splitting levels and n leaves, each costing one. The exact total under this model is n log₂ n + n.',
    'The recursion depth counts levels. The complete cost also includes how many calls are made at each level. A logarithmic depth alone gives no logarithmic time guarantee.',
    'Suppose T(1) = 1 and T(n) = 2T(n/2) + 1 for powers of two. Derive an exact formula by counting calls, then verify it by substitution.',
    'Every internal node has exactly two children. Sum the node counts 1, 2, 4 and so on down to the n leaves.',
    [
      'The last level contains n leaves. The levels above them have 1 + 2 + … + n/2 = n − 1 internal nodes.',
      'All nodes contribute one. The total is 2n − 1, including the base case T(1) = 1.',
      'Substituting gives 2(2(n/2) − 1) + 1 = 2n − 1. Changing the merge cost has changed the total order to linear.',
    ],
  ),
  amortised: guide(
    'Pay for array growth',
    ['Appends', 1, 17, 1, 9],
    (n) => {
      const costs = range(n).map((i) => 1 + (i > 0 && (i & (i - 1)) === 0 ? i : 0)),
        total = costs.reduce((a, b) => a + b, 0)
      return frame(
        <>
          {line(24, 194, 497, 194, ink, 1.5)}
          {times(n, (i) => (
            <>
              {box(28 + 27 * i, 184, 22, 10, jade, 2)}
              {costs[i] > 1 && box(28 + 27 * i, 194 - costs[i] * 10, 22, (costs[i] - 1) * 10, peach, 2)}
              {text(39 + i * 27, 213, i + 1, ink, 13)}
            </>
          ))}
          {text(30, 27, 'Writes', teal, 18, 'start')}
          {text(30, 55, 'Copies', orange, 18, 'start')}
        </>,
        'Total cost ' + total + ' · average ' + round(total / n),
        'Start with one slot. Each append writes once. Orange shows old entries copied when a full array doubles in capacity.',
      )
    },
    'An array that doubles when full sometimes performs many copies during one append. To describe a long sequence, charge one unit per new write and one per old element copied. Add the entire sequence before dividing by the number of appends.',
    'Copy counts are powers of two. When the final capacity is C, these copies sum to C − 1. After n positive appends the capacity is less than 2n. The total cost of writes and copies is below 3n. This bound holds for every such sequence of appends, with no probability assumption.',
    'Amortised constant time still permits an individual append to pause for a large copy. A bound on total throughput is different from a bound on worst-case latency.',
    'Compare doubling with growing capacity by exactly one whenever full. Starting with one slot, how many old items are copied during the first 16 appends in each strategy? What is the general order?',
    'Write down each capacity at the moment the array first overflows.',
    [
      'Doubling copies 1 + 2 + 4 + 8 = 15 old items. Capacity reaches 16 and the sixteenth write fits.',
      'Growing by one copies 1 + 2 + … + 15 = 120 old items.',
      'For n appends, fixed growth by one copies n(n − 1)/2 items. Doubling keeps copies below 2n. The total orders are quadratic and linear respectively.',
    ],
  ),
  'dynamic-programming': guide(
    'Fill a table of path counts',
    ['Number of filled cells', 1, 20, 1, 13],
    (n) => {
      const v: number[] = []
      for (let i = 0; i < n; i++) v.push(i < 5 || i % 5 === 0 ? 1 : v[i - 1] + v[i - 5])
      return frame(
        <>
          {times(20, (i) => {
            const x = 95 + 67 * (i % 5),
              y = 16 + 53 * Math.floor(i / 5)
            return (
              <>
                {box(x, y, 60, 47, i === n - 1 ? peach : i < n ? mist : '#ecece9', 7)}
                {text(x + 30, y + 25, v[i] ?? '·', ink, 20)}
              </>
            )
          })}
        </>,
        'Latest count = ' + v[n - 1],
        n <= 5 || (n - 1) % 5 === 0
          ? 'Along the top row or left edge only one route reaches a cell.'
          : 'Each route arrives from above or the left. Add the two predecessor counts to fill the orange cell.',
      )
    },
    'Imagine counting routes that move only right or down. Every route ending at an interior cell took one last step from above or from the left. These alternatives are disjoint and include every possibility, so add their counts.',
    'Name the count at each cell a state. The first row and column establish the base values. Fill rows from left to right, using values already computed. Each state is used repeatedly, yet calculated only once. This converts a branching recursion into work proportional to the number of cells.',
    'A correct recurrence needs a valid evaluation order. When reducing memory to one row, update left to right so the left value belongs to the new row while the value above still belongs to the old row.',
    'Move only right or down by one cell on a four-row, five-column grid. Count paths from the top left to the bottom right that avoid the cell in row 2, column 3. Rows and columns start at one. Check with a second counting method.',
    'All paths through the blocked cell split uniquely into a path to it and a path from it. Alternatively set its table entry to zero.',
    [
      'There are seven moves in total, four right and three down. Choosing the down positions gives 35 unrestricted paths.',
      'To the blocked cell requires two rights and one down, giving three paths. From it there are two rights and two downs, giving six. Remove 3 × 6 = 18 paths.',
      'The result is 17. Setting the blocked entry to zero gives successive bottom-row counts 1, 4, 7, 11, 17.',
    ],
  ),
} satisfies ChapterGuides
