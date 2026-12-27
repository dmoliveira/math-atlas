import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  booleans: {
    goal: 'Translate a rule into Boolean operations, enumerate the possible inputs and use a truth table to test an equivalent expression.',
    recall: [
      'If two switches can each be on or off, how many different pairs of settings are possible?',
      'The first switch has two possible states. For each of them the second has two choices. This gives four ordered settings.',
    ],
    concept: [
      'Give each test a name',
      'A Boolean variable records the result of a yes-or-no test. For a download, let P mean the request is permitted and Q mean the file is ready. The expression P AND Q is true only when both conditions hold. P OR Q is true whenever at least one condition holds, including the case where both do.',
      'A truth table evaluates a rule on every possible assignment. To compare two rules, build a column for each and look for a row where the outputs differ. One such row disproves equivalence. If the columns agree on all assignments, the rules are equivalent for those inputs.',
    ],
    comparison: {
      caption: 'Compare a condition and its negation',
      columns: ['P, Q', 'P AND Q', 'NOT P OR NOT Q'],
      rows: [
        ['False, false', 'False', 'True'],
        ['False, true', 'False', 'True'],
        ['True, false', 'False', 'True'],
        ['True, true', 'True', 'False'],
      ],
      observation:
        'The last column reverses the middle one on every row. To fail the requirement that both conditions hold, it is enough for at least one condition to fail.',
    },
    example: {
      title: 'Simplify a search filter',
      problem:
        'A search shows a document if it is public or if it is public and recently edited. Let P mean public and R mean recently edited. Simplify the filter and check its behaviour.',
      steps: [
        [
          'Write the original rule',
          'Use parentheses to keep the pair of conditions together. The outside operation is inclusive OR.',
          tex`P\lor(P\land R)`,
        ],
        [
          'Consider a public document',
          'If P is true, the first part of the OR already succeeds. Whether R is true or false, the document appears.',
          tex`1\lor(1\land R)=1`,
        ],
        [
          'Consider a private document',
          'If P is false, both parts fail. The result is completely determined by P, so the filter simplifies to P.',
          tex`0\lor(0\land R)=0`,
        ],
      ],
      check:
        'A public old document still appears. A private recent document stays hidden. These two cases show why the extra condition has no influence on this filter.',
    },
    exercises: [
      [
        'Count truth-table rows',
        'How many assignments are possible for five independent Boolean inputs?',
        'Each added input doubles the rows.',
        ['There are two choices for each of five positions.', 'The product is 2⁵ = 32 assignments.'],
        32,
      ],
      [
        'Count accepted settings',
        'Three Boolean inputs P, Q and R control a lamp. It turns on when P AND (Q OR R) holds. How many of the eight settings light it?',
        'Fix P first. Then list the four choices for Q and R.',
        [
          'When P is false there are no accepted settings. When P is true, only the pair with both Q and R false is rejected.',
          'Three of the four remaining pairs light the lamp.',
        ],
        3,
      ],
      [
        'Find a separating input',
        'Are P OR (Q AND R) and (P OR Q) AND R equivalent? Give a row that settles the question.',
        'Set P true and choose R so the second expression fails.',
        [
          'Choose P true, Q false and R false. The first expression is true because P holds.',
          'The second expression requires R and is false. One disagreement is enough to disprove equivalence.',
        ],
      ],
    ],
    connection: [
      'implications',
      'An implication can be written as NOT P OR Q. A truth table makes the single failing case visible and helps you reason about a conditional claim.',
    ],
  },
  implications: {
    goal: 'Read an implication in the right direction, negate a quantified statement and identify a counterexample to its converse.',
    recall: [
      'If a list has three entries and the first is zero, is it true that every entry is zero?',
      'One entry is known to be zero. The list (0, 2, 3) fits that information and has two nonzero entries, so the universal claim need not hold.',
    ],
    concept: [
      'Track what is promised',
      'An implication says that whenever the premise P holds, the conclusion Q follows. It makes a promise about cases in which P is true. An input with P true and Q false breaks that promise. This is the exact form of a counterexample to an implication.',
      'A statement about every item fails if there is an item for which the statement fails. A statement about at least one item fails if every item misses the condition. To negate a claim with nested quantifiers, switch each quantifier and negate the property at the end.',
    ],
    comparison: {
      caption: 'Claims about a table of numbers',
      columns: ['Original claim', 'What disproves it', 'Quantifier in the negation'],
      rows: [
        ['Every entry is positive', 'One entry is zero or negative', 'There exists'],
        ['Some entry is positive', 'All entries are zero or negative', 'For every'],
        ['Every row has a zero', 'One row has no zero', 'There exists a row'],
      ],
      observation:
        'For the last row, a single nonzero entry is insufficient. You need one entire row whose entries are all nonzero.',
    },
    example: {
      title: 'Audit a rule about file sizes',
      problem:
        'A specification says every file larger than 10 MB is compressed. A log contains an uncompressed 12 MB file, a compressed 8 MB file and an uncompressed 6 MB file. Which record disproves the rule? What about its converse?',
      steps: [
        [
          'Identify the premise',
          'Write P for “larger than 10 MB” and Q for “compressed”. The original claim links these two tests in one direction.',
          tex`P\Rightarrow Q`,
        ],
        [
          'Find the failure',
          'The 12 MB file satisfies P and fails Q. Its record disproves the specification. The 6 MB file lies outside the promised cases.',
          tex`P\land\neg Q`,
        ],
        [
          'Test the converse',
          'The converse claims that every compressed file is larger than 10 MB. The compressed 8 MB file disproves this new claim.',
          tex`Q\Rightarrow P`,
        ],
      ],
      check:
        'The contrapositive says an uncompressed file has size at most 10 MB. The 12 MB record disproves that statement too, as it must for an equivalent rule.',
    },
    exercises: [
      [
        'Count failing cases',
        'How many rows of the four-row truth table for P and Q make P ⇒ Q false?',
        'Find the case where the premise holds and the conclusion fails.',
        [
          'The premise must be true for the promise to apply.',
          'Only the row P true and Q false breaks it, so the count is one.',
        ],
        1,
      ],
      [
        'Negate a claim',
        'Negate “every student submitted at least one solution”. State precisely what evidence would establish the negation.',
        'Choose a student and negate the claim about that student’s submissions.',
        [
          'The negation is “at least one student submitted no solutions”.',
          'A complete record showing one student with zero submissions suffices. Finding a missing solution from a student who submitted another would not suffice.',
        ],
      ],
      [
        'Compare two directions',
        'For integers, if n is divisible by six then it is divisible by three. Give the contrapositive and a counterexample to the converse.',
        'Use a multiple of three that is odd.',
        [
          'The contrapositive says that if three does not divide n, then six does not divide n. It follows because each multiple of six is a multiple of three.',
          'The converse would say that any multiple of three is a multiple of six. Nine is a counterexample.',
        ],
      ],
    ],
    connection: [
      'direct-proof',
      'Writing a claim as an implication helps you choose a proof. You can start with its premise, prove its contrapositive or test it with a counterexample.',
    ],
  },
  sets: {
    goal: 'Translate membership into set operations and count a union of overlapping sets without counting any element twice.',
    recall: [
      'Two lists have eight and six entries. Exactly three names appear in both lists. How many distinct names are there?',
      'Adding gives fourteen entries. The shared three appear twice, so remove one copy of each to get eleven distinct names.',
    ],
    concept: [
      'Split a union into disjoint regions',
      'The intersection A ∩ B contains the elements that lie in both sets. The union A ∪ B contains everything in either set. The difference A ∖ B keeps the elements of A outside B. You can split the union into A only, both, and B only. No element belongs to two of these regions.',
      'For three sets, an element in all three contributes three times to the individual counts and is removed three times by the pairwise corrections. Add back the triple intersection once. An element in exactly two sets is counted twice and removed once, so its final contribution is already one.',
    ],
    comparison: {
      caption: 'What inclusion and exclusion counts for each element',
      columns: ['Membership', 'Single counts minus pair counts', 'After adding triple overlap'],
      rows: [
        ['One set', '1 − 0 = 1', '1'],
        ['Two sets', '2 − 1 = 1', '1'],
        ['Three sets', '3 − 3 = 0', '1'],
      ],
      observation:
        'Every member of the union contributes exactly one to the final count. An element outside all three sets contributes zero throughout.',
    },
    example: {
      title: 'Count users who tried at least one tool',
      problem:
        'Of 60 users, 25 used a graph editor, 20 used a calculator and 18 used a simulator. The pairwise overlaps are 8, 7 and 6, each including the three people who used all three. How many tried at least one tool? How many tried exactly two?',
      steps: [
        [
          'Correct the union',
          'The individual counts sum to 63. Subtract the three pair counts and restore the triple overlap.',
          tex`|A\cup B\cup C|=63-(8+7+6)+3=45`,
        ],
        [
          'Remove the triple users from each pair',
          'The three people in all three groups contribute once to each pair count. Subtract three from each to get the three disjoint regions with exactly two tools.',
          tex`(8-3)+(7-3)+(6-3)=12`,
        ],
        [
          'Find the remaining groups',
          'Of the 45 users, twelve tried exactly two and three tried all three. The rest tried exactly one. Fifteen tried none.',
          tex`45-12-3=30`,
        ],
      ],
      check:
        'Count all tool uses from the final groups. Thirty users contribute one each, twelve contribute two each and three contribute three each. The total is 30 + 24 + 9 = 63.',
    },
    exercises: [
      [
        'Find the overlap',
        'Two sets contain 17 and 12 elements. Their union contains 23. How many elements belong to both?',
        'The individual counts exceed the union by the overlap.',
        [
          'The two individual counts total 29.',
          'Subtracting the union count gives 29 − 23 = 6 shared elements.',
        ],
        6,
      ],
      [
        'Count only one group',
        'In a class, 22 students use Python, 16 use JavaScript and nine use both. How many use exactly one of the languages?',
        'Subtract the overlap from each individual count.',
        [
          'There are 22 − 9 = 13 Python-only users and 16 − 9 = 7 JavaScript-only users.',
          'The two regions are disjoint, so 13 + 7 = 20 students use exactly one language.',
        ],
        20,
      ],
      [
        'Distinguish two differences',
        'Let A = {1, 2, 3} and B = {2, 3, 4}. Find A ∖ B and B ∖ A. Why can the order matter?',
        'Keep elements of the first named set that do not occur in the second.',
        [
          'Only one lies in A alone, so A ∖ B = {1}. Only four lies in B alone, so B ∖ A = {4}.',
          'The two operations start from different sets. Their union is the set of elements in exactly one of the two sets.',
        ],
      ],
    ],
    connection: [
      'sample-spaces',
      'Counting the union of two events leads to the same overlap correction. When outcomes are equally likely, dividing the count by the sample-space size gives the probability.',
    ],
  },
  'direct-proof': {
    goal: 'Turn a definition into an algebraic argument, justify the last step and use a counterexample to test a universal statement.',
    recall: [
      'Give examples of an even integer and a multiple of six. Can you find an integer that is both?',
      'Eight is even and eighteen is a multiple of six. Twelve is both even and a multiple of six, since it equals 2 × 6 and 6 × 2.',
    ],
    concept: [
      'Use arbitrary integers',
      'A universal statement must hold for every allowed input. To prove a claim about multiples of three, write an arbitrary one as 3k with k an integer. Every multiple of three has that form. A calculation from this representation applies to the whole class, including negative values and zero.',
      'To finish a divisibility proof, express the target as the divisor times an integer. Name the integer and explain why it is integral. To disprove a universal claim, choose one input meeting every assumption and show that the conclusion fails. Checking examples is a useful way to search for that input.',
    ],
    comparison: {
      caption: 'Evidence about the sum of two integers',
      columns: ['Claim', 'Test case', 'What this establishes'],
      rows: [
        ['Two even inputs sum to an even number', '4 + 8 = 12', 'One supporting case'],
        ['Two odd inputs sum to an odd number', '3 + 5 = 8', 'A counterexample'],
        ['All sums are positive', '−3 + 1 = −2', 'A counterexample'],
      ],
      observation:
        'A single supporting case cannot establish a universal claim. A single counterexample can settle a false one.',
    },
    example: {
      title: 'Prove a divisibility claim for consecutive integers',
      problem:
        'Show that the product of any two consecutive integers is even. Use an arbitrary integer and account for both possible parities.',
      steps: [
        [
          'Write the product',
          'Let n be any integer. Its successor is n + 1. The goal is to exhibit an integer m such that their product equals 2m.',
          tex`n(n+1)=2m`,
        ],
        [
          'Handle an even first factor',
          'If n is even, write n = 2k for an integer k. The other factor is then 2k + 1.',
          tex`n(n+1)=2[k(2k+1)]`,
        ],
        [
          'Handle an odd first factor',
          'If n is odd, write n = 2k + 1. Its successor equals 2(k + 1). The quantity in brackets is an integer in either case.',
          tex`n(n+1)=2[(2k+1)(k+1)]`,
        ],
      ],
      check:
        'Every integer is even or odd, so the two cases cover the domain. The proof also works for negative integers and for zero. For n = −3 the product is six.',
    },
    exercises: [
      [
        'Find an integer witness',
        'For n = 11, write n(n + 1) as 2m. What is m?',
        'Compute the product and divide it by two.',
        [
          'The consecutive integers are eleven and twelve. Their product is 132.',
          'The product equals 2 × 66, so m = 66.',
        ],
        66,
      ],
      [
        'Prove a closure property',
        'Prove that the sum of any two multiples of five is a multiple of five.',
        'Give the two integers separate names.',
        [
          'Write the two multiples as 5a and 5b for arbitrary integers a and b.',
          'Their sum is 5(a + b). Since a + b is an integer, this is a multiple of five.',
        ],
      ],
      [
        'Disprove a universal claim',
        'A student claims that if a product is divisible by four then one of its factors is divisible by four. Find a counterexample and explain why it qualifies.',
        'Try two factors that each contain exactly one factor of two.',
        [
          'Take two and six. The product is twelve, which equals 4 × 3.',
          'Neither two nor six is divisible by four. Both factors meet the premise together and the proposed conclusion fails.',
        ],
      ],
    ],
    connection: [
      'induction',
      'In an induction argument, the step from k to k + 1 is itself a direct proof. You use an arbitrary k and the assumption that the claim holds there.',
    ],
  },
  induction: {
    goal: 'Construct a proof by induction by establishing a base case and using one assumed case to derive the next.',
    recall: [
      'What do the first three partial sums of 2, 4, 6, 8, … equal?',
      'The first three totals are 2, 6 and 12. Each new total adds the next even number to the previous total.',
    ],
    concept: [
      'State exactly what the step assumes',
      'A claim about positive integers needs a starting point. Prove the first case directly. Then choose an arbitrary positive integer k and assume the statement at k. This temporary assumption is the induction hypothesis. Use it to derive the statement at k + 1.',
      'For a sum, the step works because the new total equals the previous total plus one new term. For a divisibility claim, find a way to express the next quantity using the previous one and a known multiple of the divisor. The base case and the step together reach every integer in the stated range.',
    ],
    comparison: {
      caption: 'The first n positive even numbers',
      columns: ['n', 'Sum', 'n(n + 1)'],
      rows: [
        ['1', '2', '1 × 2 = 2'],
        ['2', '2 + 4 = 6', '2 × 3 = 6'],
        ['3', '2 + 4 + 6 = 12', '3 × 4 = 12'],
      ],
      observation:
        'The table suggests a formula. An induction step explains why the pattern continues from any positive integer to the next one.',
    },
    example: {
      title: 'Prove a divisibility rule for powers',
      problem:
        'Show that 4ⁿ − 1 is divisible by three for every positive integer n. Use induction to connect one exponent to the next.',
      steps: [
        [
          'Check the first exponent',
          'For n = 1 the expression equals three. This supplies the starting case.',
          tex`4^1-1=3`,
        ],
        [
          'Assume the claim at k',
          'Let k be an arbitrary positive integer. The hypothesis says there is an integer m with the following property.',
          tex`4^k-1=3m`,
        ],
        [
          'Write the next quantity using the old one',
          'Multiply the old expression by four. Adding three gives the next expression. Substitute the hypothesis and factor out three.',
          tex`4^{k+1}-1=4(4^k-1)+3=3(4m+1)`,
        ],
      ],
      check:
        'The integer 4m + 1 proves the step. Starting at n = 1 therefore reaches every positive n. For n = 2 the expression equals 15, which is five groups of three.',
    },
    exercises: [
      [
        'Find the next term',
        'If the sum of the first k positive even integers is k(k + 1), what number must be added to reach the sum for k + 1 when k = 7?',
        'The next even number is twice the next index.',
        [
          'The next index is eight. Its even number is 2 × 8 = 16.',
          'Adding it to 7 × 8 = 56 gives 72, which equals 8 × 9.',
        ],
        16,
      ],
      [
        'Prove a sum',
        'Use induction to prove that 2 + 4 + … + 2n = n(n + 1) for all positive integers n.',
        'Add 2(k + 1) to the expression in the induction hypothesis.',
        [
          'At n = 1 both sides equal two. Assume the first k even numbers sum to k(k + 1).',
          'Adding the next term gives k(k + 1) + 2(k + 1) = (k + 1)(k + 2), the desired formula at k + 1. The base and step complete the proof.',
        ],
      ],
      [
        'Detect a missing base',
        'A proof asserts that every positive integer is greater than ten. It correctly shows that if k > 10 then k + 1 > 10. Where does the argument break?',
        'Check the claim at the first index.',
        [
          'The implication is valid. The statement at one is false because 1 ≤ 10.',
          'There is no starting case at one to trigger the step. Beginning at eleven would establish a different claim, valid for integers at least eleven.',
        ],
      ],
    ],
    connection: [
      'invariants',
      'A loop invariant is an induction claim about the state after a given number of iterations. The initial state and one execution of the loop body supply its two proof obligations.',
    ],
  },
  invariants: {
    goal: 'State a loop invariant, prove that an update preserves it and use a decreasing count to prove termination.',
    recall: [
      'An array has five cells. If a loop has processed exactly two cells, how many are still unprocessed?',
      'Three cells remain. The processed count and the remaining count add up to five at every stage.',
    ],
    concept: [
      'Describe the state whenever the guard is checked',
      'An invariant is a statement that holds before the first iteration and after every completed iteration. It can relate a changing variable to the portion of the input already processed. For a loop that counts positive entries, the count should equal the number of positive values in the processed prefix.',
      'To prove the result, combine the invariant with the condition that stops the loop. To prove termination, find a nonnegative integer that strictly decreases on each iteration that runs. In a forward scan of n items, the number of items remaining is n − i, where i counts the processed items.',
    ],
    comparison: {
      caption: 'Count positives in the array [3, −2, 5]',
      columns: ['Processed count i', 'Prefix already scanned', 'Positive count'],
      rows: [
        ['0', 'Empty', '0'],
        ['1', '[3]', '1'],
        ['2', '[3, −2]', '1'],
        ['3', '[3, −2, 5]', '2'],
      ],
      observation:
        'The count changes only when the next entry is positive. At every row it equals the number of positives in precisely the first i entries.',
    },
    example: {
      title: 'Prove a running maximum is correct',
      problem:
        'A nonempty array has n entries. Initialise m to the first entry and i to one. While i < n, replace m with the larger of m and the next entry, then increment i. Why does the loop return the maximum?',
      steps: [
        [
          'Establish the invariant',
          'At each guard check, m is the largest of the first i entries and 1 ≤ i ≤ n. Initially the prefix contains just the first entry, so the statement holds.',
        ],
        [
          'Preserve the invariant',
          'The unprocessed entry is aᵢ with zero-based indexing. Taking the larger of it and the current maximum gives the maximum of the enlarged prefix.',
          tex`m_{\mathrm{new}}=\max(m,a_i)`,
        ],
        [
          'Prove termination and the result',
          'The remaining count falls by one each time the guard is true. When it is false, the bound on i forces i = n. The prefix is now the whole array.',
          tex`n-(i+1)=(n-i)-1`,
        ],
      ],
      check:
        'For [−5, −2, −7] the successive maxima are −5, −2 and −2. Starting with the first entry also avoids incorrectly returning zero for a list of negatives.',
    },
    exercises: [
      [
        'Trace the state',
        'A loop counts positive values in [0, 4, −1, 2, 7]. What is the count just after the first four entries have been processed?',
        'Zero is neither positive nor negative.',
        [
          'The processed prefix is [0, 4, −1, 2]. The positive entries are four and two.',
          'The count is two. The final seven has yet to be processed.',
        ],
        2,
      ],
      [
        'Prove a counting loop',
        'A loop starts at i = 0 and c = 0. While i < n, it adds one to c if the next entry is zero, then increments i. Give an invariant and a termination argument.',
        'Describe c in terms of the first i elements.',
        [
          'At each guard check, 0 ≤ i ≤ n and c is the number of zeros among the first i entries. The empty prefix has none. Processing the next entry preserves this equality.',
          'The nonnegative number n − i drops by one on each pass. At exit i = n, so c counts all zeros.',
        ],
      ],
      [
        'Diagnose a faulty start',
        'A maximum-finding loop starts with m = 0 and scans the whole array. Give a failing input and explain why the invariant for the running maximum is broken.',
        'Choose a nonempty array containing only negative numbers.',
        [
          'For [−4, −1], the loop keeps zero throughout. The maximum should be −1.',
          'After the first entry, m should equal −4 if it represents the largest element of the prefix. Initialising to the first element for a nonempty array repairs the problem.',
        ],
      ],
    ],
    connection: [
      'binary-search',
      'A search loop preserves a claim about where a target can still occur. Its remaining search interval supplies the decreasing count that proves termination.',
    ],
  },
} satisfies ChapterText
