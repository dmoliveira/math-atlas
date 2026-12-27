import type { Investigation } from './model.ts'

export default {
  introduction:
    'A visitor needs a valid pass and either an escort or a training record. A drill overrides all permissions. Turn that rule into a Boolean expression, audit a proposed shortcut and prove that a program counts the decisions correctly.',
  stages: {
    booleans: {
      idea: 'Let P mean a valid pass, E an escort, T a training record and D a drill. Use inclusive OR for the two qualifications. A visitor can have both. The pass and the absence of a drill are required in every permitted case. Parentheses show which tests belong together.',
      decision: [
        'Which expression permits exactly the visitors described by the rule?',
        [
          'P AND (E OR T) AND NOT D',
          'The group E OR T is true if at least one qualification is present. Both remaining conditions must also hold.',
        ],
        [
          '(P AND E) OR (T AND NOT D)',
          'This would let a trained visitor enter without a pass. An escorted visitor with a pass could also bypass a drill.',
        ],
        [
          'P AND E AND T AND NOT D',
          'This requires both qualifications. A visitor with a valid pass and only one qualification should also be admitted outside a drill.',
        ],
      ],
      task: [
        'Count the refusals',
        'For four Boolean inputs P, E, T and D, how many of the 16 assignments are refused by P AND (E OR T) AND NOT D?',
        'A drill refuses eight assignments. Among the remaining eight, count the ones with a pass and at least one qualification.',
        [
          'Eight assignments have D true. Four further assignments have D false and P false.',
          'Of the four with D false and P true, only E = T = false is refused.',
          'The disjoint cases give 8 + 4 + 1 = 13 refusals. The three remaining assignments are the permitted ones.',
        ],
        13,
      ],
    },
    implications: {
      idea: 'The claim “every admitted visitor has a valid pass” is an implication. Its premise is admission and its conclusion is a valid pass. The contrapositive says that lacking a pass rules out admission. The converse would grant entry to everyone with a pass, including people with neither qualification.',
      decision: [
        'Which statement is equivalent to “if admitted, then the visitor has a pass”?',
        [
          'If there is no pass, entry is refused',
          'This negates both conditions and reverses their order. It is the contrapositive.',
        ],
        [
          'If the visitor has a pass, entry is granted',
          'A pass is necessary. Someone without qualifications supplies a counterexample to this converse.',
        ],
        [
          'If entry is refused, the visitor has no pass',
          'A visitor with a pass can still be refused during a drill. This inverts both conditions without reversing them.',
        ],
      ],
      task: [
        'Audit a stronger claim',
        'How many of the 16 assignments contradict the statement “every admitted visitor has training” under the original rule?',
        'Look for an admitted visitor with T false. The other three inputs are then forced.',
        [
          'A counterexample needs P true and D false. With T false, the only remaining way to qualify is E true.',
          'Exactly one assignment works, (P, E, T, D) = (1, 1, 0, 0).',
          'The other two admitted cases both include training. Counting all untrained visitors would also include people who never entered.',
        ],
        1,
      ],
    },
    sets: {
      idea: 'For a group of forty visitors with passes, let E and T now denote the sets of escorted and trained visitors. Some visitors belong to both. Combine the groups with a union and subtract the overlap once. Then remove anyone who arrives during a drill from the qualified group.',
      decision: [
        'There are 24 escorted and 15 trained visitors, including nine with both. Which count gives the number with at least one qualification?',
        [
          '24 + 15 − 9',
          'The two membership counts include the nine shared visitors twice. Subtract one copy.',
        ],
        ['24 + 15', 'This counts memberships. People in both sets would occupy two places in the total.'],
        [
          '24 + 15 − 18',
          'This removes both copies of the overlap. Visitors with both qualifications are eligible too.',
        ],
      ],
      task: [
        'Account for a drill',
        'All 40 visitors have passes. Of them, 24 have escorts, 15 have training and nine have both. Five of the qualified visitors arrive during a drill. How many visitors can enter?',
        'Count the union first, then remove the five affected members of that union.',
        [
          'There are 24 − 9 = 15 with an escort alone, 15 − 9 = 6 with training alone and nine with both.',
          'The qualified group contains 15 + 6 + 9 = 30 people. Removing five gives 25 admitted visitors.',
          'Ten visitors lack both qualifications. With the five affected by the drill, this accounts for the remaining fifteen refusals.',
        ],
        25,
      ],
    },
    'direct-proof': {
      idea: 'A developer proposes the expanded rule (P AND E AND NOT D) OR (P AND T AND NOT D). To prove it equivalent, start with an arbitrary admitted visitor. The visitor has a pass, faces no drill and qualifies in at least one way. Either qualification activates a branch of the expanded rule. Each branch also implies the original rule.',
      decision: [
        'If the visitor satisfies the second branch, which facts follow directly?',
        [
          'P and T are true and D is false',
          'The second branch contains all three conditions. It leaves the escort input free.',
        ],
        [
          'Only T must be true',
          'The second branch requires both a pass and the absence of a drill as well as training.',
        ],
        ['E must be false', 'The OR is inclusive. A trained visitor can also have an escort.'],
      ],
      task: [
        'Test a faulty simplification',
        'A faulty program uses (P AND E AND NOT D) OR (P AND T). How many of the sixteen input assignments would it admit during a drill?',
        'Set D true. Find what remains of the two branches.',
        [
          'With D true the first branch is always false. The second admits whenever P and T are true.',
          'The escort can be present or absent. Thus two assignments incorrectly permit entry.',
          'For example, (1, 0, 1, 1) is admitted by the faulty version and refused by the original. One counterexample suffices to disprove equivalence.',
        ],
        2,
      ],
    },
    induction: {
      idea: 'The lab adds optional logging switches that have no effect on access. Let aₖ be the number of permitted assignments with k extra switches. With none, a₀ = 3. Adding one switch extends every permitted row in two ways, so aₖ₊₁ = 2aₖ. This recurrence gives an induction proof of aₖ = 3 × 2ᵏ.',
      decision: [
        'Which argument proves the step from k to k + 1 optional switches?',
        [
          'Double the assumed number of permitted rows',
          'Each permitted row has exactly two extensions and neither extension changes the decision. Distinct rows have distinct extensions.',
        ],
        [
          'Add one permitted row',
          'A new switch extends every row. It does not merely add a single case.',
        ],
        [
          'Check one more example with two switches',
          'An example verifies one value. The induction step must work for arbitrary k.',
        ],
      ],
      task: [
        'Predict the expanded table',
        'Starting from three permitted rows out of sixteen, add three independent logging switches that never affect admission. How many rows now permit entry?',
        'Double the permit count once for each extra switch.',
        [
          'The base count is three. The successive counts are six, twelve and twenty-four.',
          'The formula gives 3 × 2³ = 24 permitted rows. The number of input rows grows to 16 × 2³ = 128.',
          'The permitted fraction stays 24/128 = 3/16. The added switches change the number of cases and leave the rule intact.',
        ],
        24,
      ],
    },
    invariants: {
      idea: 'A program scans a list of access requests. After i requests, let a be the number admitted and r the number refused. Every request receives exactly one decision, so a + r = i. Each loop iteration increases one count and i by one. The unprocessed count n − i falls to zero.',
      decision: [
        'Which invariant checks that every processed request contributes exactly one decision in total?',
        [
          'a + r = i',
          'The total number of decisions must equal the processed prefix length. This holds before the first request and after each update.',
        ],
        [
          'a + r = n',
          'The full length is reached only at termination. Initially both counters are zero.',
        ],
        ['a − r = i', 'A refusal would reduce the difference while increasing the number processed.'],
      ],
      task: [
        'Recover a missing counter',
        'A log of 50 requests is being processed. After 31 requests, 12 have been admitted. How many have been refused so far?',
        'Use the invariant for the prefix already processed.',
        [
          'The two counters total 31. The refusal count is 31 − 12 = 19.',
          'Nineteen requests remain unprocessed, which happens to equal the number refused. These two quantities have different roles.',
          'The invariant checks the total. To prove correct classification too, show that each counter equals the number of its own decisions in the processed prefix.',
        ],
        19,
      ],
    },
  },
  conclusion: [
    'Audit an emergency override',
    'An engineer changes the rule to (P AND (E OR T)) OR (E AND NOT D). Identify every kind of input where the new rule grants entry that the original refuses. Count those assignments and propose a correction that allows escorted entry without a pass only outside a drill.',
    'Separate cases with D true from those with D false. Then apply the no-drill condition to the entire new rule.',
    [
      'During a drill the first branch still admits anyone with a pass and at least one qualification. That adds three assignments.',
      'Outside a drill, the second branch permits visitors with no pass and an escort, whether trained or not. That adds two more. The proposed rule has five extra permits.',
      'A corrected rule is (E OR (P AND T)) AND NOT D. It keeps the original three permits and adds the two unpassed escorted cases. All eight drill assignments are refused.',
    ],
  ],
} satisfies Investigation
