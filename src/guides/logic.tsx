import {
  type ChapterGuides,
  guide,
  frame,
  teal,
  blue,
  orange,
  ink,
  mist,
  jade,
  lilac,
  peach,
  ivory,
  ball,
  box,
  line,
  text,
  times,
  range,
} from './paper.tsx'
function table(labels: string[], rows: number[][], n: number) {
  const w = 478 / labels.length
  return (
    <>
      {times(labels.length, (i) => text(21 + w * (i + 0.5), 25, labels[i], teal, 17))}
      {times(rows.length, (i) => (
        <>
          {box(21, 48 + 44 * i, 478, 38, i === n ? '#ffe2bf' : '#e4eee7')}
          {times(labels.length, (j) =>
            text(21 + w * (j + 0.5), 68 + 44 * i, rows[i][j], i === n ? orange : ink, 20),
          )}
        </>
      ))}
    </>
  )
}
const inputs = ['False, false', 'False, true', 'True, false', 'True, true']
export default {
  booleans: guide(
    'Compare OR with exclusive OR',
    ['Inputs P and Q', 0, 3, 1, 3, inputs],
    (n) => {
      const a = n >> 1,
        b = n % 2
      return frame(
        table(
          ['P', 'Q', 'AND', 'OR', 'XOR'],
          range(4).map((i) => [
            i >> 1,
            i % 2,
            (i >> 1) & (i % 2),
            (i >> 1) | (i % 2),
            (i >> 1) ^ (i % 2),
          ]),
          n,
        ),
        'AND ' + (a & b) + ' · OR ' + (a | b) + ' · XOR ' + (a ^ b),
        n === 3
          ? 'When both inputs are true, OR accepts the pair and XOR rejects it.'
          : 'OR and XOR agree here. Test the row where both inputs are true.',
      )
    },
    'A Boolean statement has one of two truth values. We can use 1 for true and 0 for false. A truth table lists one row per assignment. With each new input every existing row splits into two possibilities.',
    'Read AND as requiring both conditions. Inclusive OR requires at least one. Exclusive OR requires exactly one. You can check a proposed equivalence by computing a column for each expression and looking for a mismatched row. Testing all rows supplies a proof for a finite Boolean expression.',
    'Everyday “or” sometimes implies a choice between alternatives. In logic, specify the exclusive version whenever the case with both conditions true must be excluded.',
    'A lamp is on if exactly one of two switches is on. Express the rule using AND, OR and NOT. Turn it into a second equivalent expression and verify both.',
    'One description lists the successful rows. Another starts by requiring at least one switch and then rules out both.',
    [
      'The successful rows are (1, 0) and (0, 1). This gives (P AND NOT Q) OR (NOT P AND Q).',
      'An alternative is (P OR Q) AND NOT (P AND Q). The first part rules out (0, 0), and the second rules out (1, 1).',
      'Both have outputs 0, 1, 1, 0 in the table order. They describe XOR for every possible input.',
    ],
  ),
  implications: guide(
    'Find the one broken promise',
    ['Inputs P and Q', 0, 3, 1, 2, inputs],
    (n) => {
      const a = n >> 1,
        b = n % 2
      return frame(
        table(
          ['P', 'Q', 'P ⇒ Q', 'Q ⇒ P', '¬Q ⇒ ¬P'],
          range(4).map((i) => [i >> 1, i % 2, Number(i !== 2), Number(i !== 1), Number(i !== 2)]),
          n,
        ),
        'P ⇒ Q is ' + (a && !b ? 'false' : 'true'),
        n === 2
          ? 'P holds and Q fails. This single row is enough to disprove the implication.'
          : 'The implication and its contrapositive always match. Compare the converse on the two middle rows.',
      )
    },
    'Read P ⇒ Q as a promise about the cases where P holds. “Every square has equal sides” makes a claim about squares. Finding a rectangle with unequal sides would not test the promise unless that rectangle were also a square.',
    'The only failure is a true premise paired with a false conclusion. Excluding that pair is equivalent to saying either P fails or Q holds. Swapping and negating the two statements gives the contrapositive, which excludes exactly the same pair.',
    'The converse Q ⇒ P asks a different question. Four equal sides can form a rhombus with oblique angles, so equality of sides alone cannot certify a square.',
    'Prove that an integer with an odd square must itself be odd. Then decide whether its converse holds. Give the reasoning in each direction.',
    'The contrapositive starts with an even integer. For the converse write an odd integer as 2k + 1.',
    [
      'Assume n is even. Then n = 2k and n² = 4k² = 2(2k²), which is even.',
      'This proves the contrapositive and thus the original claim. For the converse assume n = 2k + 1.',
      'Squaring gives 4k² + 4k + 1 = 2(2k² + 2k) + 1, an odd integer. Here both directions are true, each with its own justification.',
    ],
  ),
  sets: guide(
    'Count each member once',
    ['Shared members', 0, 5, 1, 3],
    (n) =>
      frame(
        <>
          {text(130, 27, 'A only', teal)}
          {text(260, 27, 'Both', ink)}
          {text(390, 27, 'B only', blue)}
          {times(3, (i) => (
            <>
              {box(72 + 130 * i, 55, 116, 135, [mist, '#ffdec5', '#e3e8ff'][i], 12)}
              {times([7 - n, n, 5 - n][i], (j) =>
                ball(
                  103 + i * 130 + (j % 3) * 27,
                  86 + 33 * Math.floor(j / 3),
                  10,
                  [teal, orange, blue][i],
                ),
              )}
              {text(130 + i * 130, 213, [7 - n, n, 5 - n][i], ink, 20)}
            </>
          ))}
        </>,
        '|A ∪ B| = 7 + 5 − ' + n + ' = ' + (12 - n),
        'The first set always contains seven members, the second five. The middle column belongs to both sets but enters the union only once.',
      ),
    'A set records membership. Writing the same element twice leaves the set unchanged. A union collects members belonging to either set, an intersection keeps those in both and a difference keeps members of the first that are absent from the second.',
    'Partition a union into three disjoint regions. Counting the two sets independently counts the shared region twice. Subtract that region exactly once. With three sets, pairwise corrections remove the triple intersection too often, so it must be added back once.',
    'A complement depends on the universe. “Students outside A” changes when the universe changes from one class to the entire school. State your universe before taking a complement.',
    'Among 50 students, 24 take A, 20 take B and 18 take C. Pairwise overlaps are 10, 8 and 7, including four in all three. How many take none? How many take exactly one?',
    'Use inclusion and exclusion to count the union. Subtract the triple group from each pairwise overlap to count exactly two.',
    [
      'The union has 24 + 20 + 18 − 10 − 8 − 7 + 4 = 41 students, leaving 9 outside.',
      'Exactly two courses account for (10 − 4) + (8 − 4) + (7 − 4) = 13 students.',
      'Of the 41 in the union, remove 13 with exactly two and four with all three. The remaining 24 take exactly one.',
    ],
  ),
  'direct-proof': guide(
    'Pair two odd collections',
    ['Size parameter k', 1, 7, 1, 3],
    (k) =>
      frame(
        <>
          {times(2, (i) => {
            const a = i ? 3 : k
            return (
              <>
                {text(24, 47 + 72 * i, 2 * a + 1, ink, 20, 'start')}
                {times(a, (j) => (
                  <>
                    {box(72 + j * 50, 25 + 72 * i, 44, 43, mist)}
                    {times(2, (l) => ball(85 + 18 * l + j * 50, 47 + 72 * i, 7, teal))}
                  </>
                ))}
                {ball(460, 47 + 72 * i, 10, orange)}
              </>
            )
          })}
          {box(439, 24, 42, 118, 'none', 11, orange)}
          {text(260, 194, 'One final pair from the two leftovers', ink, 19)}
        </>,
        2 * k + 1 + ' + 7 = 2 × ' + (k + 4),
        'Each row has pairs and one leftover. The two orange leftovers form one more pair, so the sum is even.',
      ),
    'To prove a statement for every member of a class, start with an arbitrary member and unpack its definition. An odd number has the form 2k + 1 for some integer k. The letter leaves every odd integer available.',
    'Take any two odd integers 2k + 1 and 2m + 1. Adding gives 2(k + m + 1). The quantity in brackets is an integer, so the sum meets the definition of even. The diagram illustrates positive cases. The algebra also covers negative odd numbers.',
    'Using 2k + 1 for both odd numbers forces them to be identical. Use separate names when the quantities are independent. A proof of twice an odd number covers only part of the claim.',
    'Show that the square of every odd integer leaves remainder 1 on division by 8. Does every integer of the form 8m + 1 have to be a square?',
    'Expand (2k + 1)² and examine the product of consecutive integers.',
    [
      'The square equals 4k(k + 1) + 1. One of the two consecutive integers k and k + 1 is even.',
      'Thus k(k + 1) = 2m for some integer m. The square is 8m + 1.',
      'The reverse fails. Take 17 = 8 × 2 + 1. It lies strictly between 4² and 5², so it cannot be an integer square.',
    ],
  ),
  induction: guide(
    'Add the next row of a staircase',
    ['Number of rows n', 1, 10, 1, 5],
    (n) => {
      const w = 174 / (n + 1)
      return frame(
        <>
          {times(n, (i) =>
            times(n + 1, (j) =>
              box(
                63 + j * w,
                28 + i * w,
                w - 1.3,
                w - 1.3,
                j <= i ? (i === n - 1 ? peach : jade) : lilac,
                2,
              ),
            ),
          )}
          {text(287, 65, '1 + … + ' + n, ink, 22, 'start')}
          {text(287, 111, '= ' + (n * (n + 1)) / 2, teal, 32, 'start')}
          {text(287, 163, 'Last row adds ' + n, orange, 17, 'start')}
        </>,
        '2 × ' + (n * (n + 1)) / 2 + ' = ' + n + ' × ' + (n + 1),
        'A reversed copy fills the purple region. Two staircases make one rectangle. The orange row is the step from the previous size.',
      )
    },
    'An induction proof needs a starting point and a rule for moving forward. Verify the statement at one. Then assume it holds at an arbitrary positive integer k and use only that assumption and known facts to prove the next case.',
    'For the sum 1 through k, the induction hypothesis gives k(k + 1)/2. Include k + 1 and factor to obtain (k + 1)(k + 2)/2. This is exactly the proposed expression with k replaced by k + 1. The starting case supplies the first link.',
    'An induction step alone can pass even for a false statement. The rule “if k is greater than 100 then k + 1 is greater than 100” does not prove that every positive integer exceeds 100.',
    'Prove by induction that the sum of the first n odd positive integers is n². Find a geometric interpretation of the induction step.',
    'The next odd number after 2k − 1 is 2k + 1. Draw a larger square around a k by k square.',
    [
      'Base case n = 1 gives 1 = 1². Assume the first k odd numbers sum to k².',
      'Adding the next term gives k² + 2k + 1 = (k + 1)². This proves the result for all positive integers.',
      'The new border consists of a row of k, a column of k and one corner square. Together they add exactly 2k + 1.',
    ],
  ),
  invariants: guide(
    'Preserve a total through a loop',
    ['Entries processed', 0, 8, 1, 3],
    (n) => {
      const values = [3, 1, 4, 1, 5, 9, 2, 6],
        sum = values.slice(0, n).reduce((a, b) => a + b, 0)
      return frame(
        <>
          {text(26, 29, 'Processed', teal, 18, 'start')}
          {text(494, 29, 'Remaining', blue, 18, 'end')}
          {times(8, (i) => (
            <>
              {box(28 + i * 59, 67, 52, 55, i < n ? teal : blue)}
              {text(54 + i * 59, 96, values[i], ivory, 22)}
            </>
          ))}
          {line(24 + n * 59, 54, 24 + n * 59, 140, orange, 3)}
          {text(260, 183, sum + ' + ' + (31 - sum) + ' = 31', ink, 28)}
        </>,
        'Running total ' + sum + ' · remaining ' + (31 - sum),
        (n === 0
          ? 'Before the first entry, the total is zero.'
          : n === 1
            ? 'The running total holds just the first entry.'
            : 'The running total is the sum of the first ' + n + ' entries.') +
          ' The orange boundary separates processed entries from the rest.',
      )
    },
    'A loop invariant is a statement that holds whenever execution reaches a chosen checkpoint. Here the accumulator equals the sum of entries strictly before the current index. This gives the variable a meaning at every stage.',
    'Prove it before the first pass, then assume it at the start of a pass and show the body restores it. At exit combine the invariant with the stopping condition. For a full sum the index equals the array length, leaving an empty suffix. A separate decreasing count of remaining entries proves termination.',
    'An invariant can be true and too weak. “The index is nonnegative” tells us almost nothing about the output. Choose a statement that connects the changing state to the required result.',
    'A loop starts at a = 0, b = 1 and repeatedly replaces (a, b) by (b, a + b) simultaneously. Express the pair after n passes in terms of the Fibonacci sequence F₀ = 0, F₁ = 1 and Fₙ₊₂ = Fₙ₊₁ + Fₙ. Prove your claim. What breaks if the two assignments execute in order using the new a?',
    'Define F₀ = 0, F₁ = 1 and Fₖ₊₂ = Fₖ + Fₖ₊₁. Relate both variables to the pass count.',
    [
      'Initially the pair is (F₀, F₁). Assume that after k passes it is (Fₖ, Fₖ₊₁).',
      'The simultaneous update gives (Fₖ₊₁, Fₖ + Fₖ₊₁) = (Fₖ₊₁, Fₖ₊₂). Therefore after n passes a = Fₙ.',
      'Sequentially writing a first makes the first result (1, 2) instead of (1, 1). The old value of a must be preserved.',
    ],
  ),
} satisfies ChapterGuides
