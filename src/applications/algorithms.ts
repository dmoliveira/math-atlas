import { task, type ChapterTasks } from './task.ts'

export default {
  'cost-models': task(
    'Count unsuccessful probes',
    'A linear search probes each of 128 entries once when the key is absent. The benchmark runs 25 absent queries. Counting one probe per inspected entry, how many probes are made?',
    'probes',
    3200,
    'Price a single query first. Exclude the loop bookkeeping from this cost model.',
    'Each absent search needs 128 probes. Twenty-five such searches cost 25 × 128 = 3,200 probes. A successful early match would change that count.',
  ),
  asymptotics: task(
    'Predict the growth factor',
    'A benchmark uses T(n) = 3n² + 2n operations on an array of length n. As n grows without bound, what value does T(2n)/T(n) approach?',
    'factor',
    4,
    'Substitute 2n, then divide both numerator and denominator by n².',
    'The ratio becomes (12 + 4/n)/(3 + 2/n). Its limit is 12/3 = 4. Doubling input size eventually costs about four times as much for this quadratic routine.',
  ),
  'binary-search': task(
    'Trace a missing high key',
    'Binary search uses an inclusive interval of indices 0 through 15 and rounds each midpoint down. The key is larger than every entry. How many array entries are probed before failure?',
    'probes',
    5,
    'Write down the midpoint before moving the lower bound one position beyond it. Include the last singleton interval.',
    'The midpoint indices are 7, 11, 13, 14 and 15. After five probes the lower bound becomes 16 and the interval is empty. The empty check reads no entry.',
  ),
  recurrences: task(
    'Count the recursion tree',
    'A search benchmark recursively examines both halves. Its cost satisfies T(1) = 1 and T(n) = 2T(n/2) + 1 for powers of two. What is T(32)?',
    'operations',
    63,
    'Each leaf costs one. Every internal node also costs one. Count nodes from the root down.',
    'The levels have 1, 2, 4, 8, 16 and 32 nodes. Their sum is 63. This routine explores both halves, so its cost grows linearly with the number of leaves.',
  ),
  amortised: task(
    'Grow a results array',
    'A result buffer begins empty with capacity one. When full it doubles its capacity, copying every stored entry. How many old entries are copied in total over nine appends?',
    'copies',
    15,
    'A resize happens just before the new entry would overflow the current capacity. Count only the copies of existing entries.',
    'The second, third, fifth and ninth appends trigger copies of 1, 2, 4 and 8 entries respectively. This gives 15 copies. The nine new writes are separate.',
  ),
  'dynamic-programming': task(
    'Search a batch in blocks',
    'A scan must cover exactly eight items. It can process a block of one for 2 ticks or a block of three for 5 ticks. Blocks never overlap. What is the minimum cost?',
    'ticks',
    14,
    'Let C(n) be the best cost for the first n items. Compare a final block of one with a final block of three.',
    'Start at C(0) = 0. Use the smaller of C(n − 1) + 2 and C(n − 3) + 5 when allowed. The costs for lengths one to eight are 2, 4, 5, 7, 9, 10, 12, 14.',
  ),
} satisfies ChapterTasks
