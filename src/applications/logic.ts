import { task, type ChapterTasks } from './task.ts'

export default {
  booleans: task(
    'Count the permits',
    'A simulated lab admits a visitor when pass AND (escort OR training) AND NOT drill is true. How many of the sixteen input rows permit entry?',
    'rows',
    3,
    'First decide which values of pass and drill could ever allow entry. Then list the escort and training pairs.',
    'Pass must be true and drill false. The remaining pairs are true and false, false and true, or both true. The inclusive OR therefore permits three rows.',
  ),
  implications: task(
    'Audit a promise',
    'A memo says that every admitted visitor has training. In a log, 12 visitors were admitted. Nine of those had training. Four other trained visitors were refused. How many records contradict the memo?',
    'records',
    3,
    'An implication fails only if its premise holds and its conclusion fails. Focus on admitted visitors.',
    'Subtract the 9 admitted and trained visitors from the 12 admitted. The remaining 3 contradict the claim. Refused visitors do not satisfy the premise.',
  ),
  sets: task(
    'Combine eligibility lists',
    'Everyone in a group has a valid pass and there is no drill. Of the group, 14 have escorts, 19 have training and 6 have both. How many have at least one of the two qualifications?',
    'visitors',
    27,
    'Sketch two overlapping circles. Adding the two list sizes counts the overlap twice.',
    'The union contains 14 + 19 − 6 = 27 visitors. Equivalently, there are 8 with only an escort, 13 with only training and 6 with both.',
  ),
  'direct-proof': task(
    'Challenge a proposed rule',
    'The intended rule requires a valid pass together with an escort or training. A proposed rule permits anyone with training, or anyone with both a pass and an escort. With no drill, how many assignments of the three Boolean inputs give different decisions?',
    'assignments',
    2,
    'First check whether the rules agree when the pass is valid. Then try training with no pass.',
    'With a valid pass the rules agree. Without a pass, only training can make the proposed rule true. The escort can be present or absent, giving two counterexamples.',
  ),
  induction: task(
    'Size the test table',
    'A tester enumerates every assignment of n Boolean inputs. It starts with one empty row for zero inputs and doubles the rows when an input is added. How many rows are needed for seven inputs?',
    'rows',
    2 ** 7,
    'Write a formula that gives one row at n = 0. Check that replacing n by n + 1 doubles it.',
    'The formula 2ⁿ starts at 1. Each old row yields a false copy and a true copy, giving 2 × 2ⁿ = 2ⁿ⁺¹. By induction the seven-input table has 128 rows.',
  ),
  invariants: task(
    'Check a log scanner',
    'A scanner has processed 17 access requests, reporting 9 permits and 8 refusals. It processes five more requests, including two permits. Every request gets exactly one decision. How many refusals should the scanner now report?',
    'refusals',
    11,
    'Preserve the equality between processed records and the sum of both decision counts.',
    'The scanner has processed 22 records and counted 11 permits. The invariant permits + refusals = processed forces 22 − 11 = 11 refusals. The batch also adds exactly three refusals.',
  ),
} satisfies ChapterTasks
