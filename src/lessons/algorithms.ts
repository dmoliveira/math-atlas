import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  'cost-models': {
    goal: 'Choose a unit of work, count it for dependent loops and distinguish exact, worst-case and expected costs.',
    recall: [
      'If the outer loop runs four times and the inner loop runs six times on each pass, how often does the inner body run?',
      'The inner body runs six times for each of four outer iterations. Its total count is 24. This assumes every pass completes all six iterations.',
    ],
    concept: [
      'Decide what counts as one operation',
      'An algorithm can spend time on comparisons, array reads, writes and arithmetic. Pick the operation relevant to the question. If you count comparisons of keys, a loop that examines one key per iteration contributes one comparison per visit. The loop counter and the final guard test have separate costs.',
      'Count visits by input size. For independent loop bounds you can multiply the counts. If the inner loop ends at the current outer index, write down the counts for a few iterations, then sum them. For an early return, the precise count can depend on where the first matching item appears.',
    ],
    comparison: {
      caption: 'Visits for an outer index i running from 1 through 4',
      columns: ['Inner bound', 'Visits by outer iteration', 'Total visits'],
      rows: [
        ['Fixed at 4', '4, 4, 4, 4', '16'],
        ['From 1 through i', '1, 2, 3, 4', '10'],
        ['From 1 up to i − 1', '0, 1, 2, 3', '6'],
      ],
      observation:
        'The last two counts differ by four because including the diagonal contributes one extra visit for each outer index.',
    },
    example: {
      title: 'Count comparisons in a duplicate check',
      problem:
        'Given n distinct records, a program checks each unordered pair of records once for equality. It then scans all records for missing values. Count both kinds of tests and find the total for n = 8.',
      steps: [
        [
          'List the inner counts',
          'The first record is checked against the next n − 1 records. The second has one fewer partner and the last has none left.',
          tex`(n-1)+(n-2)+\cdots+1+0`,
        ],
        [
          'Count the unordered pairs',
          'Each pair appears twice in the n(n − 1) ordered choices of two different records. Divide by two.',
          tex`C(n)=\frac{n(n-1)}{2}`,
        ],
        [
          'Add the separate scan',
          'The second stage tests every record once. For eight records there are 28 pair checks and eight missing-value tests.',
          tex`T(8)=\tfrac{8\cdot7}{2}+8=36`,
        ],
      ],
      check:
        'For just two records there is one pair and two individual tests. The formula gives three. The model counts key and missing-value tests, with no early exit.',
    },
    exercises: [
      [
        'Count dependent iterations',
        'An outer loop runs i from 1 through 6. The inner body executes i times for each i. How many times does the body run?',
        'Add the six inner counts.',
        [
          'The counts are 1, 2, 3, 4, 5 and 6. Pairing the first and last, second and fifth, and third and fourth gives three pairs of seven.',
          'The total is 21 visits.',
        ],
        21,
      ],
      [
        'Average a search cost',
        'A successful linear search finds a unique target equally often in any of ten positions. Counting one probe per entry, what is the expected number of probes?',
        'The possible costs are the integers from one through ten.',
        [
          'Each position has probability 1/10. The sum of the costs is 1 + 2 + … + 10 = 55.',
          'Divide by ten to get 5.5 probes. The expected count is an average across searches.',
        ],
        5.5,
      ],
      [
        'Explain a cost choice',
        'A loop visits every entry in a list and once per entry compares its key with a target. A student reports only n comparisons. What other comparison count might be relevant?',
        'Consider the loop guard in addition to the key comparison.',
        [
          'There are n key comparisons if all entries are visited. A conventional loop with a condition i < n also tests its guard before each visit.',
          'It tests the guard once more to detect the end. That gives n + 1 guard comparisons and 2n + 1 comparisons if the model includes both kinds.',
        ],
      ],
    ],
    connection: [
      'asymptotics',
      'The exact pair count contains a quadratic term and a linear term. Asymptotic notation describes which term governs the growth for large inputs.',
    ],
  },
  asymptotics: {
    goal: 'Prove a tight growth bound using constants and a threshold, and explain why a correct upper bound can still be loose.',
    recall: [
      'When the input doubles, what happens to n, n² and n³?',
      'The first becomes 2n, the second becomes 4n² and the third becomes 8n³. Their growth factors differ even at the same starting size.',
    ],
    concept: [
      'Find a bound that works for all large inputs',
      'A statement T(n) = O(g(n)) means there are fixed constants C > 0 and n₀ such that T(n) ≤ Cg(n) for every n ≥ n₀. A lower bound uses a positive constant c and the opposite inequality. A tight bound Θ(g(n)) supplies both inequalities on the same tail of inputs.',
      'A useful proof divides by a positive candidate g(n). If T(n)/g(n) stays between two positive constants, the bound is tight. For polynomials, dividing by the highest power of n turns lower powers into fractions that shrink as n grows. The remaining constant gives a clue to suitable bounds.',
    ],
    comparison: {
      caption: 'Compare T(n) = 2n² + 3n with n²',
      columns: ['n', 'T(n)', 'T(n) / n²'],
      rows: [
        ['1', '5', '5'],
        ['10', '230', '2.3'],
        ['100', '20,300', '2.03'],
      ],
      observation:
        'The ratio approaches two. For all n ≥ 1 it stays between two and five because 3/n lies between zero and three.',
    },
    example: {
      title: 'Prove a tight bound and locate a threshold',
      problem:
        'A routine performs T(n) = 5n² + 8n + 4 operations for positive integer n. Prove it is Θ(n²). Find the first n for which T(n) ≤ 6n² holds from then on.',
      steps: [
        [
          'Find a lower bound',
          'The remaining terms are positive. Keeping the quadratic term gives a lower bound with constant five.',
          tex`T(n)\geq5n^2`,
        ],
        [
          'Find a uniform upper bound',
          'For n ≥ 1, both n and one are at most n². Replace them by n² to get an upper constant of seventeen.',
          tex`T(n)\leq(5+8+4)n^2=17n^2`,
        ],
        [
          'Tighten the upper constant',
          'For the constant six, divide by n². The extra terms 8/n and 4/n² decrease as n increases. At n = 8 their sum exceeds one. At n = 9 it is below one.',
          tex`\frac89+\frac4{81}=\frac{76}{81}<1`,
        ],
      ],
      check:
        'At eight, the cost is 388 and six times the square is 384. At nine, the cost is 481 and the bound is 486. The decreasing ratio proves the threshold is nine for all subsequent inputs.',
    },
    exercises: [
      [
        'Find a growth factor',
        'For T(n) = 4n³ + n, what does T(2n)/T(n) approach as n grows without bound?',
        'Divide numerator and denominator by n³.',
        [
          'The ratio is (32n³ + 2n)/(4n³ + n). Divide by n³.',
          'The remaining lower-order terms tend to zero. The limit is 32/4 = 8.',
        ],
        8,
      ],
      [
        'Choose the first threshold',
        'For T(n) = 3n + 12, what is the smallest positive integer n₀ for which T(n) ≤ 4n for every n ≥ n₀?',
        'Subtract 3n from both sides.',
        [
          'The inequality reduces to 12 ≤ n.',
          'The threshold is twelve. At eleven the cost is 45 and the proposed bound is 44.',
        ],
        12,
      ],
      [
        'Compare two claims',
        'A student says n is O(n²) and concludes n must be Θ(n²). Decide whether each claim holds.',
        'Examine n/n² for arbitrarily large n.',
        [
          'For n ≥ 1 we have n ≤ n², giving a valid upper bound.',
          'The ratio 1/n tends to zero. No fixed positive lower constant can bound it from below for every large n, so the tight quadratic claim fails.',
        ],
      ],
    ],
    connection: [
      'recurrences',
      'A recursion tree exposes the cost per level and the number of levels. Comparing their product with simpler functions gives a tight growth bound.',
    ],
  },
  'binary-search': {
    goal: 'Maintain a half-open search interval, locate the first possible position of a target and show why the search stops.',
    recall: [
      'In the sorted array [1, 4, 7, 9, 12], the middle value is seven. Which positions could hold a target of four?',
      'Every entry at or beyond seven is too large. Only the first two positions remain possible. Here the second entry equals four.',
    ],
    concept: [
      'Track a boundary rather than a guess',
      'A useful version of binary search finds the first index whose value is at least the target. Use zero-based indices and a half-open interval [lo, hi), where hi is excluded. All entries before lo are smaller than the target. All entries at or beyond hi are at least the target. Initially lo = 0 and hi = n.',
      'Probe the middle index rounded down. If its value is too small, set lo to mid + 1. Otherwise set hi to mid, retaining the possibility that mid is the first qualifying index. Each step shortens the interval. When the endpoints meet, the boundary is known. Check that it lies inside the array and matches the target.',
    ],
    comparison: {
      caption: 'Find the first value at least 6 in [1, 3, 6, 6, 9, 12]',
      columns: ['Interval', 'Probe', 'Next interval'],
      rows: [
        ['[0, 6)', 'Index 3 holds 6', '[0, 3)'],
        ['[0, 3)', 'Index 1 holds 3', '[2, 3)'],
        ['[2, 3)', 'Index 2 holds 6', '[2, 2)'],
      ],
      observation:
        'The boundary is index two. A probe equal to the target narrows the search from the right so that an earlier occurrence remains possible.',
    },
    example: {
      title: 'Insert a value into a sorted list',
      problem:
        'Find where to insert 8 into [2, 5, 7, 9, 11, 15, 20] without breaking order. Use the first index with value at least the target and round midpoints down.',
      steps: [
        [
          'Start with all seven entries',
          'The first midpoint is index three. The value nine is high enough, so the boundary is at or before that index.',
          tex`[0,7)\longrightarrow[0,3)`,
        ],
        [
          'Discard a small value',
          'The next midpoint is index one, holding five. Both indices zero and one are too small. Move the lower endpoint to two.',
          tex`[0,3)\longrightarrow[2,3)`,
        ],
        [
          'Finish at the boundary',
          'Index two holds seven, also too small. The endpoints meet at three. The value there is nine, so eight is absent.',
          tex`[2,3)\longrightarrow[3,3)`,
        ],
      ],
      check:
        'Insertion at index three puts eight between seven and nine. All entries to its left are smaller and all entries to its right are larger.',
    },
    exercises: [
      [
        'Find a boundary',
        'In [2, 2, 5, 8, 8, 9], what is the zero-based index of the first entry at least eight?',
        'Count elements strictly smaller than eight.',
        [
          'The values below eight are two, two and five. There are three.',
          'The first eight is therefore at index three. The second eight is at index four.',
        ],
        3,
      ],
      [
        'Trace a missing value',
        'Find the insertion index of 13 in [1, 4, 7, 10] using zero-based indexing.',
        'Allow the boundary to equal the length of the array.',
        [
          'The first probe at index two finds seven. Move lo to three. The next probe at index three finds ten.',
          'Move lo to four. The interval is empty and the insertion index is four, just after the last entry.',
        ],
        4,
      ],
      [
        'Explain a stalled loop',
        'A programmer uses lo = mid when the middle value is too small, with [lo, hi) and a midpoint rounded down. Give an interval where the search never advances.',
        'Try a single remaining element.',
        [
          'For [2, 3) the midpoint rounded down is two. If that value is small, lo = mid leaves the interval unchanged.',
          'Setting lo = mid + 1 removes the tested position. The interval becomes [3, 3) and the loop stops.',
        ],
      ],
    ],
    connection: [
      'invariants',
      'The two claims about entries before lo and at or beyond hi hold at every guard check. They form the loop invariant used to prove the boundary is correct.',
    ],
  },
  recurrences: {
    goal: 'Expand a recurrence into a tree, add the work by level and check an exact formula against the original recurrence.',
    recall: [
      'A binary tree starts with one root. Every vertex has two children through three generations. How many vertices are in the third generation?',
      'After one split there are two, after two there are four and after three there are eight. The root is generation zero.',
    ],
    concept: [
      'Account for calls and work separately',
      'A recurrence describes the cost of a problem using the costs of smaller problems. For T(n) = 2T(n/2) + n, each call creates two half-size calls and performs n extra units of work. At depth j the tree has 2ʲ calls of size n/2ʲ, so their combined extra work is n.',
      'When n is a power of two, splitting stops at size one after log₂ n levels of splits. The internal levels each contribute n. There are n leaves, each with its own base cost. Keeping leaf work separate avoids accidentally counting one more internal level.',
    ],
    comparison: {
      caption: 'A recursion tree for input size 8',
      columns: ['Depth', 'Calls and sizes', 'Work at the level'],
      rows: [
        ['0', 'One call of size 8', '8'],
        ['1', 'Two calls of size 4', '8'],
        ['2', 'Four calls of size 2', '8'],
        ['3', 'Eight leaves of size 1', '8 if each costs one'],
      ],
      observation:
        'There are three internal levels and one leaf level. The sum is 32 for a base cost of one. Changing the base cost changes only the leaf contribution.',
    },
    example: {
      title: 'Count a divide-and-conquer procedure',
      problem:
        'A routine has T(1) = 3 and T(n) = 2T(n/2) + 4n for powers of two. Derive its exact cost and evaluate T(16).',
      steps: [
        [
          'Find the internal work',
          'There are 2ʲ calls of size n/2ʲ at depth j. Each does four times its size in local work.',
          tex`2^j\cdot4(n/2^j)=4n`,
        ],
        [
          'Include the base cases',
          'There are log₂ n internal levels and n leaves. Each leaf costs three, giving a separate contribution of 3n.',
          tex`T(n)=4n\log_2 n+3n`,
        ],
        [
          'Evaluate at sixteen',
          'The recursion splits four times. The internal contribution is 256 and the leaves cost 48.',
          tex`T(16)=4(16)(4)+3(16)=304`,
        ],
      ],
      check:
        'The formula gives T(8) = 120. Substitution into the recurrence gives 2 × 120 + 64 = 304. The formula also gives the required base value T(1) = 3.',
    },
    exercises: [
      [
        'Expand small inputs',
        'Let T(1) = 2 and T(n) = 2T(n/2) + n. Find T(4).',
        'Evaluate T(2) first.',
        [
          'At two, T(2) = 2 × 2 + 2 = 6.',
          'Then T(4) = 2 × 6 + 4 = 16. The two internal levels contribute eight and the leaves contribute eight.',
        ],
        16,
      ],
      [
        'Count leaf calls',
        'Each internal call splits its input into two equal halves. The routine stops when each subproblem has size one. For n = 64, how many leaves occur?',
        'How many single items do the leaves cover together?',
        [
          'Every split partitions the items into two disjoint groups. Each of the original items appears at exactly one leaf.',
          'There are 64 leaves. Equivalently, the depth is six and 2⁶ = 64.',
        ],
        64,
      ],
      [
        'Compare two recurrences',
        'One routine has one recursive call of half the size plus one unit of work. A second has two half-size calls plus one unit. Both have unit base cost. Compare the growth.',
        'Draw the two trees for n = 8.',
        [
          'The first tree is a chain of log₂ n internal calls and one leaf, for a total of log₂ n + 1.',
          'The second has n leaves and n − 1 internal calls, giving 2n − 1. The first grows logarithmically and the second linearly.',
        ],
      ],
    ],
    connection: [
      'geometric-series',
      'The number of calls in successive levels doubles. A geometric sum counts all nodes of a full binary recursion tree.',
    ],
  },
  amortised: {
    goal: 'Account for an expensive operation across a whole sequence and distinguish its individual cost from the average guaranteed cost.',
    recall: [
      'What is the sum of 1, 2, 4 and 8? How does it compare with the next term?',
      'The sum is 15. The next power of two is 16. The geometric sum is one less than that next power.',
    ],
    concept: [
      'Pay for growth over many appends',
      'An array with spare capacity needs one write for an append. When it is full, allocate a larger array, copy the old entries and then write the new entry. With doubling from capacity one, the copy counts are 1, 2, 4, 8 and so on. A single append can therefore be expensive.',
      'Amortised analysis bounds the total work over a sequence. The copied entries form a geometric sum. If the last expansion copied m entries, all expansions together copied 2m − 1. Since that last expansion occurs on append m + 1, the total copy count is below 2n after n appends.',
    ],
    comparison: {
      caption: 'Start empty with capacity one and double when full',
      columns: ['Appends completed', 'Current capacity', 'Old entries copied so far'],
      rows: [
        ['4', '4', '1 + 2 = 3'],
        ['5', '8', '1 + 2 + 4 = 7'],
        ['9', '16', '1 + 2 + 4 + 8 = 15'],
      ],
      observation:
        'The fifth append copies four entries in addition to writing the new one. Across five appends there are only twelve writes, averaging 2.4 writes per append.',
    },
    example: {
      title: 'Account for 20 appends',
      problem:
        'An empty array starts with one slot. Whenever an append finds it full the capacity doubles. Count the total writes for 20 appends, including copies, and the cost of the most expensive append.',
      steps: [
        [
          'List the expansions',
          'The array fills at sizes 1, 2, 4, 8 and 16 before the next append. Capacity reaches 32 on append 17.',
          tex`1+2+4+8+16=31`,
        ],
        [
          'Add the new entries',
          'Each of the 20 items needs an initial write. The copy cost is additional.',
          tex`W=20+31=51`,
        ],
        [
          'Compare the two costs',
          'Append 17 copies sixteen old entries and adds one new entry. The average over the whole sequence is much smaller.',
          tex`W/20=51/20=2.55`,
        ],
      ],
      check:
        'The costliest append takes 17 writes. For any n positive appends, the copy count is below 2n and total writes stay below 3n. That bound holds even for a sequence chosen in advance.',
    },
    exercises: [
      [
        'Count a boundary case',
        'Starting with capacity one and doubling when full, how many old entries have been copied after exactly eight appends?',
        'An expansion happens on the next append after the array fills.',
        [
          'The expansions before or at append eight copy 1, 2 and 4 entries.',
          'The total is seven. Capacity eight is full, and the expansion that copies eight waits until append nine.',
        ],
        7,
      ],
      [
        'Measure an individual cost',
        'For an array starting empty with one slot and doubling on overflow, how many writes does append number 33 perform, including the new entry?',
        'The first 32 entries fill the array.',
        [
          'Append 33 finds a full array of capacity 32. It copies all 32 entries.',
          'It then writes the new one, giving 33 writes on this operation.',
        ],
        33,
      ],
      [
        'Compare a different policy',
        'An array starts with one slot and grows by one slot whenever full. How many copies occur during the first n appends? Explain why the amortised cost grows.',
        'List the copied sizes from one up to n − 1.',
        [
          'The copied sizes sum to 1 + 2 + … + (n − 1) = n(n − 1)/2.',
          'Dividing by n gives (n − 1)/2 copies per append on average. The extra write for each new entry brings the average to (n + 1)/2, which grows linearly.',
        ],
      ],
    ],
    connection: [
      'asymptotics',
      'A bound below three writes per append over any sequence proves constant amortised cost. The cost of a particular resize can still grow linearly with the current size.',
    ],
  },
  'dynamic-programming': {
    goal: 'Define a state, derive a recurrence from the last choice and fill a table that also lets you recover an optimal solution.',
    recall: [
      'If the cheapest route to a stop costs five and the last leg from there to the destination costs two, what does that route cost in total?',
      'The route through that stop costs seven. To decide whether it is cheapest overall, compare with the costs through other possible last stops.',
    ],
    concept: [
      'Ask what the final choice could have been',
      'Dynamic programming stores answers to smaller problems that recur. A state must contain enough information to determine the remaining choices. For an exact change problem with unlimited coins, the amount still needed is sufficient. Limited supplies would require information about the coins left.',
      'For the smallest number of coins, define D(s) as the minimum count for amount s. The last coin has some value c. Before adding it, the other coins must form s − c. Compare 1 + D(s − c) over legal values of c. The empty amount has cost zero, and unreachable amounts have infinite cost.',
    ],
    comparison: {
      caption: 'Minimum coin count with unlimited coins of values 1, 3 and 4',
      columns: ['Amount', 'Candidate counts by last coin', 'Minimum'],
      rows: [
        ['4', '2, 2, 1', '1'],
        ['5', '2, 3, 2', '2'],
        ['6', '3, 2, 3', '2'],
      ],
      observation:
        'For six, the largest coin would leave two units and require three coins in total. Two coins of value three give a better answer.',
    },
    example: {
      title: 'Recover an optimal choice of coins',
      problem:
        'Use coins of values 1, 3 and 4 to make exactly seven with the fewest coins. Find a solution and explain why a smaller count is impossible.',
      steps: [
        [
          'Set up the base values',
          'No coin is needed for zero. Amounts one and two require one and two coins. Amounts three and four can each be made by a single coin.',
          tex`D(0),\ldots,D(4)=0,1,2,1,1`,
        ],
        [
          'Extend the table',
          'For five, the best count is two. For six, two coins of value three work. For seven, compare the three possible last coins.',
          tex`D(7)=1+\min(D(6),D(4),D(3))=2`,
        ],
        [
          'Recover a choice',
          'Choosing a last coin of four leaves amount three, which uses one coin of value three. Either order makes seven.',
          tex`7=4+3`,
        ],
      ],
      check:
        'Seven is larger than every single coin available, so at least two coins are necessary. The two-coin construction meets that lower bound.',
    },
    exercises: [
      [
        'Fill the next state',
        'With unlimited coins of values 1, 3 and 4, what is the minimum number of coins for eight?',
        'Use D(7), D(5) and D(4).',
        [
          'The three candidates are 1 + 2, 1 + 2 and 1 + 1.',
          'The minimum is two coins, both of value four. No single coin can make eight.',
        ],
        2,
      ],
      [
        'Count paths instead of costs',
        'A robot moves one or two steps at a time. How many ordered ways can it reach step five from step zero?',
        'Let W(0) = 1 for the empty route and W(1) = 1. Add the counts for the two possible last moves.',
        [
          'Each route ends with one step from the preceding position or two from the one before that. The counts are 1, 1, 2, 3, 5 and 8 for steps zero through five.',
          'There are eight routes. The two groups are disjoint because their last moves differ.',
        ],
        8,
      ],
      [
        'Choose a sufficient state',
        'A robot has the same one-step and two-step moves but may use at most one two-step move. Why can a table indexed only by position lose information?',
        'Compare reaching position two by one long move or two short ones.',
        [
          'At position two, the robot may already have used its single long move, or it may still have that option. The legal continuations differ.',
          'Use a state containing the position and whether the two-step move has been used. Each transition can now check the restriction.',
        ],
      ],
    ],
    connection: [
      'shortest-paths',
      'Each amount can be a vertex with an edge for adding a coin. A minimum number of coins is then a shortest path in a graph ordered by increasing amounts.',
    ],
  },
} satisfies ChapterText
