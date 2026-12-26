import { task, type ChapterTasks } from './task.ts'

export default {
  expressions: task(
    'Price one ride',
    'A bike hire costs 8 tokens to start and 3 more for each full hour. How much does a five-hour ride cost?',
    'tokens',
    23,
    'Only the hourly charge repeats. Substitute 5 for the number of hours.',
    'The bill is 8 + 3h. With h = 5 the charge is 8 + 15 = 23 tokens. The starting fee appears once.',
  ),
  equations: task(
    'Recover a missing time',
    'A receipt shows a bill of 35 tokens for a hire with an 8-token starting fee and 3 tokens per hour. How long was the ride?',
    'h',
    9,
    'Remove the one-off charge, then divide the rest by the hourly price.',
    'From 8 + 3h = 35, subtract 8 to obtain 3h = 27. Dividing by 3 gives h = 9. Nine hours and the fee cost 35 tokens.',
  ),
  inequalities: task(
    'Stay below the budget',
    'A ride costs 8 tokens plus 3 per whole hour. A voucher requires the total to be strictly below 29. What is the greatest permitted number of whole hours?',
    'h',
    6,
    'Check what happens at equality. The voucher excludes that boundary.',
    'The condition 8 + 3h < 29 simplifies to h < 7. Six hours cost 26 tokens. Seven cost exactly 29, so the voucher would fail.',
  ),
  systems: task(
    'Infer the hourly rate',
    'A bike shop charges a fixed fee plus a constant hourly rate. Two hours cost 14 tokens and five hours cost 23. What is the hourly rate?',
    'tokens/h',
    3,
    'Subtract the shorter bill from the longer one. The same starting fee cancels.',
    'Three additional hours cost 23 − 14 = 9 tokens. The rate is 9 ÷ 3 = 3 tokens per hour. Either bill then gives a fixed fee of 8.',
  ),
  powers: task(
    'Compare battery readings',
    'An e-bike starts with 640 watt-hours of stored energy. In a test it retains half its remaining energy every hour. How much remains after three hours?',
    'Wh',
    80,
    'Three successive halvings divide the starting energy by a power of two.',
    'The remaining energy is 640 × (1/2)³ = 640/8 = 80 Wh. An hour-by-hour check gives 320, 160, then 80.',
  ),
  quadratics: task(
    'Find the second rental price',
    'Daily revenue at ticket price p is p(30 − p) tokens in a simplified demand model. A price of 10 raises 200 tokens. What other price gives the same revenue?',
    'tokens',
    20,
    'Set revenue equal to 200 and factor the resulting quadratic. One root is known.',
    'Rearranging gives p² − 30p + 200 = 0, which factors as (p − 10)(p − 20) = 0. At 20 tokens the model predicts ten hires, again raising 200.',
  ),
} satisfies ChapterTasks
