import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  objectives: {
    goal: 'Turn a resource allocation problem into variables, constraints and an objective, then justify an optimal design.',
    recall: [
      'Two jobs need three and four minutes. Can both run in a six-minute slot on one processor?',
      'They require seven minutes in sequence. The schedule exceeds the limit by one minute, so it is infeasible.',
    ],
    concept: [
      'Decide what can vary and what must hold',
      'A decision variable represents a quantity you can choose. A constraint restricts that choice. The feasible set contains all combinations satisfying every constraint simultaneously. The objective assigns a score to each feasible point, and the direction of optimisation tells you which scores are better.',
      'For a linear objective in two variables, the lines of equal score are parallel. Move such a line towards better scores until it last touches the feasible polygon. For a nonempty bounded polygon this happens at a vertex or along an edge. A requirement that quantities be whole numbers can change the answer.',
    ],
    comparison: {
      caption: 'A shared limit x + y ≤ 6 and a separate limit x ≤ 4, with x, y ≥ 0',
      columns: ['Design (x, y)', 'Feasible?', 'Score 3x + y'],
      rows: [
        ['(4, 2)', 'Yes, both limits tight', '14'],
        ['(3, 3)', 'Yes, total limit tight', '12'],
        ['(5, 1)', 'No, x exceeds four', '16'],
        ['(2, 1)', 'Yes, both limits slack', '7'],
      ],
      observation:
        'The largest score in the table belongs to an infeasible design. The two limits together give 3x + y = 2x + (x + y) ≤ 8 + 6, so 14 really is optimal.',
    },
    example: {
      title: 'Allocate two processing resources',
      problem:
        'Two workloads x and y can be split into fractions. They earn four and three credits per unit. Processing and memory budgets impose 2x + y ≤ 10 and x + 2y ≤ 8. Choose nonnegative workloads to maximise credits.',
      steps: [
        [
          'Find the joint limit',
          'At the intersection both resources are fully used. Double the first equality and subtract the second to eliminate y.',
          tex`3x=20-8=12,\qquad (x,y)=(4,2)`,
        ],
        [
          'Compare the corners',
          'The other corners lie on the axes. The origin earns zero, (5, 0) earns twenty and (0, 4) earns twelve. Evaluate the joint limit.',
          tex`4(4)+3(2)=22`,
        ],
        [
          'Prove the upper bound',
          'Take five thirds of the first resource limit and two thirds of the second. Their left sides add to the objective, so every feasible point satisfies this bound.',
          tex`4x+3y\le\frac53(10)+\frac23(8)=22`,
        ],
      ],
      check:
        'At (4, 2) the resources used are 8 + 2 = 10 and 4 + 4 = 8. The design attains the bound and neither budget is exceeded.',
    },
    exercises: [
      [
        'Measure spare capacity',
        'A plan uses 2x + 3y minutes of a 20-minute budget. How many minutes remain at (x, y) = (4, 3)?',
        'Subtract usage from the limit.',
        [
          'The plan uses 2 × 4 + 3 × 3 = 17 minutes.',
          'The unused capacity, or slack, is 20 − 17 = 3 minutes.',
        ],
        3,
      ],
      [
        'Allocate a budget',
        'Maximise 5x + 2y for x, y ≥ 0, x ≤ 3 and x + y ≤ 10. What is the maximum score?',
        'Rewrite the objective as 3x + 2(x + y).',
        [
          'The two limits give an upper bound of 3 × 3 + 2 × 10 = 29.',
          'At x = 3 and y = 7 both limits are tight. Substitution gives 5 × 3 + 2 × 7 = 29.',
        ],
        29,
      ],
      [
        'Enforce whole units',
        'Maximise 3x + 2y with 2x + y ≤ 5 and x + 2y ≤ 5. Compare nonnegative real workloads with nonnegative whole workloads.',
        'Add the constraints to bound x + y, then check the vertices and the possible whole values of x.',
        [
          'The real vertices are (0, 0), (5/2, 0), (0, 5/2) and (5/3, 5/3). The last gives the maximum 25/3.',
          'For x = 0, 1, 2 the largest allowed whole y is 2, 2, 1 respectively. The scores are 4, 7, 8. The best whole design is (2, 1).',
        ],
      ],
    ],
    connection: [
      'elimination',
      'Solving two tight resource limits uses the same row operations as solving a linear system. The signs and remaining limits decide whether the intersection is feasible.',
    ],
  },
  convexity: {
    goal: 'Test whether mixtures of feasible designs stay feasible, prove convexity from a curvature or slope condition and use it to certify an optimum.',
    recall: [
      'What is the mixture of 12 and 20 with one quarter of the weight on 20?',
      'The remaining weight is three quarters. The mixture is 3 × 12/4 + 20/4 = 14, closer to 12 because it gets more weight.',
    ],
    concept: [
      'Compare a mixture with a mixture of scores',
      'A set is convex when the entire segment between any two allowed points stays inside it. A function on that set is convex when its value at each mixture is at most the same mixture of the endpoint values. In one dimension, a nondecreasing slope gives this property. The slope may jump upwards at a corner.',
      'For a differentiable convex function, the tangent line lies below or on the graph. A horizontal tangent therefore gives a global minimum. With a constraint, a minimum can occur at an endpoint even with a nonzero slope. Check the feasible directions there.',
    ],
    comparison: {
      caption: 'Four functions on the real line, tested at −2 and 2',
      columns: ['Function', 'Average of endpoint values', 'Value at their midpoint'],
      rows: [
        ['x²', '4', '0'],
        ['|x|', '2', '0'],
        ['3x + 1', '1', '1'],
        ['−x²', '−4', '0'],
      ],
      observation:
        'The last row violates the inequality, so one pair rules out convexity. The other rows pass this check. The absolute value has a corner, yet its slope increases from −1 to 1.',
    },
    example: {
      title: 'Find the best feasible calibration',
      problem:
        'A calibration loss is f(x) = x² − 6x + 10. Its adjustable setting must lie in [0, 2]. Use convexity to find the minimum without searching a grid.',
      steps: [
        [
          'Check the shape',
          'The second derivative is positive everywhere. The slope increases as the setting increases.',
          tex`f'(x)=2x-6,\qquad f''(x)=2`,
        ],
        [
          'Examine the feasible interval',
          'The unconstrained optimum is at three. On the allowed interval the largest slope is the slope at two, which is still negative.',
          tex`f'(x)\le f'(2)=-2`,
        ],
        [
          'Use the endpoint',
          'Moving to the right decreases the loss throughout the interval. The largest allowed setting is therefore the unique minimiser.',
          tex`f(2)=4-12+10=2`,
        ],
      ],
      check:
        'Complete the square to get (x − 3)² + 1. Every allowed x is at least one unit from three, and only x = 2 is exactly one unit away.',
    },
    exercises: [
      [
        'Compare a chord',
        'For f(x) = x², take weights 3/4 at x = 0 and 1/4 at x = 8. How far above the function is the chord at the weighted point?',
        'Compute the weighted value and the value at the weighted input separately.',
        [
          'The input is 2 and f(2) = 4. The weighted endpoint values give 0 × 3/4 + 64 × 1/4 = 16.',
          'The chord sits 16 − 4 = 12 units above the function.',
        ],
        12,
      ],
      [
        'Use a tangent bound',
        'A differentiable convex function satisfies f(2) = 7 and f′(2) = −3. What lower bound on f(5) comes from this tangent?',
        'The tangent changes by slope times horizontal displacement.',
        [
          'The displacement is 5 − 2 = 3. The tangent value at five is 7 − 3 × 3 = −2.',
          'Convexity gives f(5) ≥ −2. Equality is possible for an affine function.',
        ],
        -2,
      ],
      [
        'Inspect the domain',
        'The allowed settings are [−3, −1] and [1, 3]. Is the feasible set convex? Find all minimisers of x² on it and explain how a strictly convex loss can have a tie.',
        'Try the midpoint of the two closest allowed settings to zero.',
        [
          'The midpoint of −1 and 1 is zero, which is excluded. The feasible set is not convex.',
          'The smallest allowed absolute value is one, giving minima at both −1 and 1. Strict convexity guarantees uniqueness only when the mixtures between contenders are also allowed.',
        ],
      ],
    ],
    connection: [
      'extrema',
      'The derivative test identifies local candidates. Convexity explains when a candidate is globally best and why a constrained endpoint deserves attention.',
    ],
  },
  hessian: {
    goal: 'Construct a Hessian from first derivatives, classify a stationary point and use a directional test when the determinant vanishes.',
    recall: [
      'For f(x, y) = xy², what is the derivative with respect to x when y is held fixed?',
      'The expression is a constant y² times x, so the derivative is y². Differentiating that with respect to y gives the mixed derivative 2y.',
    ],
    concept: [
      'Inspect the surface in every direction',
      'The Hessian describes how the gradient changes near a point. In two variables, its diagonal entries measure curvature along the coordinate axes. The mixed entries measure how the slope in one direction changes as the other coordinate varies. For continuous second partials the mixed entries agree.',
      'At a stationary point, the quadratic approximation gives the leading change when its curvature is nonzero. A positive determinant with a positive first diagonal entry means all directions curve upwards. A negative determinant means there are directions of both signs. When the determinant is zero, inspect the function along flat directions.',
    ],
    comparison: {
      caption: 'Four smooth functions with a stationary point at the origin',
      columns: ['Function', 'Hessian determinant', 'Origin'],
      rows: [
        ['x² + 3y²', '12', 'Strict minimum'],
        ['−x² − 3y²', '12', 'Strict maximum'],
        ['x² − 3y²', '−12', 'Saddle'],
        ['x² + y⁴', '0', 'Strict minimum'],
      ],
      observation:
        'The first two rows have equal determinants, so the sign of a diagonal entry matters. The last function is positive away from the origin even though the y curvature vanishes there.',
    },
    example: {
      title: 'Classify an off-centre stationary point',
      problem:
        'A cost surface is f(x, y) = 2x² + 2xy + 3y² − 6x − 8y. Find its stationary point and determine the shape nearby.',
      steps: [
        [
          'Set the two slopes to zero',
          'Differentiate with respect to each variable. Divide each equation by two and move the constants to the right.',
          tex`2x+y=3,\qquad x+3y=4`,
        ],
        [
          'Solve the linear system',
          'Substitute y = 3 − 2x into the second equation. It becomes 9 − 5x = 4. Substitute back for y.',
          tex`(x,y)=(1,1)`,
        ],
        [
          'Compute the Hessian',
          'Differentiate the original gradient again. The determinant is positive and the first diagonal entry is four, so the point is a strict local minimum.',
          tex`H=\begin{pmatrix}4&2\\2&6\end{pmatrix},\qquad \det H=24-4=20`,
        ],
      ],
      check:
        'For offsets a = x − 1 and b = y − 1 the cost above its minimum is 2a² + 2ab + 3b². This equals 2(a + b/2)² + 5b²/2, strictly positive for any nonzero offset.',
    },
    exercises: [
      [
        'Compute the determinant',
        'Find the Hessian determinant of f(x, y) = 3x² + xy + 2y².',
        'The mixed derivative is the coefficient of xy.',
        [
          'The diagonal entries are six and four. Each mixed entry is one.',
          'The determinant is 6 × 4 − 1² = 23.',
        ],
        23,
      ],
      [
        'Test diagonal curvature',
        'For f(x, y) = x² − 3xy + y², find the second derivative of f(t, t) with respect to t.',
        'First restrict the function to the line y = x.',
        [
          'Along that line the value is t² − 3t² + t² = −t².',
          'Differentiating twice gives −2. Along the x-axis the curvature is positive, so the origin is a saddle.',
        ],
        -2,
      ],
      [
        'Resolve a flat direction',
        'Compare f(x, y) = x² + y⁴ with g(x, y) = x² − y⁴ at the origin. Why does the Hessian fail to distinguish them?',
        'Check the y-axis and the x-axis separately.',
        [
          'Both gradients vanish and both Hessians have diagonal entries 2 and 0 with zero mixed terms. The y⁴ terms have zero second derivative at zero.',
          'The first function is positive away from zero. The second is positive on the x-axis and negative on the y-axis away from zero, so it has a saddle.',
        ],
      ],
    ],
    connection: [
      'eigenvectors',
      'The symmetric Hessian has perpendicular principal directions. Its eigenvalues give the curvatures along those directions and show which way a bowl is steepest.',
    ],
  },
  descent: {
    goal: 'Compute gradient steps, predict the progress along two different curvatures and select a step size that contracts both errors.',
    recall: [
      'At x = 3 a loss has slope −4. If you subtract one quarter of that slope, where do you land?',
      'The update is 3 − (−4)/4 = 4. A negative slope means a small move to the right lowers the loss.',
    ],
    concept: [
      'Track each direction of a quadratic bowl',
      'A gradient step subtracts the vector of partial derivatives multiplied by a positive step size η. For a quadratic with curvature c in a principal direction, the gradient component there is c times the signed distance to the minimum. One step multiplies that distance by 1 − ηc.',
      'When all curvatures are positive, the largest one limits the step size that works from every starting point. A small curvature can then leave a multiplier close to one, so progress there is slow. Alternating signs give a zigzag even when the loss keeps falling.',
    ],
    comparison: {
      caption: 'The loss f(x, y) = (x² + 6y²)/2 has curvatures 1 and 6',
      columns: ['Step η', 'x multiplier', 'y multiplier'],
      rows: [
        ['0.1', '0.9', '0.4'],
        ['1/6', '5/6', '0'],
        ['0.3', '0.7', '−0.8'],
        ['0.4', '0.6', '−1.4'],
      ],
      observation:
        'A step of 1/6 removes the y error immediately. At 0.4 the x error still shrinks, but any nonzero y error grows. A single coordinate can reveal the problem.',
    },
    example: {
      title: 'Balance a slow and a fast direction',
      problem:
        'Minimise f(x, y) = (x − 2)² + 5(y + 1)². Start at (5, 1). Choose a step that makes the two coordinate errors shrink by the same fraction, with opposite signs.',
      steps: [
        [
          'Express the update in errors',
          'The minimum is at (2, −1). Let a = x − 2 and b = y + 1. The starting errors are three and two. The gradient is (2a, 10b).',
          tex`a_+=(1-2\eta)a,\qquad b_+=(1-10\eta)b`,
        ],
        [
          'Balance the multipliers',
          'Make the first factor equal to the negative of the second. The resulting step makes the steep coordinate cross the minimum.',
          tex`1-2\eta=-(1-10\eta)\quad\Rightarrow\quad\eta=1/6`,
        ],
        [
          'Recover the new point',
          'The new errors are two and −4/3. Add the coordinates of the minimum to translate back to the original variables.',
          tex`(x_1,y_1)=(4,-7/3)`,
        ],
      ],
      check:
        'Both errors shrink in magnitude by a factor of 2/3. The loss is a weighted sum of their squares, so it falls from 29 to 29 × 4/9 = 116/9.',
    },
    exercises: [
      [
        'Update a shifted variable',
        'Use one gradient step of size 0.1 on f(x) = 3(x − 1)² starting at x = 6. What is the new x?',
        'Differentiate the shifted square before inserting the starting point.',
        ['The slope is 6(x − 1), giving 30 at six.', 'Subtract 0.1 × 30 from six to obtain three.'],
        3,
      ],
      [
        'Predict the loss',
        'For f(x) = x²/2 start at x = 8 and take three gradient steps of size 0.5. What is the final loss?',
        'The distance halves at each step. Evaluate the objective after the third update.',
        [
          'The positions are 8, 4, 2 and 1. The gradient at each position equals that position.',
          'The final loss is 1²/2 = 0.5.',
        ],
        0.5,
      ],
      [
        'Detect an unstable step',
        'For f(x, y) = x² + 3y² and η = 0.4, compare the starts (1, 0) and (1, 0.01). Why might a single trial mislead you?',
        'Compute the factors for the separate coordinates.',
        [
          'The gradient is (2x, 6y), so the multipliers are 0.2 and −1.4. From (1, 0) the y coordinate stays exactly zero and x shrinks.',
          'The second start has a small y component. Its magnitude grows by a factor of 1.4 per step and eventually dominates the loss. The first trial hides this unstable direction.',
        ],
      ],
    ],
    connection: [
      'discrete-stability',
      'The update for each quadratic error is a discrete recurrence. Its stability condition gives a step-size bound without running the optimiser for thousands of steps.',
    ],
  },
  multipliers: {
    goal: 'Use a multiplier to optimise on a curved equality constraint, check the candidate values and interpret the sensitivity to a changing limit.',
    recall: [
      'At (3, 4), which of the vectors (−4, 3) and (3, 4) points along the circle x² + y² = 25?',
      'The radius points along (3, 4). Its dot product with (−4, 3) is zero, so (−4, 3) gives a tangent direction.',
    ],
    concept: [
      'Match the normal directions',
      'At a regular point of the curve g(x, y) = c, the gradient of g is perpendicular to the curve. Every tangent direction has zero dot product with this gradient. At a constrained optimum the objective also has zero first-order change along the tangent, so its gradient is a multiple of the constraint gradient.',
      'Write ∇f = λ∇g and retain g = c. Solve for the coordinates and λ together. The scalar λ depends on how the constraint is written. With this convention it gives the derivative of the optimal value with respect to c along a differentiable branch of regular optima.',
    ],
    comparison: {
      caption: 'Optimising f = 3x + 4y on circles x² + y² = c',
      columns: ['Budget c', 'Maximising point', 'Maximum'],
      rows: [
        ['1', '(3/5, 4/5)', '5'],
        ['4', '(6/5, 8/5)', '10'],
        ['9', '(9/5, 12/5)', '15'],
        ['25', '(3, 4)', '25'],
      ],
      observation:
        'The best direction is fixed by the coefficients three and four. The maximum grows with the radius √c, so adding one unit to c has less effect on larger circles.',
    },
    example: {
      title: 'Find the strongest response on an ellipse',
      problem:
        'Maximise and minimise f(x, y) = 2x + y on x² + 4y² = 17. Interpret the multiplier at the maximum.',
      steps: [
        [
          'Set up the normal equations',
          'The gradient of the constraint is (2x, 8y). It is nonzero everywhere on this ellipse. Equate the two components of the objective gradient to the scaled normal.',
          tex`2=2\lambda x,\qquad 1=8\lambda y`,
        ],
        [
          'Enforce the constraint',
          'The multiplier cannot be zero. Insert x = 1/λ and y = 1/(8λ) into the ellipse equation. Both signs of λ are possible.',
          tex`\frac{17}{16\lambda^2}=17\quad\Rightarrow\quad\lambda=\pm1/4`,
        ],
        [
          'Compare the two candidates',
          'The positive multiplier gives (4, 1/2) and the negative one gives its opposite. The compact ellipse has both extrema and these are the only candidates.',
          tex`f_{\max}=17/2,\qquad f_{\min}=-17/2`,
        ],
      ],
      check:
        'For a constraint value c > 0 the same calculation gives maximum √(17c)/2. Its derivative at c = 17 is 1/4, agreeing with the multiplier. A small increase in c adds about one quarter as much to the maximum.',
    },
    exercises: [
      [
        'Find the largest projection',
        'Maximise 5x + 12y on x² + y² = 4. What is the maximum value?',
        'The radius is two and the length of the objective gradient is thirteen.',
        [
          'The dot product is greatest when (x, y) points along (5, 12). The point is (10/13, 24/13).',
          'The maximum is 2 × 13 = 26, attained at that point.',
        ],
        26,
      ],
      [
        'Find the multiplier',
        'For f = x² + y² and g = x + 2y, minimise f with g = 10. What is λ in ∇f = λ∇g?',
        'The two component equations give x = λ/2 and y = λ.',
        [
          'Substitute into the constraint to get λ/2 + 2λ = 10.',
          'This gives λ = 4. The minimum occurs at (2, 4), where the two gradients are (4, 8) and (1, 2).',
        ],
        4,
      ],
      [
        'Spot a singular constraint',
        'Minimise f(x, y) = x over x² + y² = 0. Why does the multiplier equation miss the only feasible point?',
        'Evaluate the constraint gradient at the origin.',
        [
          'Both squares are nonnegative, so the feasible set contains only (0, 0). It is both a minimum and a maximum.',
          'The constraint gradient vanishes there. No scalar multiple of (0, 0) can give the objective gradient (1, 0), so the regularity condition fails.',
        ],
      ],
    ],
    connection: [
      'gradient',
      'The gradient is perpendicular to a level curve. This geometry explains why aligning two gradients identifies candidates on a smooth constraint.',
    ],
  },
  regularisation: {
    goal: 'Derive a penalised least-squares estimate, distinguish fit from penalty and choose a strength using separate validation data.',
    recall: [
      'Two models have training errors 8 and 9 and squared weight norms 12 and 2. Which has the lower error plus half the squared norm?',
      'The first scores 8 + 6 = 14 and the second scores 9 + 1 = 10. The smaller weights outweigh the difference in training fit.',
    ],
    concept: [
      'Separate fitting from selecting a penalty',
      'In ridge regression, add λ times the sum of squared slopes to the sum of squared training residuals. Typically the intercept is left unpenalised so that shifting all target values by a constant can shift the fitted baseline freely. The penalty discourages very large slopes and can stabilise a fit with correlated predictors.',
      'For each trial λ, fit on the training set and evaluate prediction error on separate validation cases. Use the same training-derived feature scaling for every split. A sum and a mean of squared errors give different penalty scales, so record which convention you use.',
    ],
    comparison: {
      caption: 'Minimise (w − 8)² + λw², then validate against the target 3',
      columns: ['Penalty λ', 'Fitted weight', 'Validation error (w − 3)²'],
      rows: [
        ['0', '8', '25'],
        ['1', '4', '1'],
        ['3', '2', '1'],
        ['7', '1', '4'],
      ],
      observation:
        'Increasing λ shrinks the weight. The two middle choices tie on validation despite different training losses. A stronger penalty can eventually make the predictions worse.',
    },
    example: {
      title: 'Select a slope from measured data',
      problem:
        'Fit a line through the origin to training pairs (1, 3) and (2, 6). Compare λ = 0, 5 and 10 using a held-out pair (3, 4). Use the sum of squared errors plus λw².',
      steps: [
        [
          'Build the training loss',
          'For a line y = wx the two residuals are w − 3 and 2w − 6. The second is twice the first, so its square adds four copies.',
          tex`J(w)=5(w-3)^2+\lambda w^2`,
        ],
        [
          'Fit each candidate',
          'The derivative is 10(w − 3) + 2λw. Set it to zero. Positive curvature gives a unique minimum for each of the three penalty strengths.',
          tex`w=\frac{15}{5+\lambda}\quad\Rightarrow\quad 3,\ 1.5,\ 1`,
        ],
        [
          'Compare held-out errors',
          'At input three the predictions are nine, 4.5 and three. Square their deviations from the held-out target four.',
          tex`(9-4)^2=25,\quad (4.5-4)^2=0.25,\quad (3-4)^2=1`,
        ],
      ],
      check:
        'Among these candidates λ = 5 gives the smallest validation error. The unpenalised fit has zero training error. The single held-out point illustrates the calculation, and a larger validation set would give a more reliable comparison.',
    },
    exercises: [
      [
        'Include a penalty',
        'A model has residuals −2 and 3, weights 1 and −2, and λ = 0.5. What is its sum of squared residuals plus λ times the squared weight norm?',
        'Square each residual and each weight separately.',
        [
          'The residual sum of squares is 4 + 9 = 13. The squared weight norm is 1 + 4 = 5.',
          'The objective is 13 + 0.5 × 5 = 15.5.',
        ],
        15.5,
      ],
      [
        'Fit a penalised slope',
        'For the line y = wx and the single training pair (2, 10), minimise (2w − 10)² + 4w². What is w?',
        'Factor four out of both terms before differentiating.',
        [
          'The objective is 4[(w − 5)² + w²]. Its derivative is 4(4w − 10).',
          'Setting the derivative to zero gives w = 5/2. Positive second derivative confirms the minimum.',
        ],
        2.5,
      ],
      [
        'Change the units',
        'A line predicts a response using distance in metres with slope 2. Rewrite it using centimetres. How does the squared slope penalty change for the same predictions?',
        'There are 100 centimetres in one metre.',
        [
          'The new input is 100 times larger, so the slope becomes 2/100 = 0.02. The product of slope and input stays fixed.',
          'The squared slope falls from four to 0.0004, a factor of 10,000. Scaling features before fitting gives the penalty a more comparable meaning across features.',
        ],
      ],
    ],
    connection: [
      'validation',
      'Choosing λ is part of fitting a model. The validation lesson shows how to compare candidates while reserving an independent test set for the final evaluation.',
    ],
  },
} satisfies ChapterText
