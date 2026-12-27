import type { Investigation } from './model.ts'

export default {
  introduction:
    'A sensor flags 18 of 20 defective parts and 49 of 980 good parts. Use this run to build a probability model. Decide how much the alarm tells you about an individual part and what the factory should pay to inspect flagged items.',
  stages: {
    'sample-spaces': {
      idea: 'Pick one of the 1,000 parts uniformly. Each has a true condition and an alarm result. The four combinations divide the sample into disjoint groups. A good part that stays silent belongs to neither the defective group nor the flagged group.',
      decision: [
        'Which count belongs in the cell for a good part that triggered no flag?',
        ['980 − 49', 'Start with all good parts and remove the good parts that triggered a false alarm.'],
        ['1,000 − 67', 'This counts every silent part, including two defective ones.'],
        ['20 − 18', 'This counts defective parts that were missed. Their condition is different.'],
      ],
      task: [
        'Complete the table',
        'Among 1,000 parts, 20 are defective. The sensor flags 18 defective parts and 49 good ones. How many good parts remain unflagged?',
        'Subtract the number of false flags from the number of good parts.',
        [
          'The good group has 1,000 − 20 = 980 members. Of these, 49 are flagged, so 931 remain unflagged.',
          'The other three cells are 18 true flags, two missed defects and 49 false flags.',
          'Adding all four counts gives 18 + 2 + 49 + 931 = 1,000. Every part has been counted once.',
        ],
        931,
      ],
    },
    conditional: {
      idea: 'A silent sensor changes the relevant sample. The question now concerns only the 933 parts that produced no alarm. Two of those parts were defective. Dividing by the conditional group tells you the risk among silent parts. Dividing by the defective group tells you how often the sensor misses a defect.',
      decision: [
        'Which denominator belongs in the probability of a defect given silence?',
        [
          '933 silent parts',
          'Restrict the sample to parts for which the sensor stays silent. The two missed defects lie in this group.',
        ],
        [
          '20 defective parts',
          'This gives the chance of silence given a defect. It reverses the condition.',
        ],
        [
          '1,000 tested parts',
          'This gives the joint probability of silence and a defect in the original sample.',
        ],
      ],
      task: [
        'Estimate the risk after silence',
        'A part is selected uniformly from the 933 silent results. Two of these are defects. What percentage of silent results are defective? Enter the percentage as a number.',
        'Convert 2/933 into a percentage by multiplying by 100.',
        [
          'The conditional probability is 2/933. Multiplying by 100 gives approximately 0.214%.',
          'The miss rate among defective parts is 2/20 = 10%. The two percentages describe different populations.',
          'The low probability after silence reflects the fact that most parts were good to begin with.',
        ],
        200 / 933,
      ],
    },
    bayes: {
      idea: 'Treat the observed detection rate of 90% and false-positive rate of 5% as fixed. A new batch has twice the prevalence of defects, four percent. The sensor performs the same way within each group, but the groups have new sizes. The composition of the flagged group therefore changes.',
      decision: [
        'In the new batch, which expression gives the joint probability of a defect and a flag?',
        [
          '0.04 × 0.90',
          'A part must be defective first. Then it must trigger a flag under the defective-part rule.',
        ],
        [
          '0.96 × 0.05',
          'This gives the probability of a false flag on a good part. It belongs in the total flag rate.',
        ],
        [
          '0.90 ÷ 0.04',
          'A probability cannot exceed one. The likelihood needs to be weighted by the prevalence.',
        ],
      ],
      task: [
        'Update the chance of a true flag',
        'With 4% defective parts, 90% detection and a 5% false-positive rate, what fraction of flags correspond to defects?',
        'Imagine a new batch of 1,000 parts. Count each type of flag and divide by the total flags.',
        [
          'There are 40 defective parts in the model. They produce 40 × 0.90 = 36 true flags on average.',
          'The 960 good parts produce 960 × 0.05 = 48 false flags. The conditional probability is 36/(36 + 48) = 3/7.',
          'The original probability was 18/67. A changed population alters the meaning of an alarm even when the sensor’s two rates stay fixed.',
        ],
        3 / 7,
      ],
    },
    expectation: {
      idea: 'Return to the original population with 2% defects. An inspection costs three tokens for every flag. A defect that passes unnoticed costs a further 100 tokens. The average total cost is the sum of the expected inspection cost and the expected missed-defect cost.',
      decision: [
        'Which calculation gives the expected cost for 1,000 parts with the original rates?',
        [
          '3 × 67 + 100 × 2',
          'Every flag triggers an inspection, and two defects escape inspection on average.',
        ],
        ['3 × 49 + 100 × 2', 'The 18 true flags also cost three tokens each to inspect.'],
        [
          '3 × 67 + 100 × 20',
          'Only missed defects carry the additional cost. The other 18 were flagged.',
        ],
      ],
      task: [
        'Price the inspection policy',
        'With 67 flags and two missed defects per 1,000 parts in expectation, find the total expected cost in tokens. Inspections cost three and each missed defect costs 100.',
        'Add the two expected cost contributions.',
        [
          'The expected inspection cost is 67 × 3 = 201 tokens. Missed defects contribute 2 × 100 = 200 tokens.',
          'The expected total is 401 tokens. A new batch may cost more or less.',
          'Per item, the weighted cost is 0.067 × 3 + 0.002 × 100 = 0.401 tokens. Multiplying by 1,000 gives the same result.',
        ],
        401,
      ],
    },
    binomial: {
      idea: 'Take ten independent new parts from a population with the original rates. Every part triggers a flag with probability 0.067. The binomial count models the number of flags. For the chance of at least one, the only excluded outcome is a run of ten silent results.',
      decision: [
        'Which expression gives the probability of no flags in ten independent tests?',
        ['0.933¹⁰', 'The silent probability is 1 − 0.067. Independence lets us multiply ten copies.'],
        ['0.067¹⁰', 'This is the probability that all ten parts trigger flags.'],
        [
          '1 − 10 × 0.067',
          'Ten times the flag probability is an expected count. It is not the chance of at least one flag.',
        ],
      ],
      task: [
        'Predict an interruption',
        'The chance of a flag is 0.067 on each of ten independent tests. What is the probability of at least one flag?',
        'Subtract the probability of ten silent tests from one.',
        [
          'The probability of ten silent results is (1 − 0.067)¹⁰ ≈ 0.499823.',
          'Its complement is about 0.500177. About half of these batches will need at least one inspection.',
          'The mean count is 0.67. Some interrupted batches have several flags, so the mean count exceeds the probability of any flag.',
        ],
        1 - 0.933 ** 10,
      ],
    },
    sampling: {
      idea: 'Represent each result as one for a flag and zero for silence. The average is the sample proportion. Under independent testing with flag probability p, a single result has variance p(1 − p). Divide that variance by the sample size, then take the square root to obtain the standard deviation of the average.',
      decision: [
        'Which expression gives the standard error of the flag proportion in 1,000 independent tests?',
        [
          '√(0.067 × 0.933/1,000)',
          'The single-test variance is divided by the number of tests before taking its square root.',
        ],
        [
          '√(0.067 × 0.933)/1,000',
          'This divides the standard deviation by the full sample size. The divisor should be the square root of the size.',
        ],
        [
          '√(1,000 × 0.067 × 0.933)',
          'This measures the spread of the count. Divide that spread by 1,000 for the proportion.',
        ],
      ],
      task: [
        'Estimate the uncertainty in the flag rate',
        'For 1,000 independent tests with flag probability 0.067, find the standard error of the flag proportion in percentage points.',
        'Calculate the standard error as a proportion, then multiply by 100.',
        [
          'The variance of the proportion is 0.067 × 0.933/1,000 = 0.000062511.',
          'Its square root is about 0.007906. Expressed in percentage points the standard error is about 0.791.',
          'That spread describes repeated samples. It does not guarantee that a particular observed percentage is within 0.791 points of the model.',
        ],
        100 * Math.sqrt((0.067 * 0.933) / 1000),
      ],
    },
  },
  conclusion: [
    'Decide when to change the alarm',
    'A stricter setting catches 75% of defects and flags 2% of good parts. Compare it with the original 90% and 5% rates at 2% prevalence. Each flag costs three tokens. Find the missed-defect cost at which the two settings tie. Which one wins if a missed defect costs 100 tokens?',
    'Use expected counts for 1,000 parts. Compare the savings from fewer inspections with the cost of more missed defects.',
    [
      'The stricter setting produces 15 true flags and 19.6 false flags in expectation. It misses five defects. The original produces 67 flags and misses two.',
      'The stricter rule saves 3 × (67 − 34.6) = 97.2 tokens on inspections but misses three extra defects. The costs tie at 97.2/3 = 32.4 tokens per miss.',
      'At 100 tokens the stricter setting costs 103.8 + 500 = 603.8 tokens, compared with 401 for the original. The original is cheaper. The fractional counts describe averages across repeated batches.',
    ],
  ],
} satisfies Investigation
