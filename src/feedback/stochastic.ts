export default {
  'random-walk': {
    '3': 'Try four steps to the right and one to the left. Add their signed lengths and check whether the chosen position is reachable.',
    '−5': 'Walking left on all five steps lands at this position. Count how the parity of the position changes after each move.',
  },
  markov: {
    '0': 'Each entry is nonnegative. A row summing to zero would leave no possible next state. Include even the chance of staying put.',
    'The number of states':
      'Each row describes one complete probability distribution given the current state. Adding destinations divides the available mass into more pieces.',
  },
  stationarity: {
    'It settles at A':
      'At A the probability of moving to B is one. Starting at A, write down the next two states before predicting the long run.',
    'It reaches a half-half distribution in one step':
      'An equal mixture is stationary if you already start there. From a pure A start every bit of probability moves to B at the first step.',
  },
  waiting: {
    '1 − p':
      'The complement gives the probability of another failure. Check the event being requested and remember that the trials are independent.',
    'Exactly 1':
      'Ten past misses do not force a hit. For a fair coin, what mechanism could make its eleventh toss certain?',
  },
  'monte-carlo': {
    '3': 'Tripling the sample count cuts standard error by a factor of √3. Solve for a multiplier whose square root equals three.',
    '6': 'Doubling the target factor is a linear rule. Draw a square of side three and count its unit squares to reverse a square root.',
  },
  poisson: {
    'Occasional empty intervals':
      'A positive mean still leaves a positive probability of no arrivals, exp(−λt). An empty interval can occur even with a constant rate.',
    'Unequal counts in equal windows':
      'Equal windows have the same expected count, but realised values fluctuate. Look for a pattern in when the counts tend to be high.',
  },
}
