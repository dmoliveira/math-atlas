import type { Investigation } from './model.ts'

export default {
  introduction:
    'Two settings x and y should stay close to three and one. The design loss is L = (x − 3)² + (y − 1)², but the settings must add to six. Test a limit on x, find the cheapest design and compare a strict limit with a penalty for exceeding it.',
  stages: {
    objectives: {
      idea: 'The target (3, 1) would give zero loss, but its coordinates sum to four. Feasibility comes first. A design satisfying x + y = 6 has y = 6 − x. If x must also be at most three, the second coordinate has to be at least three.',
      decision: [
        'Which candidate should enter the comparison when the total is six and x ≤ 3?',
        [
          '(2.5, 3.5)',
          'The coordinates add to six and the first is below three. The loss can now be compared with losses of other feasible designs.',
        ],
        [
          '(3, 1)',
          'This has the smallest possible loss before constraints. It misses the required total by two.',
        ],
        [
          '(4, 2)',
          'The total is correct, but the first coordinate exceeds three. A low loss cannot make a forbidden design feasible.',
        ],
      ],
      task: [
        'Compare feasible designs',
        'With L = (x − 3)² + (y − 1)², compare the feasible designs (2.5, 3.5) and (3, 3). How much larger is the first design’s loss?',
        'Compute both squared deviations at each design before subtracting the losses.',
        [
          'At (2.5, 3.5) the deviations are −0.5 and 2.5. Their squared sum is 0.25 + 6.25 = 6.5.',
          'At (3, 3) the loss is 0² + 2² = 4. The first design costs 6.5 − 4 = 2.5 more.',
          'Moving half a unit from the second setting to the first brings both settings closer to their targets. A further move in this direction would violate the cap.',
        ],
        2.5,
      ],
    },
    convexity: {
      idea: 'Drop the cap for this comparison. Along x + y = 6 the loss is F(x) = (x − 3)² + (5 − x)². Completing the square gives 2(x − 4)² + 2. For any two distinct inputs the chord joining the two points on the graph sits strictly above the curve between them.',
      decision: [
        'What can you infer from a mixture of two distinct designs satisfying x + y = 6?',
        [
          'The mixture is feasible and its loss is below the weighted average',
          'The sum constraint is linear and the squared loss is strictly convex. Use positive weights adding to one.',
        ],
        [
          'The mixture always beats the better of the two designs',
          'Mixing the optimum with any other design moves it away from the minimum. Convexity compares the mixture with an average of losses.',
        ],
        [
          'The loss of the midpoint equals the midpoint of the losses',
          'That equality would hold for a linear objective. The square term bends the graph below the chord.',
        ],
      ],
      task: [
        'Measure the gap to a chord',
        'On x + y = 6 with no cap, use L = (x − 3)² + (y − 1)². By how much does the average loss at (1, 5) and (5, 1) exceed the loss of their midpoint?',
        'Average the two losses separately from averaging the two coordinates.',
        [
          'The two losses are (−2)² + 4² = 20 and 2² + 0² = 4. Their average is 12.',
          'The midpoint is (3, 3) and its loss is four. The gap between the chord and the curve is 12 − 4 = 8.',
          'The midpoint ties the better endpoint. This illustrates why strict convexity guarantees improvement over the average but need not improve on both endpoints.',
        ],
        8,
      ],
    },
    hessian: {
      idea: 'Consider a penalty for missing the total. The augmented objective A = L + (x + y − 6)² has second derivatives Aₓₓ = Aᵧᵧ = 4 and Aₓᵧ = Aᵧₓ = 2. The mixed terms couple the two settings. Changing them together curves the loss more sharply than transferring one unit between them.',
      decision: [
        'Which direction leaves the added penalty unchanged?',
        [
          'Increase x and decrease y by the same amount',
          'The sum stays fixed, so the penalty stays at its original value for the whole move.',
        ],
        [
          'Increase both settings by the same amount',
          'The sum changes by twice the increment. Its squared deviation curves upwards along this direction.',
        ],
        [
          'Move only the first setting',
          'The change in x directly changes the sum. Keeping y fixed does not protect the total.',
        ],
      ],
      task: [
        'Measure curvature in a shared direction',
        'For A = (x − 3)² + (y − 1)² + (x + y − 6)², find the second derivative along the unit direction v = (1, 1)/√2. Use distance along v as the variable.',
        'Apply the Hessian to v. Each row of the Hessian has entries four and two in some order.',
        [
          'The Hessian has rows (4, 2) and (2, 4). Multiplication by v gives (6, 6)/√2 = 6v.',
          'The directional second derivative is v · (6v) = 6 since v has length one.',
          'For a distance t along v, the change in the total is √2 t. The added square contributes 2t² to the quadratic term and the original loss contributes t². Differentiating 3t² twice also gives six.',
        ],
        6,
      ],
    },
    descent: {
      idea: 'On the line x + y = 6, use x alone and keep y = 6 − x. The slope of F = 2(x − 4)² + 2 is 4(x − 4). A step of size η gives the new displacement from four as (1 − 4η)(x − 4). This predicts the entire sequence.',
      decision: [
        'What does the step size η = 3/8 do to the error in x?',
        [
          'It changes the sign and halves the magnitude',
          'The multiplier is 1 − 4 × 3/8 = −1/2. The iterates alternate around four while converging.',
        ],
        [
          'It sends every starting point directly to four',
          'A zero multiplier would require η = 1/4. Here the step crosses the minimum instead of landing on it.',
        ],
        [
          'It makes the loss grow on every step',
          'The displacement changes sign, but its square shrinks to one quarter. The excess loss also shrinks to one quarter.',
        ],
      ],
      task: [
        'Follow two descent steps',
        'Start at x = 2 and take two gradient descent steps of size 3/8 on F(x) = 2(x − 4)² + 2. What is the resulting x?',
        'At each step subtract (3/8) × 4(x − 4) from the current value of x.',
        [
          'The first slope is −8, giving x = 2 − (3/8)(−8) = 5. This crosses the minimiser at four.',
          'The next slope is four, giving x = 5 − (3/8) × 4 = 3.5.',
          'The original displacement was −2. Two multiplications by −1/2 leave −0.5. The corresponding design is (3.5, 2.5), still on the required line.',
        ],
        3.5,
      ],
    },
    multipliers: {
      idea: 'Let the total be b and use L + λ(x + y − b). The stationarity equations give x = 3 − λ/2 and y = 1 − λ/2. Adding them gives λ = 4 − b. The optimal loss is (b − 4)²/2. Its derivative with respect to b is −λ under this sign convention.',
      decision: [
        'At b = 6, how should the multiplier λ = −2 be interpreted?',
        [
          'The optimal loss initially rises by about two per unit of extra total',
          'The constraint enters as x + y − b, so the sensitivity of the loss is −λ. This is a local rate.',
        ],
        [
          'Each extra unit reduces the optimal loss by exactly two',
          'The total already exceeds the preferred sum of four. Increasing it pushes the closest design farther from the target.',
        ],
        [
          'Increasing the total always costs exactly two per unit',
          'The derivative b − 4 changes with b. The multiplier at six gives a slope. To find the change over a finite interval, compare the two optimal losses.',
        ],
      ],
      task: [
        'Price a larger total',
        'With no cap, minimise L = (x − 3)² + (y − 1)² subject to x + y = b. By how much does the minimum loss increase when b rises from six to 6.5?',
        'Compare the two values of (b − 4)²/2. The multiplier predicts only the first-order change.',
        [
          'At b = 6 the minimum is 2²/2 = 2. At 6.5 the two coordinates each exceed their targets by 1.25.',
          'The new minimum is 2 × 1.25² = 3.125. The increase is 3.125 − 2 = 1.125.',
          'The local estimate at six is 2 × 0.5 = 1. The extra 0.125 is the quadratic term 0.5²/2, which the linear estimate leaves out.',
        ],
        1.125,
      ],
    },
    regularisation: {
      idea: 'Return to x + y = 6. Replace the strict cap by a penalty γ(x − 3)² for moving away from the preferred first setting. A larger weight favours values near three. The original loss and the penalty now pull the optimum in different directions.',
      decision: [
        'What does a finite positive weight on (x − 3)² do to the best x?',
        [
          'It moves x towards three while leaving it above three',
          'At three the penalty has zero slope but the original loss still falls as x increases. The optimum moves into the interval between three and four.',
        ],
        [
          'It enforces x ≤ 3 exactly',
          'The new objective allows any x. A small step above three can lower the original loss more than it raises the penalty.',
        ],
        [
          'It leaves x at four for every positive weight',
          'At four the original slope is zero. The penalty has positive slope there, so moving left reduces the combined objective.',
        ],
      ],
      task: [
        'Choose a compromise',
        'With y = 6 − x, minimise 2(x − 4)² + 2 + 6(x − 3)². What value of x minimises the penalised objective?',
        'Set the derivative 4(x − 4) + 12(x − 3) equal to zero.',
        [
          'Combining the two slopes gives 16x − 52. It vanishes at x = 52/16 = 3.25.',
          'The second derivative is 16, so this is the unique minimum. The corresponding y is 2.75.',
          'The unpenalised loss is 3.125. Adding 6 × 0.25² gives 3.5, below the value of four at x = 3. The penalty still allows a small violation of the cap.',
        ],
        3.25,
      ],
    },
  },
  conclusion: [
    'Can a penalty enforce the cap?',
    'Keep x + y = 6. Charge a price p per unit above the cap, adding p max(0, x − 3) to 2(x − 4)² + 2. Find the smallest nonnegative price that makes the optimum satisfy x ≤ 3. Explain why a finite squared penalty on the excess behaves differently.',
    'Look at the slopes immediately to the left and right of three. A minimum at the boundary needs a nonpositive left slope and a nonnegative right slope.',
    [
      'For x ≤ 3 the original loss decreases towards three. For x = 3 + d with d > 0 the priced loss is 4 + (p − 4)d + 2d².',
      'At p = 4 or above every positive d raises the loss. For p < 4 a sufficiently small positive d lowers it. The smallest price is four, and the design is (3, 3).',
      'With a squared charge γd² the change above three is −4d + (2 + γ)d². For any finite γ ≥ 0 this is negative for small enough positive d. The linear charge can enforce the cap because it changes the right-hand slope at the boundary.',
    ],
  ],
} satisfies Investigation
