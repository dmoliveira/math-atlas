import { task, type ChapterTasks } from './task.ts'

export default {
  'random-walk': task(
    'Estimate station drift',
    'A station starts with 20 bicycles. In each of ten independent events a bicycle arrives with probability 0.6 or leaves with probability 0.4. Capacity never binds. What is the expected final count?',
    'bikes',
    22,
    'Give arrivals a step of +1 and departures a step of −1. Find the mean change per event.',
    'Each event adds 0.6 × 1 + 0.4 × (−1) = 0.2 bikes on average. Ten events add an expected two, so the expected count is 22. An individual run can finish elsewhere.',
  ),
  markov: task(
    'Predict the second hour',
    'Each hour 30% of bicycles at A move to B in expectation and 20% at B move to A. All 100 bicycles start at A. What is the expected number at A after two hours?',
    'bikes',
    55,
    'Work out the expected count at each station after one hour. Combine those staying at A with those arriving from B.',
    'After one hour the expected counts are 70 and 30. One hour later A expects 0.7 × 70 + 0.2 × 30 = 49 + 6 = 55 bicycles.',
  ),
  stationarity: task(
    'Balance the two stations',
    'Each hour a bicycle at A moves to B with probability 0.3. A bicycle at B moves to A with probability 0.2. What fraction of a fixed fleet is at A in the stationary distribution?',
    'fraction',
    0.4,
    'Call the share in A p. Equal expected flow in each direction keeps the shares unchanged.',
    'Balance gives 0.3p = 0.2(1 − p), so 0.5p = 0.2. The stationary share at A is 0.4. With 100 bicycles, each direction then carries 12 per hour in expectation.',
  ),
  waiting: task(
    'Wait for a transfer',
    'A bicycle at B independently has probability 0.2 of moving to A at the end of each hour it remains at B. Including the successful hour, how long is the expected wait?',
    'h',
    5,
    'After an unsuccessful hour the expected additional wait is the same as at the start.',
    'Let W be the expected number of hours. The first hour always counts, and with probability 0.8 the wait restarts. Solving W = 1 + 0.8W gives W = 5 hours.',
  ),
  'monte-carlo': task(
    'Average simulated counts',
    'Five equally weighted independent simulations report 48, 59, 52, 54 and 62 bicycles at A after two hours. What is the Monte Carlo estimate of the expected count?',
    'bikes',
    55,
    'Treat each run as one sample. A Monte Carlo estimate of a mean uses the arithmetic average.',
    'Sum the five counts to get 275. Dividing by five gives 55 bicycles. A match with a theoretical expectation in a small sample does not make later samples exact.',
  ),
  poisson: task(
    'Estimate a quiet window',
    'In a separate model, requests at a station form a Poisson process at six per hour. What is the probability of zero requests during twenty minutes?',
    'probability',
    Math.exp(-2),
    'Convert twenty minutes to hours. The mean count for the chosen window is the rate times that duration.',
    'Twenty minutes is one third of an hour, so the mean is 6/3 = 2. The probability of zero is exp(−2) × 2⁰/0! = exp(−2) ≈ 0.135.',
  ),
} satisfies ChapterTasks
