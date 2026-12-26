import { task, type ChapterTasks } from './task.ts'

export default {
  objectives: task(
    'Respect a resource limit',
    'A design has loss (x − 3)² + (y − 1)². It must satisfy x + y = 6 and x ≤ 3. What loss does the feasible design (3, 3) have?',
    'loss',
    4,
    'Check both constraints before evaluating the two squared deviations.',
    'The coordinates sum to 6 and x is on the upper boundary. The loss is (3 − 3)² + (3 − 1)² = 0 + 4 = 4. This is a feasible benchmark.',
  ),
  convexity: task(
    'Average two designs',
    'On the line x + y = 6 the loss is F(x) = (x − 3)² + (5 − x)². What is the loss at the midpoint of the designs with x = 2 and x = 6?',
    'loss',
    2,
    'Average the inputs before computing the loss. Compare with the average of the two endpoint losses.',
    'The midpoint has x = 4. Its loss is (4 − 3)² + (5 − 4)² = 2. Both endpoint losses are 10. A convex objective cannot exceed their average at this midpoint.',
  ),
  hessian: task(
    'Classify a free fit',
    'For the unconstrained loss L(x, y) = (x − 3)² + (y − 1)², what is the determinant of its Hessian?',
    'determinant',
    4,
    'Take the two pure second derivatives and the mixed derivative. The x and y contributions are separate.',
    'Both diagonal entries are 2 and both off-diagonal entries are 0. The determinant is 2 × 2 − 0 = 4. The positive leading entry and determinant indicate positive definite curvature.',
  ),
  descent: task(
    'Take a constrained step',
    'After substituting y = 6 − x, the derivative of the loss is F′(x) = 4x − 16. Start at x = 2 and use a gradient descent step of size 0.1. What is the next x?',
    'x',
    2.8,
    'Calculate the derivative at the starting coordinate. Subtract its product with the step size.',
    'At x = 2 the derivative is −8. The next coordinate is 2 − 0.1 × (−8) = 2.8. The matching y coordinate is 3.2, keeping the sum fixed at six.',
  ),
  multipliers: task(
    'Find the constraint multiplier',
    'Minimise (x − 3)² + (y − 1)² subject to x + y = 6. With the Lagrangian defined as the loss plus λ(x + y − 6), what is λ at the optimum?',
    'λ',
    -2,
    'Stationarity gives 2(x − 3) + λ = 0 and 2(y − 1) + λ = 0. Add the two equations.',
    'The sum gives 2(x + y − 4) + 2λ = 0. Using the constraint yields 4 + 2λ = 0, so λ = −2. The sign depends on the stated convention.',
  ),
  regularisation: task(
    'Penalise a large coordinate',
    'With y = 6 − x, penalise the fitted coordinate using F(x) = (x − 3)² + (5 − x)² + 2x². What x minimises this penalised loss?',
    'x',
    2,
    'Differentiate the penalty along with both squared errors. Find where the derivative vanishes.',
    'The derivative is 2(x − 3) + 2(x − 5) + 4x = 8x − 16. Its zero is x = 2. Positive curvature makes it a minimum, shifted down from the unpenalised value of four.',
  ),
} satisfies ChapterTasks
