import { task, type ChapterTasks } from './task.ts'

export default {
  'sample-spaces': task(
    'Count alarm states',
    'A part is either defective or good. The sensor can flag it or stay silent. How many status and sensor pairs are possible if all combinations can occur?',
    'pairs',
    4,
    'Draw a table with one row per part status and one column per sensor outcome.',
    'Each of two part statuses pairs with two possible sensor readings. The table has 2 × 2 = 4 cells. They need not be equally probable.',
  ),
  conditional: task(
    'Estimate the miss rate',
    'Among 20 defective parts a sensor flags 18. Given a defective part selected uniformly from these 20, what is the probability of a miss?',
    'probability',
    0.1,
    'Restrict attention to the defective group and count the unflagged parts.',
    'Of the 20 defective parts, 20 − 18 = 2 pass unnoticed. The conditional miss probability is 2/20 = 0.1. Good parts never enter this denominator.',
  ),
  bayes: task(
    'Interpret a warning',
    'In a simulation, 2% of parts are defective. An alarm flags 90% of defective parts and 5% of good ones. Given a flag, what is the probability the part is defective?',
    'probability',
    18 / 67,
    'Imagine 1,000 parts. Count flags in each group, then divide the true flags by all flags.',
    'There are 20 defective and 980 good parts per 1,000 in the model. Expected flags are 18 and 49 respectively. The conditional probability is 18/(18 + 49) ≈ 0.269.',
  ),
  expectation: task(
    'Budget the inspection',
    'A sensor triggers a manual inspection with probability 0.067 on each of 2,000 parts. Each inspection costs 3 tokens. What is the expected total cost?',
    'tokens',
    402,
    'Multiply the expected number of flags by the cost per flag.',
    'Each part contributes an expected 0.067 × 3 tokens. Summing over 2,000 parts gives 2,000 × 0.067 × 3 = 402 tokens. Actual costs fluctuate.',
  ),
  binomial: task(
    'Predict exactly one false alert',
    'Each of four good parts independently triggers a false flag with probability 0.05. What is the probability of exactly one false flag?',
    'probability',
    4 * 0.05 * 0.95 ** 3,
    'Choose which part triggers the flag, then include the probability that the remaining three stay silent.',
    'A particular ordering has probability 0.05 × 0.95³. There are four disjoint choices for the flagged part. The total is 4 × 0.05 × 0.95³ = 0.171475.',
  ),
  sampling: task(
    'Quantify noise across batches',
    'Each of 400 independent simulated parts is defective with probability 0.1. What is the standard deviation of the sample proportion of defective parts?',
    'proportion',
    0.015,
    'Use p(1 − p) for the variance of one binary observation. Divide by the sample size before taking the square root.',
    'The proportion has variance 0.1 × 0.9/400 = 0.000225. Its standard deviation is √0.000225 = 0.015, or 1.5 percentage points.',
  ),
} satisfies ChapterTasks
