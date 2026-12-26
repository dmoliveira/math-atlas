import { task, type ChapterTasks } from './task.ts'

export default {
  riemann: task(
    'Total the flow log',
    'A tank sensor reports net flows of 0, −1, 0 and 3 litres per minute at the start of four one-minute intervals. Using a left sum, what is the estimated net change?',
    'L',
    2,
    'A negative reading drains the tank. Multiply each reading by its interval length and keep its sign.',
    'Each rectangle spans one minute. The signed volumes sum to 0 − 1 + 0 + 3 = 2 litres. An initial tank volume would only be needed for the final level.',
  ),
  antiderivatives: task(
    'Restore the missing constant',
    'A tank starts with 5 litres. Its net flow at time t is t² − 2t litres per minute. What volume does the antiderivative model predict after three minutes?',
    'L',
    5,
    'Integrate the two terms and use the starting volume to fix the constant.',
    'The volume is t³/3 − t² + 5. At t = 3 this is 9 − 9 + 5 = 5 L. Early losses and later gains cancel over these three minutes.',
  ),
  'fundamental-theorem': task(
    'Find the lowest volume',
    'A tank holds 5 litres at time zero. Its net flow is t² − 2t litres per minute. What is its minimum volume over the first four minutes?',
    'L',
    11 / 3,
    'Factor the flow to find where it changes from negative to positive, then integrate up to that time.',
    'The flow t(t − 2) is negative until minute two and positive afterwards. Integrating to two gives 8/3 − 4 = −4/3 L. The minimum is 5 − 4/3 = 11/3 L.',
  ),
  substitution: task(
    'Accumulate a varying pump rate',
    'A different pump delivers 2t/(1 + t²) litres per minute from t = 0 to t = 2. How much does it deliver over that interval?',
    'L',
    Math.log(5),
    'Set u = 1 + t². Its differential accounts for the numerator. Transform both limits.',
    'The new limits are 1 and 5. The volume is the integral of 1/u from 1 to 5, so it is ln(5) − ln(1) ≈ 1.609 L.',
  ),
  'geometric-series': task(
    'Combine short pulses',
    'A pump delivers 3 litres in its first pulse. Each later pulse delivers 60% of the previous one. What total volume do the pulses approach if the process continues indefinitely?',
    'L',
    7.5,
    'Let S be the total. The part left after the first pulse is a scaled copy of S.',
    'The series has first term 3 and ratio 0.6. Since the ratio is below one, S = 3 + 0.6S gives 0.4S = 3, hence S = 7.5 L.',
  ),
  taylor: task(
    'Estimate a decaying flow',
    'A measured flow follows 10 exp(−t) litres per minute. Use its degree-two Taylor polynomial about zero to estimate the flow at t = 0.2 minutes.',
    'L/min',
    8.2,
    'Begin with 1 + x + x²/2 for exp(x). Substitute the negative time before multiplying by ten.',
    'The quadratic gives 10 × (1 − 0.2 + 0.2²/2) = 10 × 0.82 = 8.2 L/min. The exact flow is about 8.187 L/min, so the approximation is slightly high.',
  ),
} satisfies ChapterTasks
