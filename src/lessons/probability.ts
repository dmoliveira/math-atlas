import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  'sample-spaces': {
    goal: 'Choose a sample space, count an event without double counting and distinguish equally likely outcomes from grouped results.',
    recall: [
      'If you flip a coin twice, how many ordered records can you make with the letters H and T?',
      'The first letter has two choices and each allows two choices for the second. The four records are HH, HT, TH and TT.',
    ],
    concept: [
      'Count the outcomes at the right level',
      'A sample space lists the outcomes of an experiment. Give each elementary outcome its own probability. For a fair die, the six faces are equally likely. For the sum of two fair dice, the eleven possible totals have different probabilities because different numbers of ordered pairs produce them.',
      'An event can contain several outcomes. For two events that overlap, adding their counts includes the shared outcomes twice. Subtract the overlap once to count their union. For an event described as at least one, it can be easier to count the complementary event in which none occur.',
    ],
    comparison: {
      caption: 'Sums of two independent fair six-sided dice',
      columns: ['Total', 'Ordered pairs', 'Probability'],
      rows: [
        ['2', '(1, 1)', '1/36'],
        ['4', '(1, 3), (2, 2), (3, 1)', '3/36'],
        ['7', 'Six pairs from (1, 6) to (6, 1)', '6/36'],
      ],
      observation:
        'There are 36 equally likely ordered pairs. The grouped event “sum seven” has six times the probability of “sum two”.',
    },
    example: {
      title: 'Count a union with an overlap',
      problem:
        'Choose one of the numbers 1 through 30 uniformly. What is the probability it is divisible by two or by five, including numbers divisible by both?',
      steps: [
        [
          'Count each event',
          'The even numbers run from two to thirty in steps of two. Multiples of five run from five to thirty in steps of five.',
          tex`|A|=15,\quad |B|=6`,
        ],
        [
          'Find the overlap',
          'Numbers divisible by both are multiples of ten. The shared outcomes are ten, twenty and thirty.',
          tex`|A\cap B|=3`,
        ],
        [
          'Use the union count',
          'Subtract the three outcomes counted twice. Divide the corrected count by the thirty equally likely possibilities.',
          tex`P(A\cup B)=\frac{15+6-3}{30}=\frac35`,
        ],
      ],
      check:
        'Among each block of ten consecutive numbers there are five even numbers and one additional multiple of five ending in five. The three blocks give eighteen qualifying outcomes.',
    },
    exercises: [
      [
        'Count a complement',
        'A fair six-sided die is rolled once. What is the probability the result is greater than two?',
        'Remove the outcomes one and two from the sample space.',
        [
          'Four of the six equally likely faces are greater than two.',
          'The probability is 4/6 = 2/3. The complementary probability is 2/6.',
        ],
        2 / 3,
      ],
      [
        'Combine events',
        'A card is chosen uniformly from cards numbered 1 to 24. Find the probability the number is a multiple of three or four.',
        'The overlap consists of multiples of twelve.',
        [
          'There are eight multiples of three, six multiples of four and two multiples of twelve.',
          'The union has 8 + 6 − 2 = 12 members. Its probability is 12/24 = 1/2.',
        ],
        0.5,
      ],
      [
        'Check a sample space',
        'A student counts the possible numbers of heads in two fair tosses as 0, 1 and 2 and assigns probability 1/3 to each. Explain the error.',
        'Write the ordered records behind each count.',
        [
          'Only TT gives zero heads. Only HH gives two. Both HT and TH give exactly one.',
          'The four records are equally likely, giving probabilities 1/4, 1/2 and 1/4 for the three counts.',
        ],
      ],
    ],
    connection: [
      'sets',
      'The counting rule for a union is an instance of inclusion and exclusion. The same accounting works for overlapping groups of files, users and test cases.',
    ],
  },
  conditional: {
    goal: 'Find a conditional probability by restricting the sample space, compare both directions of conditioning and check independence.',
    recall: [
      'Of 40 students, 16 take physics and four of those also take music. What fraction of the physics students take music?',
      'The relevant group is the 16 physics students. Four of these take music, so the fraction is 4/16 = 1/4.',
    ],
    concept: [
      'Ask which group you are looking inside',
      'In P(A | B), the vertical bar means “given”. Only outcomes in B are still possible. The numerator counts the outcomes satisfying both A and B. The denominator counts all the outcomes in B. When the observations have equal weight, you can use counts instead of probabilities.',
      'Switching the order leaves the overlap unchanged and replaces the denominator. This is why the two directions need separate calculations. If P(A | B) equals P(A) for a positive-probability event B, knowing B leaves the chance of A unchanged. That is the independence condition.',
    ],
    comparison: {
      caption: 'A school with 80 students, 20 in physics and 12 in music',
      columns: ['Question', 'Relevant group', 'Probability with six in both'],
      rows: [
        ['Music given physics', '20 physics students', '6/20 = 0.30'],
        ['Physics given music', '12 music students', '6/12 = 0.50'],
        ['Both subjects', 'All 80 students', '6/80 = 0.075'],
      ],
      observation:
        'All three numerators refer to the same six students. The question decides which total to use.',
    },
    example: {
      title: 'Use a production log to test independence',
      problem:
        'A factory made 200 parts. The morning shift made 80 of them and the afternoon shift made 120. Ten morning parts and fifteen afternoon parts failed inspection. Does the observed failure rate depend on the shift?',
      steps: [
        [
          'Find the overall rate',
          'There were 25 failures in the full batch. Treat a randomly selected part from these 200 as the experiment.',
          tex`P(F)=\frac{25}{200}=\frac18`,
        ],
        [
          'Restrict to each shift',
          'Within the morning group, ten out of eighty failed. The afternoon group has fifteen failures out of 120.',
          tex`P(F\mid M)=10/80,\quad P(F\mid A)=15/120`,
        ],
        [
          'Compare the rates',
          'Both conditional rates equal one eighth. For this batch, failure and shift are independent under uniform selection.',
          tex`P(F\cap M)=10/200=(1/8)(80/200)`,
        ],
      ],
      check:
        'There were more failures in the afternoon because more parts were produced. The observed fractions match. A new batch could have different conditional rates.',
    },
    exercises: [
      [
        'Choose the denominator',
        'A survey has 90 responses. Thirty people cycle to work and twelve of these also take the train. What is the probability of taking the train given cycling?',
        'Restrict the group to cyclists.',
        [
          'Among the thirty cyclists, twelve also take the train.',
          'The conditional probability is 12/30 = 0.4. Dividing by 90 would give the joint probability for both.',
        ],
        0.4,
      ],
      [
        'Update after a draw',
        'An urn contains three red and five white counters. A white counter is drawn and kept out. What is the probability that the next draw is red?',
        'Update both the total and the number of red counters.',
        [
          'Seven counters remain. All three red ones are still present.',
          'The probability is 3/7. Before the first draw it was 3/8, so the information changes the estimate.',
        ],
        3 / 7,
      ],
      [
        'Check independence',
        'A fair die is rolled once. Let A mean an even result and B mean a result greater than three. Are the two events independent?',
        'Inside B, list the three possible faces and count the even ones.',
        [
          'The event B leaves 4, 5 and 6. Two are even, so P(A | B) = 2/3.',
          'Without B the chance of an even result is 3/6 = 1/2. The conditional probability differs, so the events are dependent.',
        ],
      ],
    ],
    connection: [
      'bayes',
      'If you know the chance of an observation given a cause, Bayes’ rule combines it with the frequency of the cause to reverse the conditioning.',
    ],
  },
  bayes: {
    goal: 'Use a prior and two likelihoods to calculate a posterior probability, then check what a base-rate change does to it.',
    recall: [
      'A bag holds 100 cards. Ten are marked. What is the chance of drawing a marked card before you see it?',
      'There are ten marked cards among 100 choices. The probability 10/100 = 0.1 is the starting probability, also called the prior.',
    ],
    concept: [
      'Build the denominator from all causes',
      'Let F mean a faulty part and A mean an alarm. The prior P(F) measures how often faults occur before you see the alarm. The likelihood P(A | F) measures how often the alarm sounds on faulty parts. Their product is the chance that a part is faulty and triggers an alarm.',
      'The alarm can also sound on a working part. Add that second joint probability to obtain P(A). Dividing the fault-and-alarm probability by the total alarm probability gives P(F | A), the posterior. A large population of working parts can produce many alarms even when its false-alarm rate is small.',
    ],
    comparison: {
      caption: 'Expected alarms per 1,000 parts with 80% detection and 10% false alarms',
      columns: ['Fault rate', 'True and false alarms', 'Fault among alarms'],
      rows: [
        ['1%', '8 true, 99 false', '8/107 ≈ 7.5%'],
        ['10%', '80 true, 90 false', '80/170 ≈ 47.1%'],
        ['50%', '400 true, 50 false', '400/450 ≈ 88.9%'],
      ],
      observation:
        'The test has the same performance in every row. Changing the starting fault rate changes the fraction of alarms caused by real faults.',
    },
    example: {
      title: 'Trace an alert to one of two servers',
      problem:
        'Server A handles 70% of requests and times out on 2% of them. Server B handles the other 30% and times out on 8%. Given a timeout, what is the probability that B handled the request?',
      steps: [
        [
          'Count the two routes',
          'Imagine 10,000 requests. A handles 7,000 and B handles 3,000. Apply each timeout rate to its own group.',
          tex`7000(0.02)=140,\quad 3000(0.08)=240`,
        ],
        [
          'Pool the timeouts',
          'A timeout can come from either server. The total expected number of timeouts is 380.',
          tex`P(T)=0.7(0.02)+0.3(0.08)=0.038`,
        ],
        [
          'Condition on the observed timeout',
          'Server B accounts for 240 of the 380 expected timeouts. The probability is about 63.2%.',
          tex`P(B\mid T)=\frac{240}{380}=\frac{12}{19}`,
        ],
      ],
      check:
        'A timeout is four times as likely on B as on A. The original odds B to A are 3 to 7. Multiplying those odds by four gives 12 to 7, or the same probability 12/19.',
    },
    exercises: [
      [
        'Reverse the question',
        'A sensor flags 16 faulty items and four working items. Given a flag, what is the probability the item is faulty?',
        'Count all flags, including false alarms.',
        [
          'The restricted group contains 16 + 4 = 20 flagged items.',
          'Of those, sixteen are faulty. The probability is 16/20 = 0.8.',
        ],
        0.8,
      ],
      [
        'Use a prior',
        'Five percent of parts are faulty. A test detects 90% of faults and flags 5% of working parts. Given a flag, find the probability of a fault.',
        'Imagine 2,000 parts, of which 100 are faulty.',
        [
          'Expect 90 flags from the 100 faulty parts. The other 1,900 parts produce 95 false flags.',
          'Of the 185 flags, 90 are true. The posterior is 90/185 = 18/37, about 0.486.',
        ],
        18 / 37,
      ],
      [
        'Explain the base rate',
        'An alarm catches every fault and flags one in ten good parts. Can most alarms still be false? Construct a population that shows it.',
        'Make the faulty group very small compared with the working group.',
        [
          'Take one faulty part and 100 working parts. The test detects the fault and produces ten false alarms.',
          'Ten of the eleven alerts are false. Complete detection alone gives no guarantee about the proportion of true alerts.',
        ],
      ],
    ],
    connection: [
      'classification',
      'A classifier’s precision is the fraction of its positive predictions that are correct. It is a conditional probability with the predicted positives as the denominator.',
    ],
  },
  expectation: {
    goal: 'Calculate the expectation, variance and standard deviation of a discrete distribution and interpret their units.',
    recall: [
      'A fair coin pays two points on heads and eight on tails. What is the average of the two possible rewards?',
      'The two scores have equal probability, so their average is (2 + 8)/2 = 5 points. A single toss always pays either two or eight.',
    ],
    concept: [
      'Measure a typical value and a typical spread',
      'Expectation is a weighted average. Multiply each possible value by its probability and add. The result predicts the long-run average over independent repetitions. It can lie between possible outcomes, as an average of several whole-number counts often does.',
      'A signed deviation measures the distance from the mean with its direction. The weighted average of those deviations is zero, so square them before averaging to measure spread. This gives variance in squared units. Its square root, the standard deviation, is in the original units.',
    ],
    comparison: {
      caption: 'Two equally likely outcomes with mean five',
      columns: ['Possible values', 'Distances from five', 'Variance'],
      rows: [
        ['5 and 5', '0 and 0', '0'],
        ['4 and 6', '1 and 1', '1'],
        ['1 and 9', '4 and 4', '16'],
      ],
      observation:
        'The mean stays fixed. Doubling a distance from the mean quadruples its squared contribution. A larger variance reflects more spread around the same centre.',
    },
    example: {
      title: 'Plan for repair costs',
      problem:
        'A device needs no repair with probability 0.8, a £10 repair with probability 0.15 and a £30 repair with probability 0.05. Find the expected cost and its standard deviation.',
      steps: [
        [
          'Weight the costs',
          'The three probabilities sum to one. The two repair outcomes contribute equally to the expected cost.',
          tex`\mu=0(0.8)+10(0.15)+30(0.05)=3`,
        ],
        [
          'Average the squared distances',
          'The deviations from three are −3, 7 and 27. Each squared distance is weighted by the probability of its outcome.',
          tex`\sigma^2=0.8(9)+0.15(49)+0.05(729)=51`,
        ],
        [
          'Restore the original units',
          'Variance is in squared pounds. Take the square root to get the standard deviation in pounds.',
          tex`\sigma=\sqrt{51}\approx7.14`,
        ],
      ],
      check:
        'The weighted average of the squared costs is 15 + 45 = 60. Subtracting the squared mean of nine gives variance 51 again. The mean of £3 is a planning average across devices.',
    },
    exercises: [
      [
        'Weight two values',
        'A game pays 12 points with probability 1/4 and zero otherwise. What is its expected score in points?',
        'Multiply the reward by the chance of receiving it.',
        [
          'The twelve-point outcome contributes 12 × 1/4 = 3. The zero outcome contributes zero.',
          'The expectation is three points. It is the average across repetitions.',
        ],
        3,
      ],
      [
        'Calculate variance',
        'A reading is 2 with probability 0.25 and 6 otherwise. Find the variance.',
        'Find the mean first, then square each deviation from it.',
        [
          'The mean is 2 × 0.25 + 6 × 0.75 = 5. The deviations are −3 and 1.',
          'The variance is 0.25 × 9 + 0.75 × 1 = 3. The standard deviation is √3.',
        ],
        3,
      ],
      [
        'Compare two offers',
        'One offer gives a fixed five points. Another gives zero or ten with equal probability. Which has more spread? Explain how the means compare.',
        'Measure the distance of each possible outcome from five.',
        [
          'Both offers average five. Every outcome of the fixed offer lies at the mean, giving variance zero.',
          'The other outcomes are five points away on either side, giving a variance of 25 and standard deviation of five. It has the larger spread.',
        ],
      ],
    ],
    connection: [
      'random-walk',
      'A random walk adds a sequence of signed steps. The expected position and the variance describe the centre and spread of the possible destinations.',
    ],
  },
  binomial: {
    goal: 'Recognise independent repeated trials, count orders with the same number of successes and use a complement for a threshold.',
    recall: [
      'How many ways can exactly one success occur in four ordered attempts?',
      'The single success can occur in any one of the four positions. The other three must be failures, so there are four possible orders.',
    ],
    concept: [
      'Separate the chance of an order from the count of orders',
      'For n independent trials with the same success probability p, let X count successes. One fixed order with k successes has probability p multiplied k times and 1 − p multiplied n − k times. Independence lets you multiply these probabilities.',
      'There are C(n, k) ways to choose which k positions hold successes. Multiply the probability of one order by that count to find P(X = k). To find a cumulative probability, add the probabilities for the allowed counts. For “at least one”, subtract the probability of no successes from one.',
    ],
    comparison: {
      caption: 'Three independent attempts, each succeeding with probability 1/3',
      columns: ['Successes', 'Number of orders', 'Probability'],
      rows: [
        ['0', '1', '8/27'],
        ['1', '3', '12/27'],
        ['2', '3', '6/27'],
        ['3', '1', '1/27'],
      ],
      observation:
        'The probabilities sum to one. Exactly one success is most likely because three arrangements contribute and a failure is twice as likely as a success.',
    },
    example: {
      title: 'Estimate the reliability of a packet link',
      problem:
        'Each of five independent packets arrives correctly with probability 0.9. A receiver can tolerate one failure. Find the probability that it receives enough packets.',
      steps: [
        [
          'Describe the acceptable outcomes',
          'The receiver needs four or five successes. Five successes give a single order with no failures.',
          tex`P(X=5)=0.9^5=0.59049`,
        ],
        [
          'Count the single-failure cases',
          'The failing packet can occupy any one of five positions. Each order has four successes and one failure.',
          tex`P(X=4)=5(0.9)^4(0.1)=0.32805`,
        ],
        [
          'Add the disjoint cases',
          'A run cannot have both four and five successes. Adding their probabilities gives the required reliability.',
          tex`P(X\geq4)=0.59049+0.32805=0.91854`,
        ],
      ],
      check:
        'The complementary chance of two or more failures is 0.08146. The probability of receiving enough packets exceeds the chance that all five arrive, as expected.',
    },
    exercises: [
      [
        'Count one order',
        'A fair coin is tossed five times independently. What is the probability of exactly one head?',
        'Find the probability of one particular sequence, then count possible head positions.',
        [
          'Each ordered record has probability 1/32. There are five possible positions for the head.',
          'The total is 5/32, or 0.15625.',
        ],
        5 / 32,
      ],
      [
        'Use a complement',
        'A component passes a test with probability 0.8. Three independent components are tested. What is the probability at least one fails?',
        'Find the probability that all three pass.',
        [
          'All three pass with probability 0.8³ = 0.512.',
          'At least one failure is the complementary event. Its probability is 1 − 0.512 = 0.488.',
        ],
        0.488,
      ],
      [
        'Check the model',
        'A box contains three red and two blue tokens. Two are drawn without replacement. Why does the usual binomial formula with p = 3/5 fail for the number of red tokens?',
        'Compare the second red probability after a red draw with the original one.',
        [
          'After a red draw, two of the four remaining tokens are red. After a blue draw, three of the four are red.',
          'The second probability depends on the first result. For example, two reds have probability (3/5)(2/4) = 3/10, different from (3/5)².',
        ],
      ],
    ],
    connection: [
      'combinations',
      'Choosing the success positions is a combinations problem. Counting subsets of positions explains the coefficient in the binomial probability.',
    ],
  },
  sampling: {
    goal: 'Use the standard error to compare sample sizes and distinguish random variation from a persistent bias.',
    recall: [
      'Four independent readings are 8, 10, 12 and 14. What is their mean?',
      'Their sum is 44. Divide by four to obtain 11. An average gives each reading the same weight.',
    ],
    concept: [
      'Why averaging reduces noise',
      'Suppose each independent observation has the same mean and variance σ². Adding n observations gives variance nσ² because the observations are independent. Dividing the sum by n to form the mean divides the variance by n². The variance of the mean is therefore σ²/n.',
      'The standard error is the standard deviation of the possible sample means. It equals σ/√n. To halve it, multiply the sample size by four. This prediction assumes independent measurements from the same population. Repeating a biased measurement can make the average more precise while leaving the bias intact.',
    ],
    comparison: {
      caption: 'Sample means when individual readings have standard deviation 10',
      columns: ['Sample size', 'Square root of size', 'Standard error'],
      rows: [
        ['4', '2', '5'],
        ['25', '5', '2'],
        ['100', '10', '1'],
      ],
      observation:
        'The sample size grows by a factor of 25 from four to 100. The standard error falls by a factor of five. The spread of individual readings stays at ten.',
    },
    example: {
      title: 'Plan the number of timing measurements',
      problem:
        'A computer benchmark has independent run times with standard deviation 18 ms. How many runs are needed for a standard error at most 2 ms? What happens if the timer always reads 3 ms high?',
      steps: [
        [
          'Write the target',
          'For n runs the mean has standard error 18/√n milliseconds. Require this value to be at most two.',
          tex`\frac{18}{\sqrt n}\leq2`,
        ],
        [
          'Solve for a whole count',
          'The square root of the count must be at least nine. Squaring gives the smallest allowed count.',
          tex`\sqrt n\geq9\quad\Rightarrow\quad n\geq81`,
        ],
        [
          'Account for the offset',
          'A fixed error of three enters every observation and therefore the average. It changes the expected reading by three milliseconds.',
          tex`\overline{X+3}=\bar X+3`,
        ],
      ],
      check:
        'At 81 runs the standard error is exactly 2 ms. At 80 it exceeds 2 ms. A constant offset changes the mean while leaving the spread unchanged, so it needs separate calibration.',
    },
    exercises: [
      [
        'Find a standard error',
        'Independent measurements have standard deviation 15 mm. Find the standard error of the mean of 25 readings in millimetres.',
        'Take the square root of 25 before dividing.',
        [
          'The square root of 25 is five.',
          'The standard error is 15/5 = 3 mm. This measures the variation of the sample mean across repetitions.',
        ],
        3,
      ],
      [
        'Choose a sample size',
        'Independent observations have standard deviation 7. Find the smallest sample size giving standard error at most 1.5.',
        'Square the ratio of the two standard deviations, then round up.',
        [
          'The condition is √n ≥ 7/1.5. Squaring gives n ≥ 196/9, about 21.78.',
          'Use 22 observations. Twenty-one would give a standard error just above 1.5.',
        ],
        22,
      ],
      [
        'Identify selection bias',
        'A campus survey estimates commuting time by asking only students entering a car park. Would surveying ten times as many people at the same gate fix the sampling problem?',
        'Think about which students have no chance of being included.',
        [
          'The gate misses students who walk, cycle or arrive by other routes. Their commuting times may differ systematically from those of drivers.',
          'More responses reduce variation within the sampled group. To estimate the whole campus, choose a plan in which all groups can be represented.',
        ],
      ],
    ],
    connection: [
      'monte-carlo',
      'A Monte Carlo estimate averages random samples. Its standard error falls with the square root of the number of independent samples, which sets the cost of extra precision.',
    ],
  },
} satisfies ChapterText
