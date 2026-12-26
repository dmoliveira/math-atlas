import { task } from './task.ts'
export const quantity = {
  // Numbers
  'place-value': task(
    'Move the 5 until two copies of its value make one whole.',
    3,
    'Look at the first two places to the right of the decimal point. Which gives half a unit?',
    'Five tenths is 0.5. Two groups of five tenths give ten tenths, exactly 1.',
  ),
  operations: task(
    'Make the bottom arrangement contain exactly four more items than the top one.',
    3,
    'Both rows have the same groups of three. Compare only the extra pairs.',
    'With three groups, the top gets a single pair and the bottom gets three pairs. The difference is two pairs, or 4 items.',
  ),
  'signed-numbers': task(
    'Start at −3 and travel five units to the right. Place the endpoint.',
    2,
    'The first three steps bring you to zero. How many steps remain?',
    'Two steps remain after reaching zero. The final position is +2 and the change is 2 − (−3) = 5.',
  ),
  fractions: task(
    'Subdivide the lower bar so exactly four small pieces are unshaded and the shaded length still equals two thirds.',
    4,
    'One of the three original sections is unshaded. Give every section the same number of pieces.',
    'Four pieces in each third make twelve altogether. Eight are shaded and four are blank, so 8/12 = 2/3.',
  ),
  ratios: task(
    'Use exactly 25 cups without changing the recipe. Make the two quantities differ by five cups.',
    5,
    'One batch contains two cups of one ingredient and three of the other.',
    'Five batches give 10 and 15 cups. Their sum is 25 and each batch contributed one extra cup of the second ingredient.',
  ),
  percentages: task(
    'Increase 100 and then decrease the result by the same percentage. Finish exactly nine below the starting value.',
    30,
    'The loss comes from applying the decrease to the extra amount too. Try a rate whose square is 0.09.',
    'A 30% increase brings 100 to 130. Now 30% of 130 is 39, so 91 remains. In general the two factors multiply to 1 − r².',
  ),
  // Algebra
  expressions: task(
    'Make the variable part of the rectangle three times as large as the fixed part.',
    6,
    'Both strips have height 3. Compare their widths instead of their areas.',
    'The fixed width is 2. A width of 6 makes the variable area 18, three times the fixed area of 6. Together they cover 24.',
  ),
  equations: task(
    'Level the balance without changing the two unit weights.',
    4,
    'Take the two fixed units out of the target of ten. Split the remainder equally.',
    'The two identical weights must share 8 units, so each weighs 4. Substitution gives 2 × 4 + 2 = 10.',
  ),
  inequalities: task(
    'Place both moving points exactly on the open boundaries. Do either of the strict comparisons hold?',
    1,
    'The upper boundary is where x stops being greater than one. Multiply that value by −2 for the lower line.',
    'At x = 1 the image is −2. Neither x > 1 nor −2x < −2 includes equality. Both boundary circles are open.',
  ),
  systems: task(
    'Move the intersection until its second coordinate is twice its first.',
    3,
    'The fixed line keeps y one unit above x. When can one extra unit also double x?',
    'Solving y = x + 1 and y = 2x gives x = 1 and y = 2. The moving line must therefore have total x + y = 3.',
  ),
  powers: task(
    'Find the factor that cancels two successive doublings.',
    -2,
    'Undo each doubling with one halving. The exponent can go below zero.',
    'The two doublings multiply by 4. Two halvings give 2⁻² = 1/4, bringing the product back to 1.',
  ),
  quadratics: task(
    'Shift the curve until its two roots lie exactly two units apart.',
    -1,
    'The axis of symmetry passes through x = 2. Place the roots equal distances on either side.',
    'The roots must be 1 and 3. At both points (x − 2)² is 1, so shifting down by one makes the height zero.',
  ),
  // Geometry
  angles: task(
    'Enlarge the original triangle until its area is nine times as large while its slope stays unchanged.',
    3,
    'Area uses both the base and the height. A common scale factor appears twice.',
    'Tripling each side changes the run from 3 to 9 and the rise from 2 to 6. The area multiplies by 3² = 9 while 6/9 still equals 2/3.',
  ),
  measurement: task(
    'Keep the area at nine square units and make the perimeter as small as possible.',
    0,
    'Look for a position where the two sloping sides match. Compare it with a small shift in either direction.',
    'At the midpoint both sides have length √18. Reflect one base endpoint across the horizontal line through the apex. The shortest broken path becomes a straight segment through this midpoint.',
  ),
  distance: task(
    'Set the vertical change so the direct route measures exactly 7.5 units.',
    4.5,
    'The horizontal distance is 6. Try a scaled copy of a 3–4–5 triangle.',
    'Multiplying 3, 4 and 5 by 1.5 gives 4.5, 6 and 7.5. The route along the sides measures 10.5, so the diagonal saves 3.',
  ),
  radians: task(
    'Choose a turn that would trace a 10 cm arc on a circle of radius 4 cm.',
    2.5,
    'How many lengths of the radius fit along that arc?',
    'Radians measure arc length divided by radius. The centimetres cancel, leaving 10/4 = 2.5 radians.',
  ),
  trigonometry: task(
    'Tilt the ladder until the height reached equals the distance of its foot from the wall.',
    45,
    'Compare rise and run. What tangent does a pair of equal legs give?',
    'The right triangle has equal legs, so its two acute angles are equal and sum to 90°. Both are 45° and each leg is about 3.54 m.',
  ),
  'unit-circle': task(
    'Move the point to the lower half of the circle where x is positive and x and y have equal magnitudes.',
    315,
    'Reflect the diagonal at 45° across the horizontal axis.',
    'The required point lies in the fourth quadrant, 45° short of a full turn. At 315° its coordinates are (√2/2, −√2/2).',
  ),
  // Functions
  mapping: task(
    'Find the other input with the same square as −2.',
    2,
    'Squaring multiplies two copies of a number. What happens if both signs change?',
    'Both 2 and −2 give 4. The positive input shows that two distinct inputs can have the same output.',
  ),
  slope: task(
    'Make the line descend half a unit for each unit travelled to the right.',
    -1,
    'Across a run of four units, a slope of −1/2 requires a fall of two units.',
    'The first height is 1. A drop of 2 makes the second height −1. The slope is (−1 − 1)/4 = −1/2.',
  ),
  transformations: task(
    'Move the new vertex halfway between x = −3 and the original vertex.',
    -1.5,
    'The dashed parabola has its lowest point at x = 0. Average the two horizontal positions.',
    'The midpoint is −1.5. Replacing x with x + 1.5 makes the square vanish there and moves the graph to the left.',
  ),
  composition: task(
    'Make the top output zero. The bottom output must stay negative.',
    -3,
    'On the top path, addition happens before doubling. Which value should enter the doubling step?',
    'Starting with −3 gives 2(−3 + 3) = 0 above. Reversing the order gives 2(−3) + 3 = −3 below.',
  ),
  exponentials: task(
    'Find the smallest available percentage that more than doubles the initial quantity after six steps.',
    15,
    'The starting amount is 10. Compare the final values for two neighbouring rates near 20 units.',
    'At 10% the total is 10 × 1.1⁶ ≈ 17.72. At 15% it reaches about 23.13. Every smaller setting gives less, so 15% is the first that works.',
  ),
  logarithms: task(
    'Find the greatest whole-number height whose base-two logarithm is strictly less than four.',
    15,
    'Start at the height for a logarithm of four and move down one whole unit.',
    'Two to the fourth power is 16. As the logarithm increases with height, 15 is the largest permitted integer below that boundary.',
  ),
}
