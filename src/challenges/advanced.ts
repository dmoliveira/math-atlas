import { task } from './task.ts'
export const advanced = {
  // Signals
  sinusoids: task(
    'Delay the one-hertz wave by a quarter of a second without changing its frequency.',
    -90,
    'A full turn takes one second. A delay shifts the graph to the right, so use a negative phase.',
    'A quarter-turn is 90°. The phase −90° gives cos(2π(t − 0.25)), putting each peak a quarter of a second later.',
  ),
  'sampling-rate': task(
    'Use the smallest whole-number sample rate strictly above twice the 7 Hz tone.',
    15,
    'Avoid the boundary where there are exactly two sample times per cycle.',
    'Twice the frequency is 14 Hz. The first integer above it is 15 Hz. At 14 Hz a different phase could make all samples land on zero crossings.',
  ),
  orthogonality: task(
    'Find the test frequency with a positive average product over the full second.',
    2,
    'Match the test cosine to the reference. A square can never contribute negative area.',
    'The reference completes two cycles. At k = 2 the product is its square, with mean 1/2. All other available integer frequencies cancel over the second.',
  ),
  'fourier-series': task(
    'Include the thirteenth harmonic and no higher frequencies in the square-wave approximation.',
    7,
    'List the odd harmonics starting at one. The slider counts terms.',
    'The terms are 1, 3, 5, 7, 9, 11 and 13. Seven terms give a highest harmonic of 2 × 7 − 1 = 13.',
  ),
  dft: task(
    'Put all the spectral energy of the real cosine into bins 4 and 12 of the 16-point transform.',
    4,
    'Use a whole number of cycles. Real cosines have a matching peak at the negative frequency.',
    'Four full cycles align exactly with bin 4. Its negative-frequency partner is 16 − 4 = 12. The two normalised magnitudes are each 1/2.',
  ),
  convolution: task(
    'Find the earliest output where the weighted sum is largest.',
    4,
    'The middle filter tap carries twice the weight of either neighbour. Align it with the tallest input sample.',
    'At index 4 the three values are 4, 6 and 2. The weighted sum is 1 + 3 + 0.5 = 4.5. Its neighbours are 3.25 and 3.75, and no other output reaches 4.5.',
  ),
  // Control
  'first-order': task(
    'Make the unit step response reach about 63.2% of its final value at 2.5 seconds.',
    2.5,
    'The crossing of 1 − 1/e identifies one time constant.',
    'The response is 1 − exp(−t/τ). Setting t/τ = 1 gives the required fraction. Choosing τ = 2.5 s fixes the crossing at 2.5 s.',
  ),
  laplace: task(
    'Make the weighted area over all future time exactly one quarter of its value at s = 0.',
    3,
    'Combine the decay of the signal and the exponential weight. Their rates add.',
    'At zero the transform is 1. To obtain 1/4, the combined rate 1 + s must equal 4. This requires s = 3.',
  ),
  poles: task(
    'Position the pole on the boundary between a decaying and a growing exponential mode.',
    0,
    'Find the setting that leaves the mode at its initial height for every time.',
    'At p = 0 the response is exp(0t) = 1. The mode stays constant, so it does not decay to zero. Negative and positive poles lie on opposite sides.',
  ),
  feedback: task(
    'Make the steady output four times the remaining tracking error for a unit reference.',
    4,
    'The output and error sum to one. Compare their ratio with the loop gain.',
    'In this model the output is K/(1 + K) and error is 1/(1 + K). Their ratio is K. A gain of 4 gives output 0.8 and error 0.2.',
  ),
  pid: task(
    'Find the first time on the dial when the integral term exceeds the proportional term.',
    1.1,
    'Compare the growing integral 1 − exp(−t) with the falling proportional term 2 exp(−t).',
    'The two terms meet at t = ln 3 ≈ 1.0986 s. The first available step after that is 1.1 s. At 1.0 s the proportional term is still larger.',
  ),
  'discrete-stability': task(
    'Make the error flip sign at every sample without gaining or losing magnitude.',
    -1,
    'A negative multiplier alternates signs. Its absolute value controls the size of each step.',
    'A multiplier of −1 gives 1, −1, 1, −1 and so on. The error stays bounded while failing to converge to zero.',
  ),
  // Optimisation
  objectives: task(
    'Slide the line to the highest score that still touches the feasible polygon.',
    9,
    'Rewrite 2x + y as x + (x + y). The two terms are at most 4 and 5.',
    'The vertex (4, 1) reaches 9. The bound 2x + y ≤ 4 + 5 proves that no allowed point can do better.',
  ),
  convexity: task(
    'Make the vertical gap between the chord and the quadratic as large as possible.',
    0.5,
    'At each endpoint the gap vanishes. Compare the chord minus the curve at symmetric mixing weights.',
    'The gap is 1 + 3t − (−1 + 3t)² = 9t(1 − t). This peaks at t = 1/2, where the chord is 2.5, the curve is 0.25 and the gap is 2.25.',
  ),
  hessian: task(
    'Keep one direction curving upwards and make the other perfectly flat.',
    0,
    'Look at the two eigenvalues. One is always positive. Bring the other exactly to zero.',
    'At a = 0 the function becomes x². Every point with x = 0 is a minimum. A zero eigenvalue alone would not settle the general second-derivative test.',
  ),
  descent: task(
    'Choose a learning rate that takes the starting point exactly to the minimum in one update.',
    0.5,
    'For this quadratic the update multiplies x by 1 − 2η. Make that multiplier vanish.',
    'When η = 0.5 the update from x = 2 gives 2 − 0.5 × 4 = 0. All later iterates stay at the minimum.',
  ),
  multipliers: task(
    'Find the feasible point closest to the origin along the line x + y = 4.',
    2,
    'The first expanding circle to touch the line is tangent to it. Compare points reflected across y = x.',
    'The squared distance is x² + (4 − x)² = 2(x − 2)² + 8. It reaches its minimum 8 at (2, 2).',
  ),
  regularisation: task(
    'Shrink the best coefficient to one quarter of its unpenalised value.',
    3,
    'Without the penalty the best coefficient is 4. The new optimum is divided by 1 + λ.',
    'The minimiser is w = 4/(1 + λ). With λ = 3 it is 1. The fit loss rises to 9 because the penalty also rewards smaller coefficients.',
  ),
  // Random processes
  'random-walk': task(
    'Choose the setting whose expected position after 24 steps is closest to −6. If two are tied, use the smaller right-step probability.',
    0.35,
    'An expected step of −1/4 requires 2p − 1 = −1/4. Compare the two neighbouring stops.',
    'The ideal probability is 0.375, halfway between 0.35 and 0.40. These yield −7.2 and −4.8. Both miss by 1.2, and the lower probability is 0.35.',
  ),
  markov: task(
    'Choose an initial distribution that stays unchanged after one transition.',
    0.4,
    'The next share in A is 0.7p + 0.2(1 − p). Set it equal to p.',
    'The fixed-point equation p = 0.5p + 0.2 gives p = 0.4. Flows balance because 30% of 0.4 and 20% of 0.6 both equal 0.12.',
  ),
  stationarity: task(
    'Make the distribution exactly half in each state after just one step, regardless of the starting state.',
    0.5,
    'The factor multiplying the deviation from a half must be zero.',
    'At switching probability 1/2 both rows of the transition matrix are (1/2, 1/2). Every initial distribution becomes uniform in one step.',
  ),
  waiting: task(
    'Make the expected number of failures before the first success exactly three.',
    0.25,
    'The readout counts the successful attempt as well. How many total attempts does that make on average?',
    'Three failures plus the final success give four attempts on average. Since the mean waiting time is 1/p, the required probability is 1/4.',
  ),
  'monte-carlo': task(
    'Find the first displayed sample count for which the estimate differs from π by less than 0.01.',
    80,
    'Compare the running estimate with the interval from about 3.1316 to 3.1516. Adding samples can move it either way.',
    'At 80 samples, 63 points are inside the quarter disk. The estimate 4 × 63/80 = 3.15 is about 0.00841 above π. The next batch moves farther away again.',
  ),
  poisson: task(
    'Find the smallest available mean count with less than a 10% chance of no arrivals.',
    2.5,
    'For mean m the probability of zero is exp(−m). Look just beyond ln 10.',
    'At 2.25 the probability is about 0.1054. At 2.5 it falls to about 0.0821. The threshold ln 10 ≈ 2.303 lies between these dial positions.',
  ),
}
