import { task, type ChapterTasks } from './task.ts'

export default {
  mapping: task(
    'Apply the counter rule',
    'A counter starts at 100 on day zero. An additive model gives f(d) = 100 + 20d. What reading does the model assign to day three?',
    'counts',
    160,
    'The input counts elapsed days. Day zero adds nothing.',
    'Substitute d = 3. The output is 100 + 20 × 3 = 160. A table for days zero through three reads 100, 120, 140, 160.',
  ),
  slope: task(
    'Measure the observed rate',
    'A counter reads 140 on day two and 220 on day six. What was the average daily increase between those readings?',
    'counts/day',
    20,
    'Count the elapsed intervals between the dates. Mark each interval on a timeline.',
    'The difference in readings is 220 − 140 = 80 over 6 − 2 = 4 days. The slope is 80/4 = 20 counts per day.',
  ),
  transformations: task(
    'Correct a late start',
    'A dashboard uses f(d) = 100 + 20d. Tracking actually began two days late. A corrected curve uses g(d) = f(d − 2) for d ≥ 2. What should it display on day five?',
    'counts',
    160,
    'Find which day on the original curve corresponds to day five on the shifted curve.',
    'Evaluate the inner expression first. Day five on g corresponds to day three on f. The correct reading is 100 + 20 × 3 = 160.',
  ),
  composition: task(
    'Audit the update order',
    'A counter first adds 20 to its reading, then multiplies the new value by 1.2. Starting from 100, what is the output after one update?',
    'counts',
    144,
    'Apply the two rules in their stated order. The multiplier acts on the updated value.',
    'Adding 20 gives 120. Multiplication then gives 1.2 × 120 = 144. Reversing the order would give 120 + 20 = 140, a different rule.',
  ),
  exponentials: task(
    'Forecast day three',
    'A counter starts at 100 and increases by 20% of its current value each day. What reading does this model predict three days later?',
    'counts',
    172.8,
    'A 20% increase retains the current amount and adds a fifth. Use the same factor three times.',
    'The daily multiplier is 1.2. After three full days the model predicts 100 × 1.2³ = 172.8. The successive increments are 20, 24 and 28.8.',
  ),
  logarithms: task(
    'Time a doubling',
    'A continuous forecast is f(t) = 100 × 1.2ᵗ. At what real time does the forecast first reach 200?',
    'days',
    Math.log(2) / Math.log(1.2),
    'Isolate the exponential factor. Taking logarithms on both sides brings down the exponent.',
    'Divide by 100 to obtain 1.2ᵗ = 2. Thus t = ln(2)/ln(1.2) ≈ 3.802 days. A dashboard checked only at whole days first shows at least 200 on day four.',
  ),
} satisfies ChapterTasks
