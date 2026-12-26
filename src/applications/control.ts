import { task, type ChapterTasks } from './task.ts'

export default {
  'first-order': task(
    'Time the response',
    'A simulated first-order system satisfies y′ = −5y + 4 for time in seconds. What is its time constant?',
    's',
    0.2,
    'Subtract the equilibrium value from the state. The remaining exponential has decay rate five.',
    'The equilibrium is 4/5. The deviation obeys z′ = −5z, so z(t) = z(0) exp(−5t). Comparing with exp(−t/τ) gives τ = 1/5 = 0.2 s.',
  ),
  laplace: task(
    'Evaluate a transfer function',
    'For a simulated system y′ + 2y = u with zero initial condition, the transfer function is H(s) = 1/(s + 2). What is its value at real s = 3?',
    'gain',
    0.2,
    'Combine the two denominator terms first. The transfer function is the output transform divided by the input transform.',
    'Substituting s = 3 gives H(3) = 1/(3 + 2) = 1/5 = 0.2. This is a transform-domain gain, distinct from the output at time three.',
  ),
  poles: task(
    'Locate a closed-loop pole',
    'A simulation uses y′ = −y + u and u = 4(r − y). What is the real pole of the closed-loop transfer function from r to y?',
    'per s',
    -5,
    'Substitute the feedback law and collect all terms proportional to y. Solve for the root of the denominator.',
    'Substitution gives y′ + 5y = 4r. With zero initial condition the transfer function is 4/(s + 5), whose pole is at s = −5.',
  ),
  feedback: task(
    'Check steady error',
    'For a unit target, let y′ = −y + 4(1 − y). What is the steady difference between target and output?',
    'error',
    0.2,
    'Set the time derivative to zero. Subtract the resulting output from the target of one.',
    'Equilibrium requires 0 = 4 − 5y, so the output settles at 4/5. The steady error is 1 − 4/5 = 1/5. It stays positive at this finite proportional gain.',
  ),
  pid: task(
    'Combine three contributions',
    'A simulated controller uses u = 2e + 0.5I + 0.1D. At one instant the error e is 0.4, the accumulated error I is 1.2 and the error derivative D is −0.5. Find u.',
    'output',
    1.35,
    'Multiply each measurement by its gain separately. The falling error makes the derivative contribution negative.',
    'The contributions are 0.8, 0.6 and −0.05. Summing gives u = 1.35. The derivative term slightly reduces the positive proportional and integral contributions.',
  ),
  'discrete-stability': task(
    'Predict numerical instability',
    'Explicit Euler advances a deviation z′ = −5z with step h = 0.5 s. What signed factor multiplies the previous deviation in one step?',
    'multiplier',
    -1.5,
    'Write z next as z plus h times the present derivative. Factor out z.',
    'The multiplier is 1 − 5h = 1 − 2.5 = −1.5. Its magnitude exceeds one. The numerical deviation grows while alternating sign, even though the continuous deviation decays.',
  ),
} satisfies ChapterTasks
