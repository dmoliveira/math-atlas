import { task } from './task.ts'
export const computing = {
  // Logic
  booleans: task(
    'Switch on exactly one input so OR and XOR agree on true while AND remains false.',
    [1, 2],
    'Read each row that has a single true input. Does the order of the inputs matter?',
    'Either mixed row works. Inclusive OR needs at least one true input. Exclusive OR needs exactly one. AND needs both, so it stays false.',
  ),
  implications: task(
    'Find a row where P ⇒ Q holds but its converse Q ⇒ P fails.',
    1,
    'A failed implication starts with true and ends with false. Apply that test to the converse first.',
    'Take P false and Q true. The original implication makes no demand when P is false. The converse has a true premise and a false conclusion.',
  ),
  sets: task(
    'Move the overlap so every member of the smaller set is also a member of the larger set.',
    5,
    'The union should be exactly as large as the larger set.',
    'All five members of B must appear in A. The overlap is 5 and the union has 7 + 5 − 5 = 7 members.',
  ),
  'direct-proof': task(
    'Choose the first odd collection so the two collections together can form exactly ten pairs.',
    6,
    'Ten pairs need 20 objects. The second collection supplies seven.',
    'The first collection must hold 13 objects, so 2k + 1 = 13 gives k = 6. The two unpaired objects join to make the final pair.',
  ),
  induction: task(
    'Build a staircase using exactly 36 cells. Check your answer by fitting a second copy beside it.',
    8,
    'Two copies fill a rectangle whose side lengths are consecutive integers. Find the factors of 72.',
    'A rectangle of 8 by 9 has 72 cells. One staircase has half of them, so eight rows give 36.',
  ),
  invariants: task(
    'Stop just after the running total first becomes larger than the sum still waiting to be processed.',
    6,
    'The two quantities always add to 31. The running total must cross 15.5.',
    'After five entries the sums are 14 and 17. The next entry transfers 9, making them 23 and 8. The total remains 31.',
  ),
  // Graphs
  counting: task(
    'Make exactly twenty distinct two-symbol codes without changing the second alphabet.',
    5,
    'Each choice of the first symbol can start the same number of codes.',
    'There are four endings for each beginning. Five choices at the first step produce 5 × 4 = 20 codes.',
  ),
  combinations: task(
    'Seat enough people for exactly 21 different handshakes if each pair shakes hands only once.',
    7,
    'Count ordered greetings first. A handshake appears once from each participant’s point of view.',
    'Seven people each have six possible partners. Dividing 42 ordered greetings by two gives 21 distinct handshakes.',
  ),
  degree: task(
    'Build a complete graph with degree five at every vertex. Check that the sum of the degrees counts 15 edges twice.',
    6,
    'Each vertex is connected to every other vertex, with no edge back to itself.',
    'A vertex needs five others, so six vertices are required. The degree sum is 6 × 5 = 30 and the edge count is 15.',
  ),
  trees: task(
    'Grow the tree until exactly three vertices remain isolated outside it.',
    4,
    'There are seven vertices in the full diagram. Count the connected group separately from the isolated ones.',
    'Four vertices belong to the tree, which uses three edges. Together the tree and the three isolated vertices give four connected components.',
  ),
  'breadth-first': task(
    'Select the earliest layer containing a vertex reached by two different shortest routes from A.',
    3,
    'Track the layer before G. Which two vertices have edges to the same next vertex?',
    'The routes A–B–E–G and A–C–F–G both require three hops. Earlier vertices have only one shortest route in this graph.',
  ),
  'shortest-paths': task(
    'Make the one-edge and two-edge routes from A to C equally cheap.',
    6,
    'Add the costs on the detour before setting the direct edge.',
    'The detour costs 6. At a direct cost of 6 both routes are shortest, despite using different numbers of edges.',
  ),
  // Algorithms
  'cost-models': task(
    'Make the final row account for exactly one quarter of all visits.',
    7,
    'A loop with n rows has n visits in its last row and n(n + 1)/2 overall. Divide to get the share.',
    'The fraction is 2/(n + 1). Setting this to 1/4 gives n = 7. Seven of the 28 visits are in the final row.',
  ),
  asymptotics: task(
    'Find the smallest positive input for which the quadratic cost is strictly larger than the linear cost.',
    21,
    'First find equality. The required input is the next integer after the crossover.',
    'For n > 0, dividing n² > 20n by n gives n > 20. At 21 the costs are 441 and 420.',
  ),
  'binary-search': task(
    'Stop when exactly three candidates remain and the next comparison will discard two of them.',
    2,
    'Follow the comparisons with 15 and then 23. Remember that both endpoint indices are included.',
    'The active indices are 8, 9 and 10. The middle value 19 is below 21, so indices 8 and 9 can both be removed.',
  ),
  recurrences: task(
    'Unfold the tree until there are eight blocks on the lowest visible row.',
    3,
    'The initial row has one block. Count how many doublings take it to eight.',
    'At the third split the lowest row has 2³ = 8 blocks of size 2. Each visible row contributes 16 units, giving 64 in four rows.',
  ),
  amortised: task(
    'Find the first append that triggers a copy of four existing entries.',
    5,
    'Capacity doubles only when the next write would overflow the current array.',
    'The fourth append fills four slots. The fifth copies them to a new array of size 8. The first five writes and 1 + 2 + 4 copies cost 12 altogether.',
  ),
  'dynamic-programming': task(
    'Stop with just the destination left to fill. Use its two neighbours to predict the final route count.',
    19,
    'The grid has four rows of five cells. The last cell receives contributions from above and from the left.',
    'After 19 cells the last computed count is 20. The destination also receives 15 routes from above, giving 35 paths.',
  ),
  // Numerical computation
  errors: task(
    'Keep the one-centimetre error but make it exactly 5% of the reference size.',
    20,
    'One part in twenty is five parts in a hundred.',
    'The relative error is 1/20 = 0.05 when the reference is 20 cm. Changing the reference rescales the percentage without changing the absolute error.',
  ),
  bisection: task(
    'Use the fewest halvings needed to trap the root in an interval narrower than 0.02.',
    6,
    'The initial width is one. A width below 1/50 needs a denominator greater than 50.',
    'Five halvings leave 1/32 = 0.03125. The sixth reduces this to 1/64 = 0.015625. No knowledge of the exact root is needed for this bound.',
  ),
  newton: task(
    'Find either starting guess whose tangent crosses the axis at exactly 1.5.',
    [1, 2],
    'The next guess is the average of x and 2/x. Look for two positive numbers with sum 3 and product 2.',
    'Solving x + 2/x = 3 gives (x − 1)(x − 2) = 0. Starting at either 1 or 2 yields the same next guess, 1.5.',
  ),
  interpolation: task(
    'Choose a blend that estimates 10 between measurements 4 and 12.',
    0.75,
    'The target lies six units above the lower measurement. What fraction of the full rise is that?',
    'The fraction is (10 − 4)/(12 − 4) = 3/4. Applying it to the input interval from 1 to 5 puts the estimate at x = 4.',
  ),
  differences: task(
    'Choose the largest step for which the central estimate is at most 0.04 above the exact slope of 3.',
    0.2,
    'For this cubic the central estimate is exactly 3 + h². Compare the square of the step with 0.04.',
    'The largest positive step is √0.04 = 0.2. The central slope is 3.04, while the forward slope still includes the extra 3h and is 3.64.',
  ),
  trapezoids: task(
    'Use the fewest panels that put the estimate within 0.1 of the exact area 9.',
    7,
    'For this quadratic, doubling the panel count divides the error by four. Try counts near the square root of 45.',
    'The excess is 4.5/n². Six panels leave 0.125 while seven leave about 0.092. The first acceptable count is seven.',
  ),
}
