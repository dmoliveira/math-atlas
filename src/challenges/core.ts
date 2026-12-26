import { task } from './task.ts'
export const core = {
  // Derivatives
  limits: task(
    'Choose the largest distance for which both sampled heights are at most 0.05 away from 4.',
    0.05,
    'Compare each height with 4. The horizontal distances on the two sides are the same.',
    'A distance d gives heights 4 − d and 4 + d. At d = 0.05 they are 3.95 and 4.05. A larger step violates both bounds.',
  ),
  continuity: task(
    'Join the two pieces so a traveller approaching from either side reaches the same height at the join.',
    2,
    'Trace the fixed branch to its endpoint, then line up the other branch.',
    'Both one-sided limits are 2 and the point at the join has height 2. Those three values must agree for continuity.',
  ),
  'difference-quotient': task(
    'Approach from the left and make the secant slope exactly three quarters of the tangent slope.',
    -0.5,
    'The tangent slope is 2. Compute three quarters of that and compare it with 2 + h.',
    'The target is 1.5, so h must be −0.5. Using the points (0.5, 0.25) and (1, 1) gives 0.75/0.5 = 1.5.',
  ),
  'power-rule': task(
    'Place the point below the horizontal axis where the tangent slope is 3.',
    -1,
    'At opposite inputs a cubic has opposite heights and equal slopes.',
    'The derivative 3x² equals 3 at both −1 and 1. Only x = −1 has negative height, so it is the required point.',
  ),
  'chain-rule': task(
    'Make the final rate −12 while keeping the inner rate at 3.',
    -1,
    'The derivative of the outside square must be −4 before multiplication. Which inner value gives that?',
    'The inside value is 3x + 1. At x = −1 it is −2. Doubling that gives −4, and multiplying by the inner rate 3 gives −12.',
  ),
  extrema: task(
    'Find the shortest allowed interval on which the curve reaches its full peak of 9.',
    3,
    'Move the right boundary from left to right. Watch where the maximum stops increasing.',
    'The curve is 9 − (x − 3)². Only x = 3 can reach 9. An endpoint of 3 includes that point for the first time.',
  ),
  // Integrals
  riemann: task(
    'Use the fewest equal rectangles that leave less than 0.2 square units uncovered.',
    20,
    'Subtract the left sum from 8/3. Check the neighbouring counts on either side of the threshold.',
    'For n slices the missing area is 4/n − 4/(3n²), decreasing for n ≥ 1. With 19 slices the gap is about 0.207. With 20 it is about 0.197.',
  ),
  antiderivatives: task(
    'Pick the antiderivative that passes through (1, −1) while retaining slope 2 there.',
    -2,
    'Every member has the form x² + C. Substitute the required point.',
    'At x = 1 the height is 1 + C, so C = −2. The derivative of the constant vanishes and the slope at 1 stays 2.',
  ),
  'fundamental-theorem': task(
    'Accumulate some negative area, then exactly cancel it with positive area. Stop at the first return to zero.',
    4,
    'The rate changes sign at 2. Compare the triangles on the two sides of that crossing.',
    'The interval from 0 to 2 contributes −2. From 2 to 4 the reflected triangle contributes +2. The net area returns to zero even though the rate is now positive.',
  ),
  substitution: task(
    'Choose the original upper limit so the new interval in u runs from 1 to 2.',
    1,
    'The upper bound changes by the same rule as the variable, u = 1 + x².',
    'We need 1 + b² = 2. The permitted endpoint is b = 1. The transformed area is (2² − 1²)/2 = 1.5.',
  ),
  'geometric-series': task(
    'Take the fewest terms needed to cover more than 99% of the whole.',
    7,
    'After n terms the uncovered part is 1/2ⁿ. Compare the denominator with 100.',
    'Six terms leave 1/64, more than 1%. Seven leave 1/128, less than 1%. The covered fraction is 127/128.',
  ),
  taylor: task(
    'Use the lowest polynomial degree that approximates e at x = 1 with absolute error below 0.01.',
    4,
    'At x = 1 each extra term is a positive reciprocal factorial. Compare errors for successive degrees.',
    'Degree three gives 8/3, missing by about 0.0516. Including 1/24 gives 65/24 and reduces the error to about 0.00995.',
  ),
  // Linear algebra
  vectors: task(
    'Make the resultant point 45° below the positive horizontal axis.',
    -3,
    'At 45° the horizontal and vertical distances have equal magnitudes. Choose the sign for downward motion.',
    'The horizontal component is +3, so the other component is −3. The resultant (3, −3) has slope −1 and length 3√2.',
  ),
  'dot-product': task(
    'Set the angle so the dot product is negative and its magnitude is half the largest possible value.',
    120,
    'The lengths multiply to 6. Which obtuse angle has cosine −1/2?',
    'At 120° the projection of the length-2 arrow is −1. Multiplying by the other length gives a dot product of −3.',
  ),
  'matrix-products': task(
    'Choose the second coefficient so the output is a nonzero horizontal vector.',
    -0.5,
    'Add the vertical components of both columns after weighting them. They must cancel.',
    'The vertical component 1 + 2t vanishes at t = −0.5. The horizontal component is 2 − t = 2.5, so the output is (2.5, 0).',
  ),
  determinants: task(
    'Reverse the orientation while enclosing exactly 4.5 square units.',
    -1.5,
    'The base has length 3. Use area to get the magnitude of the height, then choose a sign.',
    'With h = −1.5 the determinant is 3 × (−1.5) = −4.5. Its sign records orientation while its absolute value gives the area.',
  ),
  elimination: task(
    'Instead of eliminating the first variable, remove the second one from the new row.',
    3,
    'The second entry starts at 3. Each copy of the first row subtracts one from it.',
    'Subtracting three copies gives [−1, 0, −1]. This row says −x = −1, so x = 1. The operation changed the right side too.',
  ),
  eigenvectors: task(
    'Keep the arrow on its original line while shrinking its length by half.',
    90,
    'One axis stretches and the other contracts. Test a vector with no horizontal component.',
    'The vertical unit vector (0, 1) maps to (0, 0.5). Its direction survives and its eigenvalue is 1/2.',
  ),
  // Probability
  'sample-spaces': task(
    'Choose a total with exactly four ordered pairs of dice that can produce it.',
    [5, 9],
    'Start at a corner of the grid and follow diagonals. The counts are symmetric about seven.',
    'The pairs for 5 are (1, 4), (2, 3), (3, 2) and (4, 1). Replacing both dice by seven minus their values gives four pairs for 9. Either total has probability 1/9.',
  ),
  conditional: task(
    'Keep exactly four scores in the sample space and make half of them even.',
    3,
    'Count from the highest score down. The minimum score itself is allowed.',
    'The eligible scores are 3, 4, 5 and 6. Two are even, giving 2/4. The probability matches the original 3/6 even though the group is smaller.',
  ),
  bayes: task(
    'Make a flagged item equally likely to be faulty or good.',
    100,
    'Compare 90% of the faulty items with 10% of the good ones. The two counts must match.',
    'Of 100 faulty items, 90 are flagged. Of 900 good items, 90 are flagged. Exactly half the 180 alerts identify faults.',
  ),
  expectation: task(
    'Make the game fair in expectation. Neither player should gain on average.',
    20,
    'A win gains 8 and a loss costs 2. How many losses does one win pay for?',
    'One win covers four losses, so a win probability of 1/5 balances the game. The mean is 0.2 × 8 − 0.8 × 2 = 0.',
  ),
  binomial: task(
    'Set the success probability so six independent trials give an average of 4.5 successes.',
    0.75,
    'The mean count is six times the chance on one trial. The mean need not be an integer.',
    'A chance of 4.5/6 = 0.75 gives the required mean. An individual run still produces a whole number from zero to six.',
  ),
  sampling: task(
    'Reduce the standard error to one quarter of the spread of one observation.',
    16,
    'Standard error decreases with the square root of sample size.',
    'The spread of one observation is 2. For a sample of 16 independent observations the standard error is 2/√16 = 0.5, exactly one quarter as large.',
  ),
}
