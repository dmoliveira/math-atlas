import {
  type ChapterGuides,
  quantity,
  guide,
  frame,
  round,
  teal,
  orange,
  blue,
  ink,
  peach,
  jade,
  lilac,
  box,
  text,
  times,
  ball,
  range,
  columns,
  graph,
} from './paper.tsx'
export default {
  'sample-spaces': guide(
    'Count outcomes of two dice',
    ['Target total', 2, 12, 1, 7],
    (n) => {
      const count = 6 - Math.abs(7 - n)
      return frame(
        <>
          {times(6, (i) => (
            <>
              {text(80 + 36 * i, 16, i + 1, teal, 16)}
              {text(45, 49 + 32 * i, i + 1, blue, 16)}
              {times(6, (j) => (
                <>
                  {box(64 + 36 * i, 35 + 32 * j, 32, 28, i + j + 2 === n ? peach : '#dfeae3', 4)}
                  {text(80 + 36 * i, 50 + 32 * j, i + j + 2, ink, 15)}
                </>
              ))}
            </>
          ))}
          {text(390, 81, 'Total ' + n, ink, 24)}
          {text(390, 125, count + ' / 36', orange, 29)}
          {text(390, 166, 'outcomes', ink, 16)}
        </>,
        'P(sum = ' + n + ') ≈ ' + round((100 * count) / 36, 2) + '%',
        'The rows and columns are individual die results. Each highlighted cell is one ordered way to make the target sum.',
      )
    },
    'Label one die green and one blue. A green 2 with a blue 5 and a green 5 with a blue 2 occupy separate cells. For two fair independent dice all 36 cells have the same chance.',
    'An event collects the cells that meet a condition. Add their probabilities. When every cell is equally likely, this becomes a fraction with the number of favourable cells on top. Listing only the possible sums loses the fact that some sums have many more ways to occur.',
    'Two possible results need not have equal chances. Rolling a total of seven and rolling any other total are two alternatives, yet the first occupies just six of the 36 cells.',
    'You roll two fair independent dice. Given that at least one die shows six, what is the probability the sum is ten? Would the answer change if you were told the green die specifically shows six?',
    'Count cells in the final row or column. Count the shared corner only once.',
    [
      'At least one six selects 6 + 6 − 1 = 11 ordered outcomes. Two, (4, 6) and (6, 4), sum to ten.',
      'The conditional probability is 2/11. If the green die is known to be six, only six ordered outcomes remain.',
      'Only a blue four then gives ten, so the second answer is 1/6. More specific information changed the sample space.',
    ],
  ),
  conditional: guide(
    'Change the group you count',
    ['Minimum score', 1, 6, 1, 4],
    (n) => {
      const even = range(7 - n).filter((i) => (n + i) % 2 === 0).length
      return frame(
        <>
          {text(260, 39, 'A fair die, filtered by its score', teal, 19)}
          {times(6, (i) => {
            const value = i + 1
            return (
              <>
                {box(26 + i * 79, 78, 69, 74, value < n ? '#e2e4df' : value % 2 ? lilac : peach, 12)}
                {text(60 + i * 79, 117, value, value < n ? '#626d67' : ink, 30)}
                {value >= n && ball(60 + i * 79, 174, 5, value % 2 ? blue : orange)}
              </>
            )
          })}
          {text(260, 207, 'Orange outcomes are even', ink, 17)}
        </>,
        'P(even | score ≥ ' + n + ') = ' + even + '/' + (7 - n),
        n === 6
          ? 'Only a six remains possible. It is even, so the conditional probability is one.'
          : 'The condition keeps ' +
              (7 - n) +
              ' possible outcomes. Only these enter the new denominator.',
      )
    },
    'Conditional probability asks a question inside a smaller group. Begin with all possible observations, discard those failing the condition and measure the fraction of what remains that also meets your target.',
    'Written as events, the overlap A ∩ B occupies a fraction P(A ∩ B) of the original space. Divide by the fraction P(B) still available to obtain P(A given B). Multiplying back gives the product rule for an intersection. This also works for unequal weights when you sum probabilities instead of counts.',
    'Conditioning on an event of probability zero makes this elementary ratio undefined. Also keep the order clear. Knowing that a file is large and asking if it is an image differs from reversing the two roles.',
    'From a bag of four blue and three green counters, draw two without replacement. If the second counter is blue, what is the chance the first was green? Compare with the unconditional chance of green first.',
    'Compute the chance of green then blue. For the denominator, add both ways for the second draw to be blue.',
    [
      'Green then blue has probability (3/7)(4/6) = 2/7. Blue then blue has probability (4/7)(3/6) = 2/7.',
      'The second draw is blue with probability 4/7. The conditional chance of green first is (2/7)/(4/7) = 1/2.',
      'Before the second colour was known the chance of green first was 3/7. Knowing that a blue was used leaves three of each colour for the other six positions.',
    ],
  ),
  bayes: guide(
    'Inspect a filter’s alerts',
    ['Faulty items per 1,000', 10, 300, 10, 50],
    (n) => {
      const hit = n * 0.9,
        falsePositive = (1000 - n) * 0.1,
        p = hit / (hit + falsePositive)
      return frame(
        <>
          {text(30, 37, 'All items', ink, 19, 'start')}
          {box(30, 56, 460, 40, lilac, 4)}
          {box(30, 56, n * 0.46, 40, jade, 4)}
          {text(490, 37, n + ' faulty', teal, 18, 'end')}
          {text(30, 136, 'Flagged items', ink, 19, 'start')}
          {box(30, 154, 460, 40, peach, 4)}
          {box(30, 154, p * 460, 40, jade, 4)}
          {text(490, 136, hit + ' true · ' + round(falsePositive) + ' false', ink, 17, 'end')}
        </>,
        'P(fault | flag) ≈ ' + round(100 * p, 1) + '%',
        'Each bar uses its own total. The filter flags 90% of faults and 10% of good items. The green share of alerts depends on how common faults are.',
      )
    },
    'Start with a concrete population. Separate items into faulty and good, then split each group into flagged and unflagged. Even a modest false-alarm rate can produce more alerts than the true faults if the good group is large.',
    'The overlap of faults and alerts can be read in either direction. It is the fraction faulty times the detection rate, or the fraction alerted times the chance of a fault among alerts. Equate those two products and divide by the total alert probability. That reversal is Bayes’ rule.',
    'A 90% detection rate describes what happens among faulty items. It does not say that 90% of alerts identify faults. The number of false alerts and the base rate both matter.',
    'At a factory 2% of components are faulty. A test flags 90% of faults and 10% of good parts. A part is flagged twice. If results are independent conditional on the true state, what is the probability it is faulty?',
    'Imagine 10,000 components. Apply the two flag probabilities within each group twice.',
    [
      'There are 200 faulty and 9,800 good components in the model population. Of the faulty group, 200 × 0.9² = 162 are expected to be flagged twice.',
      'The good group contributes 9,800 × 0.1² = 98 double flags. Among double flags, the faulty share is 162/260 ≈ 62.31%.',
      'The squaring step depends on conditional independence. If the second test simply repeats a cached first result, it supplies no new evidence.',
    ],
  ),
  expectation: guide(
    'Move probability between two payoffs',
    ['Chance of +8 (%)', 0, 100, 5, 40],
    (n) => {
      const p = n / 100
      return frame(
        columns([100 - n, n], ['−2 points', '+8 points'], 1, 100),
        'Mean payoff = ' + quantity(n / 10 - 2, 'point'),
        'The bars show percentages. Multiply each possible payoff by its share of trials. The weighted average crosses zero at a 20% chance of the larger payoff.',
      )
    },
    'Imagine a long record of scores. If 40 outcomes out of 100 give eight points and 60 lose two points, the total is 320 − 120 = 200. Dividing by 100 gives an average of two points per play.',
    'Replace relative frequencies with probabilities to obtain the expected value. This is a balance point of the distribution. It can lie between possible outcomes. Expectations add across variables with finite means even if the variables are dependent, because totals can be averaged one component at a time.',
    'Two games can have the same expected score and very different spreads. A constant score of two and a game paying either −2 or 8 at the right probabilities share a mean without sharing a risk profile.',
    'A random permutation assigns four labelled parcels to four numbered shelves. What is the expected number of correctly placed parcels? Explain why dependence between placements causes no problem.',
    'Create an indicator equal to one when a particular parcel lands on its own shelf.',
    [
      'Each parcel has probability 1/4 of landing on its shelf. Its indicator therefore has mean 1/4.',
      'The number correct is the sum of the four indicators. By linearity its mean is 4 × 1/4 = 1.',
      'Once three parcels are correctly placed, the last must be correct too. The indicators are dependent, yet adding their means still works.',
    ],
  ),
  binomial: guide(
    'Count successes in six trials',
    ['Success probability', 0, 1, 0.05, 0.5],
    (p) => {
      const v = [1, 6, 15, 20, 15, 6, 1].map((c, k) => c * p ** k * (1 - p) ** (6 - k))
      return frame(
        columns(v, range(7), v.indexOf(Math.max(...v)), Math.max(...v), 3),
        'Expected count = ' + round(6 * p) + ' · P(3) ≈ ' + round(v[3], 4),
        'Each bar represents an exact count from zero to six. The highlighted bar is one most likely count. The probabilities sum to one.',
      )
    },
    'Suppose each of six independent trials succeeds with probability p. A particular sequence with two successes has probability p²(1 − p)⁴. Moving the successes to different positions leaves that product unchanged.',
    'To get the chance of exactly two, count how many pairs of positions can carry the successes. Six choices for one position and five for another count every pair twice. There are 15 possible pairs. The binomial coefficient extends this counting argument to any number of successes.',
    'The binomial model needs a fixed number of trials, independent results and one common success probability. Sampling a small group without replacement changes the next probability after each draw.',
    'Four independent devices each work with probability 0.8. A system needs at least three working devices. What is the success probability? What happens if one common failure disables all four with probability 0.1 before they start?',
    'Add exactly three and exactly four. Then condition on escaping the common failure.',
    [
      'Exactly three work with probability 4 × 0.8³ × 0.2 = 0.4096. All four work with probability 0.8⁴ = 0.4096.',
      'These cases are disjoint, so the system succeeds with probability 0.8192.',
      'If the individual probabilities apply after surviving the common event, multiply by 0.9. The result is 0.73728. The common event creates dependence in the unconditional outcomes.',
    ],
  ),
  sampling: guide(
    'Narrow the distribution of a mean',
    ['Sample size n', 1, 64, 1, 9],
    (n) => {
      const p = graph(-6, 6, 0, 1.65, 2, 0.4),
        s = 2 / Math.sqrt(n)
      const density = (v: number) => (x: number) =>
        Math.exp(-0.5 * (x / v) ** 2) / (v * Math.sqrt(2 * Math.PI))
      return frame(
        p.draw(
          <>
            {p.area(density(s), -s, s, '#c7e7dc')}
            {p.curve(density(2), blue, -6, 6, true, 2)}
            {p.curve(density(s))}
          </>,
        ),
        'Standard error ≈ ' + round(s, 3),
        'Here each observation is independent and normal with mean zero and standard deviation 2. The dashed curve represents one observation. Shading spans one standard error on either side of zero.',
      )
    },
    'One sample mean is a number. Imagine drawing many samples of the same size and computing a mean each time. These means form a new distribution. Its standard deviation measures how much the estimate varies across repeated samples.',
    'For independent observations of variance σ² the sum has variance nσ². Dividing the sum by n scales its variance by 1/n². The mean therefore has variance σ²/n and standard deviation σ/√n. Quadrupling the sample size halves this standard error.',
    'A large sample can still be biased. Repeated readings from a miscalibrated instrument can cluster tightly around the wrong value. Correlated observations also undermine the independence calculation.',
    'An instrument has independent reading noise with standard deviation 6 and a fixed bias of +1. Compare the root mean squared error of the average for n = 9 and n = 36. Can more readings alone push this error below 1?',
    'Mean squared error equals variance plus squared bias. Averaging leaves the fixed bias intact.',
    [
      'At n = 9 the mean has variance 36/9 = 4. Adding the squared bias gives 5, so the root mean squared error is √5 ≈ 2.236.',
      'At n = 36 the variance falls to 1. The resulting error is √2 ≈ 1.414.',
      'The error is √(1 + 36/n). It approaches 1 from above. Reducing the bias requires calibration or another correction.',
    ],
  ),
} satisfies ChapterGuides
