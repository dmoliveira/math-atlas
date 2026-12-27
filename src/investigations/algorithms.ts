import type { Investigation } from './model.ts'

export default {
  introduction:
    'A search service holds 1,024 distinct keys. Count probes for a scan and a binary search, then include the cost of building and storing the index. Decide how many queries make the extra preparation worthwhile.',
  stages: {
    'cost-models': {
      idea: 'Count one probe whenever a search compares its target with an array entry. A scan starts at the first entry and stops at a match or at the end. Its cost depends on the target. A batch containing frequent early matches can be much cheaper than a batch of misses.',
      decision: [
        'A scan finds the first entry, then the last entry, then misses. Which expression counts all three searches on 1,024 keys?',
        [
          '1 + 1,024 + 1,024',
          'The first search stops immediately. The last match and the miss each examine the entire array.',
        ],
        [
          '0 + 1,023 + 1,024',
          'A zero-based index counts earlier entries. The matching entry also needs a probe.',
        ],
        [
          '3 × 1,024',
          'This is the worst-case bound for three scans. It overcounts the search that stopped at the first entry.',
        ],
      ],
      task: [
        'Audit a batch of scans',
        'Find the total probes for a first-entry match, a last-entry match and a missing key in a 1,024-entry array.',
        'Use the count of inspected entries, including a matching entry.',
        [
          'The first two searches inspect 1 and 1,024 entries. Together that gives 1,025 probes.',
          'The miss adds 1,024 more, giving a total of 2,049.',
          'The mean cost for this particular workload is 683 probes per query. A different mixture would give a different mean.',
        ],
        2049,
      ],
    },
    asymptotics: {
      idea: 'For an unsuccessful scan, doubling the number of entries doubles the work. For inclusive binary search with a lower midpoint, the worst-case probe count on 2ᵏ entries is k + 1. Each extra doubling adds one probe. These are linear and logarithmic growth respectively.',
      decision: [
        'What happens to the worst-case binary probe count after four doublings from 1,024 entries?',
        [
          'It increases by four',
          'The exponent moves from ten to fourteen. The probe bound moves from eleven to fifteen.',
        ],
        [
          'It increases by a factor of sixteen',
          'This is how the cost of an unsuccessful scan grows. Each binary probe eliminates about half the remaining interval.',
        ],
        [
          'It stays at eleven',
          'A logarithm grows slowly, yet it still grows when the input size doubles.',
        ],
      ],
      task: [
        'Compare growth factors',
        'After four doublings, how many probes can an unsuccessful scan make on the enlarged array if it begins with 1,024 entries?',
        'Multiply the starting length by 2⁴.',
        [
          'Four doublings give 1,024 × 16 = 16,384 entries. A miss scans all of them.',
          'Binary search needs at most fifteen probes at this size. The ratio 16,384/15 is over a thousand.',
          'This comparison counts probes. It does not account for the cost of sorting or for differences in memory access.',
        ],
        16384,
      ],
    },
    'binary-search': {
      idea: 'Use inclusive bounds lo and hi. The lower midpoint is the integer part of (lo + hi)/2. When the middle entry is below the target, discard it and everything to its left. The interval becomes empty once lo exceeds hi. Checking the last remaining candidate still costs a probe.',
      decision: [
        'On indices 0 through 15, the target is larger than the value at index seven. Which interval remains?',
        [
          '8 through 15',
          'Index seven and all earlier entries are too small. An inclusive interval begins at eight.',
        ],
        [
          '7 through 15',
          'Keeping seven would allow another probe of an entry already ruled out. A one-element interval could then fail to shrink.',
        ],
        ['0 through 6', 'The sorted order makes all of these entries smaller than the tested value.'],
      ],
      task: [
        'Trace a missing key',
        'A sorted array has indices 0 through 1,023. The missing target exceeds every entry. How many probes does inclusive binary search with a lower midpoint make?',
        'Each probe leaves the upper half. Track the remaining length down to one, then check the final entry.',
        [
          'The first probe is index 511. The remaining lengths are 512, 256, 128 and so on down to one after ten probes.',
          'The last probe checks index 1,023 and leaves an empty interval. The total is eleven probes.',
          'The same sequence of positions would find a matching last entry. Both cases require the last comparison.',
        ],
        11,
      ],
    },
    recurrences: {
      idea: 'Suppose the keys arrive unsorted. A simplified merge procedure splits equal halves until each leaf has one key. Merging a block of n keys costs n writes. Leaving a single key in place costs zero. The preparation cost therefore satisfies T(1) = 0 and T(n) = 2T(n/2) + n.',
      decision: [
        'How many writes does one full merging level cost when the array contains 1,024 keys?',
        [
          '1,024',
          'The blocks on that level partition the array. Each key is written once at that level.',
        ],
        [
          '512',
          'There are 512 pairs at the first merging level. Both keys of every pair must be written.',
        ],
        ['2,048', 'This would count a read and a write for each key. The model counts only writes.'],
      ],
      task: [
        'Price the initial sorting pass',
        'For T(1) = 0 and T(n) = 2T(n/2) + n, find the number of writes needed to prepare 1,024 keys.',
        'There are ten merging levels because 1,024 = 2¹⁰.',
        [
          'Each of the ten merging levels writes 1,024 keys. The leaves require zero writes.',
          'The total is 10 × 1,024 = 10,240 writes.',
          'For a smaller array T(4) = 2T(2) + 4 = 8. This matches the rule n log₂ n for powers of two.',
        ],
        10240,
      ],
    },
    amortised: {
      idea: 'A buffer stores one result after each query. It starts with one slot and doubles on overflow. At the moment of an expansion, it copies all stored results before writing the new one. A single expensive append need not represent the cost per append over the whole run.',
      decision: [
        'When does the buffer copy the first 1,024 results to a larger array?',
        [
          'On append 1,025',
          'The 1,024th result fills the last free slot. The next append triggers the copy.',
        ],
        [
          'On append 1,024',
          'The buffer already has space for this result. Doubling happens only on overflow.',
        ],
        ['On append 2,048', 'The buffer could not accept result 1,025 without making more space first.'],
      ],
      task: [
        'Count the copying overhead',
        'How many old results are copied in total when appending 1,025 results to an initially empty buffer of capacity one that doubles when full?',
        'Sum the old capacities 1, 2, 4 and so on through 1,024.',
        [
          'Expansions copy 1 + 2 + 4 + … + 1,024 entries. Doubling this sum and subtracting the original leaves 2,048 − 1.',
          'The copy count is 2,047. Including the new results gives 2,047 + 1,025 = 3,072 writes.',
          'The average is just under three writes per append, even though the last append alone required 1,025 writes.',
        ],
        2047,
      ],
    },
    'dynamic-programming': {
      idea: 'A batch scan can read one key for two ticks, three keys for four ticks or four keys for five ticks. Blocks must cover the input exactly. A cheap block can leave an expensive remainder. Store the best cost C(n) for every prefix length, starting with C(0) = 0.',
      decision: [
        'Which recurrence accounts for the final block when n ≥ 4?',
        [
          'min(C(n − 1) + 2, C(n − 3) + 4, C(n − 4) + 5)',
          'Each term uses the best cost for the prefix before a valid final block. Choose the least expensive possibility.',
        ],
        [
          'C(n − 4) + 5',
          'Always taking the largest block can leave two expensive single keys. Include the other final blocks.',
        ],
        [
          'min(C(n − 1), C(n − 3), C(n − 4)) + 2',
          'The final block has different costs depending on its size. Add the appropriate cost before taking the minimum.',
        ],
      ],
      task: [
        'Schedule six keys',
        'For blocks of one, three and four keys costing two, four and five ticks respectively, find the minimum cost to scan exactly six keys.',
        'Build the best costs for lengths zero through six. A length of two needs two single-key blocks.',
        [
          'The prefix costs from zero through four are 0, 2, 4, 4 and 5. Five keys cost seven using a block of four and a single key.',
          'For six keys the candidates are 7 + 2, 4 + 4 and 4 + 5. The least cost is eight ticks.',
          'Two blocks of three attain that cost. A four-key block followed by two singles costs nine, so taking the largest block first would lose.',
        ],
        8,
      ],
    },
  },
  conclusion: [
    'Decide when to prepare the index',
    'Start with 1,024 unsorted keys. Charge one unit per probe or sorting write. Building the sorted index costs 10,240 writes. Compare an unsuccessful scan of 1,024 probes with a worst-case binary search of eleven probes. What is the smallest whole number of such queries that makes building the index cheaper? What if each scan needs only one probe?',
    'For q queries, compare 1,024q with 10,240 + 11q. Test the two integers on either side of the crossing.',
    [
      'The index saves 1,013 probes per query. To cover the setup cost, q must satisfy 1,013q > 10,240.',
      'Ten queries save 10,130 probes, which falls short. Eleven save 11,143, so the index first wins at eleven queries under this model.',
      'If every scan costs one probe, even a one-probe indexed search could only match the search cost. The setup remains an extra cost. The choice depends on the workload.',
    ],
  ],
} satisfies Investigation
