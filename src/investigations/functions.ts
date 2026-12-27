import type { Investigation } from './model.ts'

export default {
  introduction:
    'An activity counter reads 100 at the start and 120 a day later. One forecast adds 20 each day. The other multiplies by 1.2. Build each model, check the time labels and design an observation that will distinguish the two forecasts.',
  stages: {
    mapping: {
      idea: 'Let d count completed days since the initial reading. Each model must assign a single prediction to each allowed d. If two predictions agree at one input, the graphs intersect there. Agreement at finitely many inputs still leaves many possibilities for the rest of the graph.',
      decision: [
        'Which set of inputs describes an end-of-day log that includes the starting reading?',
        [
          '0, 1, 2, 3, …',
          'Zero identifies the start. Each subsequent input counts another complete day.',
        ],
        ['1, 2, 3, …', 'This drops the starting value. The model needs the initial reading at day zero.'],
        [
          'Every real number',
          'A continuous model may interpolate between days. The log itself has no readings for partial or negative days.',
        ],
      ],
      task: [
        'Find the first disagreement',
        'The models are A(d) = 100 + 20d and B(d) = 100 × 1.2ᵈ. On which whole day do their predictions first differ?',
        'Make a short table starting at zero. Use the previous day’s value to calculate the next one for B.',
        [
          'At day zero both models give 100. At day one both give 120.',
          'On day two A gives 140 and B gives 120 × 1.2 = 144. The first difference appears on day two.',
          'One observation at day two could distinguish these exact models. If the reading were 142, both exact forecasts would fail.',
        ],
        2,
      ],
    },
    slope: {
      idea: 'For the additive forecast the slope is 20 counts per day. For the multiplicative forecast, the fraction added is fixed but the base changes. The slope of a line connecting two observations is an average rate across that interval. It can hide changes in the individual daily increments.',
      decision: [
        'The multiplicative forecast gives 120 on day one and 172.8 on day three. Which expression gives the average daily change?',
        ['(172.8 − 120)/(3 − 1)', 'The change in reading is spread over the two elapsed days.'],
        ['(172.8 − 120)/3', 'The interval starts at day one. Only two days pass between the readings.'],
        ['172.8/120', 'This is a growth factor across the interval. It has no units of counts per day.'],
      ],
      task: [
        'Measure the average rate',
        'What is the average increase in counts per day from day one at 120 to day three at 172.8?',
        'Subtract the readings and divide by the difference between the day numbers.',
        [
          'The net change is 52.8 counts over two days, giving 26.4 counts per day.',
          'Day two gives 144. The daily increases are 24 and 28.8, whose average is 26.4.',
          'The average exceeds the additive forecast’s constant slope of 20. A single straight line through these readings would miss the value on day two.',
        ],
        26.4,
      ],
    },
    transformations: {
      idea: 'The dashboard’s date axis starts two days before monitoring begins. A forecast f with initial value f(0) must now display that value at day two. Translating the graph shifts each point to the right by two days. A separate correction for a constant display offset would move it vertically.',
      decision: [
        'Which formula delays a forecast f by two days and then adds a five-count display offset?',
        [
          'g(d) = f(d − 2) + 5',
          'Calendar day two corresponds to elapsed day zero. The offset is applied to the output after the forecast.',
        ],
        [
          'g(d) = f(d + 2) + 5',
          'This advances the forecast. At calendar day two it would already show the fourth day’s prediction.',
        ],
        [
          'g(d) = f(d − 2 + 5)',
          'This treats five counts as five days. A display offset changes the output, which has different units.',
        ],
      ],
      task: [
        'Read the delayed display',
        'Monitoring starts on calendar day two. The forecast adds 20 each day to its starting value of 100. The display adds five counts. What reading appears on calendar day six?',
        'Subtract the starting day before using the forecast.',
        [
          'Four days have elapsed. The underlying forecast is 100 + 4 × 20 = 180.',
          'The display adds five, giving 185 counts.',
          'On day two the display would have shown 105. The difference between the two displayed readings is 80, consistent with four days of growth.',
        ],
        185,
      ],
    },
    composition: {
      idea: 'Let A(x) = x + 20 and B(x) = 1.2x describe one day of each type of update. A test run applies both updates. The composition B(A(x)) multiplies the added 20 as well as the old reading. Reversing the order changes how much that added amount contributes.',
      decision: [
        'Which rule applies the 20% increase before the fixed addition?',
        [
          'A(B(x)) = 1.2x + 20',
          'The inner rule runs first. Only the original value gets multiplied by 1.2.',
        ],
        ['B(A(x)) = 1.2(x + 20)', 'This adds the fixed amount before applying the growth factor.'],
        [
          'A(x) + B(x) = 2.2x + 20',
          'This adds two predictions, counting the original reading twice. Composition passes one output into the next rule.',
        ],
      ],
      task: [
        'Quantify the order effect',
        'Starting at 140, how many more counts result from adding 20 before multiplying by 1.2 than from multiplying first and adding afterwards?',
        'Compare the two final readings, then simplify the difference for a general starting value.',
        [
          'Adding first produces 160 × 1.2 = 192. Multiplying first gives 168 + 20 = 188.',
          'The difference is four counts. In general, 1.2(x + 20) − (1.2x + 20) = 4.',
          'The order effect comes entirely from applying the 20% growth to the extra 20. It is independent of the starting value.',
        ],
        4,
      ],
    },
    exponentials: {
      idea: 'The repeated factor in the multiplicative forecast is 1.2. Each interval applies that factor once. Instead of calculating every day from the start, take the ratio of two readings. Powers of the common base cancel, leaving only the factors between the two dates.',
      decision: [
        'By what factor does B(d) = 100 × 1.2ᵈ grow from day two to day five?',
        [
          '1.2³',
          'The interval contains three updates. The ratio B(5)/B(2) cancels the first two factors.',
        ],
        ['1.2⁵', 'This compares day five with the starting value at day zero.'],
        [
          '1 + 3 × 0.2',
          'This calculates three increases of 20% of the day-two value. Each increase actually uses the latest value.',
        ],
      ],
      task: [
        'Forecast from a later starting point',
        'The day-two reading is 144. If the counter grows by 20% per day, what is its predicted value on day five? Keep fractional counts in the model.',
        'Apply the three-day factor to the day-two reading.',
        [
          'Three daily updates multiply a reading by 1.2³ = 1.728.',
          'The day-five forecast is 144 × 1.728 = 248.832.',
          'Starting at day zero gives 100 × 1.2⁵, the same prediction. The fractional value represents a model estimate for a whole-number count.',
        ],
        248.832,
      ],
    },
    logarithms: {
      idea: 'A threshold question reverses the prediction. To reach 250 from 100 the reading must grow by a factor of 2.5. A logarithm gives the exponent that produces this factor. The actual log records whole days, so check the first integer that meets or exceeds the threshold.',
      decision: [
        'Which expression gives the real crossing time for 100 × 1.2ᵈ = 250?',
        ['ln(2.5)/ln(1.2)', 'Taking logarithms of 1.2ᵈ = 2.5 gives d ln(1.2) = ln(2.5).'],
        [
          'ln(250)/ln(1.2)',
          'This would be a forecast starting at one. Divide by the starting reading of 100 first.',
        ],
        [
          'ln(1.2)/ln(2.5)',
          'This reverses the ratio. Raising 1.2 to that power would give a factor far smaller than 2.5.',
        ],
      ],
      task: [
        'Set the alert day',
        'The counter starts at 100 and grows by 20% per day. On which whole day will it first reach or exceed 250?',
        'Compare the day-five and day-six predictions. The model is increasing.',
        [
          'The continuous threshold is at ln(2.5)/ln(1.2) ≈ 5.026 days. Round up to the next whole day.',
          'Day five gives 248.832 and day six gives 298.5984. The first alert is on day six.',
          'An additive increase of 20 each day would reach 260 on day eight. The model choice changes the alert date by two days.',
        ],
        6,
      ],
    },
  },
  conclusion: [
    'Design a decisive observation',
    'The instrument can report a reading up to three counts too high or too low. Assume either A(d) = 100 + 20d or B(d) = 100 × 1.2ᵈ is exact before measurement error. What is the earliest whole day on which a single reading can always distinguish the two? Explain how to classify a reading of 171 that day.',
    'Draw an interval of radius three around each prediction. Look for the first day with disjoint intervals.',
    [
      'The predictions coincide on days zero and one. On day two, their values 140 and 144 give overlapping intervals [137, 143] and [141, 147].',
      'Day three gives 160 and 172.8, so the intervals are [157, 163] and [169.8, 175.8]. There is no overlap.',
      'A reading of 171 belongs only to the second interval, supporting B under the stated assumptions. A reading in the gap would contradict both models or the error bound.',
    ],
  ],
} satisfies Investigation
