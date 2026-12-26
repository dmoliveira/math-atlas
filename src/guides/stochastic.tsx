import {
  type ChapterGuides,
  type Point,
  guide,
  frame,
  graph,
  teal,
  orange,
  blue,
  ink,
  axis,
  mist,
  ivory,
  box,
  ball,
  arrow,
  poly,
  text,
  times,
  range,
  round,
  columns,
} from './paper.tsx'
// Fixed streams keep a given classroom example reproducible as the dial changes.
function samples(count: number, seed: number) {
  let state = seed
  return range(count).map(() => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  })
}
const draws = samples(800, 13456)
const paths = [17, 107, 571].map((seed) => samples(24, seed))
export default {
  'random-walk': guide(
    'Follow three walks with the same bias',
    ['Chance of a right step', 0, 1, 0.05, 0.6],
    (q) => {
      const p = graph(0, 24, -24, 24, 4, 8)
      const tracks = paths.map((path) => {
        let x = 0
        const v: Point[] = [[0, 0]]
        path.forEach((u, i) => {
          x += u < q ? 1 : -1
          v.push([i + 1, x])
        })
        return v
      })
      return frame(
        p.draw(
          <>
            {times(3, (i) => p.path(tracks[i], [teal, orange, blue][i], 'none', 2.5))}
            {p.ray(0, 0, 24, 24 * (2 * q - 1), ink, true, 2.4)}
          </>,
        ),
        'Expected position after 24 steps = ' + round(24 * (2 * q - 1)),
        'Three fixed streams of draws finish at ' +
          tracks.map((t) => t[24][1]).join(', ') +
          '. The dashed line tracks the mean across all possible paths.',
      )
    },
    'At each tick move one unit right with probability p or one unit left otherwise. A path is the running sum of the steps. Replaying the same draws while moving the probability slider isolates the effect of changing the threshold.',
    'The mean step is p − (1 − p) = 2p − 1. Since a squared step is always one, its variance is 1 − (2p − 1)² = 4p(1 − p). With independent steps, both means and variances add. The standard deviation therefore grows in proportion to the square root of the step count.',
    'A mean of zero does not predict that a particular walk stays near its starting point. In a fair walk, the distribution spreads while the mean stays fixed. A mean can even fall between possible positions.',
    'Start at zero. Each independent step is +1 with probability 0.6 or −1 otherwise. After ten steps, find the expected endpoint and its variance. What is the probability of returning to zero? Could a return occur after eleven steps?',
    'Returning in ten steps needs exactly five right moves. Use a binomial count for their positions.',
    [
      'The mean is 10(2 × 0.6 − 1) = 2. The variance is 10 × 4 × 0.6 × 0.4 = 9.6.',
      'There are 252 ways to place five right moves. The probability is 252 × 0.6⁵ × 0.4⁵ ≈ 0.20066.',
      'Every step changes parity. After an odd number of steps the position is odd, so zero is impossible at step eleven.',
    ],
  ),
  markov: guide(
    'Move probability between two states',
    ['Initial share in A', 0, 1, 0.05, 0.8],
    (q) => {
      const a = q * 0.7 + (1 - q) * 0.2
      return frame(
        <>
          {ball(111, 93, 45, teal)}
          {ball(409, 93, 45, blue)}
          {text(111, 83, 'A', ivory, 23)}
          {text(111, 111, round(q), ivory, 17)}
          {text(409, 83, 'B', ivory, 23)}
          {text(409, 111, round(1 - q), ivory, 17)}
          {arrow(166, 69, 355, 69, orange, 3)}
          {text(260, 45, '0.30 of A', orange, 17)}
          {arrow(355, 118, 166, 118, blue, 3)}
          {text(260, 142, '0.20 of B', blue, 17)}
          {box(44, 179, 432, 31, blue, 2)}
          {box(44, 179, 432 * a, 31, teal, 2)}
          {text(260, 227, 'After one step', ink, 15)}
        </>,
        'Next A ' + round(a, 3) + ' · next B ' + round(1 - a, 3),
        'Add the share staying in A to the share arriving from B. The arrows show conditional transition probabilities. The bar shows the new distribution.',
      )
    },
    'A Markov model describes a system by a state and a rule for its next state. Given the current state, the model needs no further history to assign the next probabilities. Choosing a useful state is therefore an important modelling decision.',
    'Start with the probability of being in each state. For each possible destination, sum the current shares multiplied by their transition probabilities. If a row represents a starting state, its entries must sum to one. Repeating this multiplication predicts later distributions.',
    'Keep conditional and joint probabilities distinct. When only 10% of the population is in A, a transition rate of 30% from A moves just 3% of the whole population to B during that step.',
    'A two-state Markov chain moves from A to B with probability 0.3 and from B to A with probability 0.2 per step. Start in A. Compute the probability of being in A after two steps. Given that the process is in A after two steps, what is the probability it visited B in between?',
    'There are exactly two length-two routes from A back to A. Weight them separately.',
    [
      'The path A→A→A has probability 0.7² = 0.49. The path A→B→A has probability 0.3 × 0.2 = 0.06.',
      'Adding gives a two-step probability of 0.55 of ending in A.',
      'Only the second route visits B. Its conditional probability is 0.06/0.55 = 6/55 ≈ 0.1091.',
    ],
  ),
  stationarity: guide(
    'Separate stability from stationarity',
    ['Probability of switching', 0, 1, 0.05, 0.85],
    (q) => {
      const p = graph(0, 12, 0, 1, 2, 0.25),
        values = range(13).map((i) => 0.5 + 0.5 * (1 - 2 * q) ** i)
      return frame(
        p.draw(
          <>
            {p.ray(0, 0.5, 12, 0.5, blue, true, 2)}
            {p.path(values.map((v, i) => [i, v]))}
            {times(13, (i) => p.dot(i, values[i], orange, 4))}
          </>,
        ),
        'P(A) after 12 steps ≈ ' + round(values[12], 5),
        q === 0
          ? 'No moves occur. Every starting distribution is stationary.'
          : q === 1
            ? 'The process alternates forever from A. Half in each state would be stationary, yet this path of distributions never settles.'
            : 'Both states switch with the same probability. Starting in A, the deviation from one half is multiplied by ' +
              round(1 - 2 * q) +
              ' each step.',
      )
    },
    'A stationary distribution is a probability vector unchanged by one transition. Individual paths can keep moving while the population shares stay constant. In a two-state system the outgoing probability flow from A must balance the incoming flow from B.',
    'With A→B probability a and B→A probability b, a stationary share q in A satisfies qa = (1 − q)b. If a + b is positive, q = b/(a + b). The deviation from q is multiplied by 1 − a − b on each step. Its magnitude tells you whether initial differences fade.',
    'Existence of a stationary distribution alone does not imply convergence from all starting states. A deterministic alternation has a unique stationary distribution and can oscillate indefinitely. Try the end positions of the slider.',
    'A two-state Markov chain moves from A to B with probability 0.1 and from B to A with probability 0.3 per step. Starting in B, how many transitions are needed to come within 0.01 of the stationary probability of A? Show that one fewer step fails.',
    'The initial deviation has magnitude equal to the stationary share of A. Multiply that magnitude repeatedly by 0.6.',
    [
      'Balance gives q = 0.3/0.4 = 0.75. Starting in B means an initial share of zero in A.',
      'After n steps the absolute error equals 0.75 × 0.6ⁿ. At n = 8 this is about 0.01260.',
      'At n = 9 the error is about 0.00756. Since it decreases at every step, nine transitions are necessary and sufficient.',
    ],
  ),
  waiting: guide(
    'Wait for the first success',
    ['Success probability p', 0.05, 1, 0.05, 0.3],
    (q) => {
      const values = range(8).map((i) => q * (1 - q) ** i)
      return frame(
        columns(
          [...values, (1 - q) ** 8],
          [1, 2, 3, 4, 5, 6, 7, 8, '9+'],
          8,
          Math.max(...values, (1 - q) ** 8),
          2,
        ),
        'Expected attempts ≈ ' + round(1 / q, 3),
        'The first eight bars show the first success on a particular attempt. The orange bar combines all longer waits. Its probability is ' +
          round((1 - q) ** 8, 4) +
          '.',
      )
    },
    'Repeat independent trials with one fixed success probability. To see the first success on trial k, the first k − 1 trials must fail and the next must succeed. Multiply those probabilities in that order.',
    'For the average wait E, one attempt is always spent. After a failure the remaining problem starts afresh, adding another E attempts on average. This gives E = 1 + (1 − p)E and hence E = 1/p for p > 0. The same reset explains the memoryless property.',
    'Some definitions count failures before success. That variable starts at zero and has mean (1 − p)/p. Here the count includes the successful attempt. A changing success chance would also break the simple reset argument.',
    'Each attempt succeeds with probability 0.2 independently. After five failures, what is the chance of success within the next three attempts? How many attempts from the start are needed for at least a 95% chance of one success?',
    'Use the probability of no success. For the 95% requirement, compare powers of 0.8 to 0.05.',
    [
      'The five earlier failures do not change the next three independent attempts. Their probability of at least one success is 1 − 0.8³ = 0.488.',
      'From the start we need 0.8ⁿ ≤ 0.05. Taking logarithms and dividing by a negative number gives n ≥ ln(0.05)/ln(0.8).',
      'The ratio is about 13.43. Fourteen attempts suffice. Thirteen leave a failure probability of about 0.055, still too high.',
    ],
  ),
  'monte-carlo': guide(
    'Estimate π by counting points',
    ['Sample count', 10, 400, 10, 100],
    (n) => {
      const inside = (i: number) => draws[2 * i] ** 2 + draws[2 * i + 1] ** 2 <= 1
      const hits = range(n).filter(inside).length
      return frame(
        <>
          {box(64, 18, 200, 200, mist, 0, axis)}
          {poly(
            range(81).map((i) => [
              64 + 200 * Math.cos((i * Math.PI) / 160),
              218 - 200 * Math.sin((i * Math.PI) / 160),
            ]),
            teal,
            'none',
            2,
          )}
          {times(n, (i) =>
            ball(64 + 200 * draws[2 * i], 218 - 200 * draws[2 * i + 1], 2.45, inside(i) ? teal : orange),
          )}
          {text(302, 74, hits + ' inside', teal, 20, 'start')}
          {text(302, 114, n - hits + ' outside', orange, 20, 'start')}
          {text(302, 158, 'π ≈ ' + round((4 * hits) / n, 4), ink, 23, 'start')}
        </>,
        '4 × ' + hits + ' / ' + n + ' ≈ ' + round((4 * hits) / n, 5),
        'The quarter disk covers π/4 of the unit square. Each setting extends the same reproducible point sequence. A longer sample may temporarily move the estimate away from π.',
      )
    },
    'Choose a point uniformly in a square of side one. The fraction of the square covered by a quarter of the unit disk is π/4. Counting how often a sampled point satisfies x² + y² ≤ 1 estimates this fraction.',
    'Each point contributes an indicator equal to zero or one. The average of independent indicators estimates their common probability p with standard error √(p(1 − p)/n). Multiplying by four scales both the estimate and its standard error by four. This turns an area measurement into a statistical problem.',
    'A smaller standard error describes repeated-sample variation. It gives no guarantee that a particular next point improves an estimate. Biased sampling or dependence can invalidate the usual error calculation.',
    'Estimate π by multiplying the fraction of uniform points in [0, 1]² satisfying x² + y² ≤ 1 by four. Using only p(1 − p) ≤ 1/4 to bound the indicator variance, how many independent points suffice for standard error at most 0.01? What if you want 0.005 instead?',
    'Bound the standard error after applying the multiplier four, then square the inequality.',
    [
      'The standard error is at most 4√(1/(4n)) = 2/√n. To make this at most 0.01, require √n ≥ 200.',
      'This gives n ≥ 40,000. For 0.005, the requirement becomes √n ≥ 400, so n ≥ 160,000.',
      'Halving the target standard error costs four times the sample count. An individual estimate can still miss by more than the target standard error.',
    ],
  ),
  poisson: guide(
    'Count arrivals over a time window',
    ['Mean count λt', 0.5, 6, 0.25, 3],
    (m) => {
      let p = Math.exp(-m)
      const v = range(10).map((i) => {
        if (i) p *= m / i
        return p
      })
      const tail = 1 - v.reduce((s, x) => s + x, 0)
      return frame(
        columns([...v, tail], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, '10+'], 10, Math.max(...v, tail), 2),
        'Mean ' + m + ' · variance ' + m + ' · P(0) ≈ ' + round(v[0], 4),
        'Each green bar gives an exact count probability. The orange bar collects ten or more arrivals. As the mean rises, zero arrivals become less likely.',
      )
    },
    'Suppose events occur at a constant average rate, counts in disjoint intervals are independent and simultaneous arrivals are negligible on tiny intervals. The Poisson model describes the number of arrivals during a fixed window. Multiply the rate by the duration in matching units.',
    'For mean m the zero-count probability is exp(−m). Generate later probabilities by multiplying the previous one by m/k for count k. The resulting mean and variance are both m. Waiting longer raises the expected count and also increases its absolute spread.',
    'A Poisson random variable counts events. The waiting time to the next event in a homogeneous Poisson process follows an exponential distribution. Bursts or a changing arrival rate can make the constant-rate model a poor fit.',
    'A simulated queue receives an average of 12 arrivals per hour. Under a homogeneous Poisson model, find the probability of exactly two arrivals in ten minutes. Given exactly two arrivals in that window, what is the chance both occurred in its first five minutes?',
    'The full interval has mean two and each half has mean one. Use independence of the two disjoint halves.',
    [
      'The probability of exactly two in ten minutes is exp(−2) × 2²/2 = 2 exp(−2), about 0.2707.',
      'Two in the first half and zero in the second has probability (exp(−1)/2) × exp(−1) = exp(−2)/2.',
      'Divide the joint probability by the probability of two in total. The conditional answer is 1/4.',
    ],
  ),
} satisfies ChapterGuides
