import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  'random-walk': {
    goal: 'Count paths to an endpoint, predict the spread of a walk and distinguish reaching a location from finishing there.',
    recall: [
      'A walker starts at zero and steps right, right, left, left. Where does it finish and how far right did it get?',
      'Its successive positions are 1, 2, 1 and 0. It finishes at zero but reaches two during the walk. The endpoint alone loses that information.',
    ],
    concept: [
      'Count the paths that lead to one position',
      'Suppose each independent step is +1 with probability p and −1 otherwise. If R of n steps go right, the final position is R − (n − R) = 2R − n. Only positions with the same parity as n are reachable from zero. The count R follows a binomial distribution because only the number of right steps matters.',
      'For an endpoint probability, choose which steps go right, then multiply by the probability of any one such ordering. For a question about the first visit to a level, order matters. Two paths can finish at the same position yet reach the level at different times, or never reach it.',
    ],
    comparison: {
      caption: 'The endpoint distribution after three independent fair steps',
      columns: ['Final position', 'Right steps', 'Probability'],
      rows: [
        ['−3', '0', '1/8'],
        ['−1', '1', '3/8'],
        ['1', '2', '3/8'],
        ['3', '3', '1/8'],
      ],
      observation:
        'There are eight equally likely sequences. Three place the single left step in different slots and end at one. The probabilities sum to one and the distribution is symmetric.',
    },
    example: {
      title: 'Detect a temporary threshold crossing',
      problem:
        'A fair walk starts at zero. Compare the probability of finishing at or above two after four steps with the probability of reaching two at any time during those steps.',
      steps: [
        [
          'Count the high endpoints',
          'Three right steps give position two and four give position four. There are four ways to place the single left step and one path with no left step.',
          tex`P(S_4\ge2)=\frac{4+1}{16}`,
        ],
        [
          'Look for missed crossings',
          'A path finishing below two can only have reached two on the second step. It must then take two left steps to finish below two. This gives the one additional path RRLL.',
          tex`P(\text{RRLL})=(1/2)^4=1/16`,
        ],
        [
          'Combine disjoint cases',
          'Every high endpoint requires a visit to two because the steps have size one. Add the probability of the extra path once.',
          tex`P(\max_{k\le4} S_k\ge2)=6/16=3/8`,
        ],
      ],
      check:
        'Four paths begin with RR and reach two immediately. The two remaining paths that reach two for the first time on step four are RLRR and LRRR. This gives the same six paths.',
    },
    exercises: [
      [
        'Count right steps',
        'A unit walk starts at zero and finishes at −4 after twelve steps. How many steps went right?',
        'Solve 2R − 12 = −4.',
        [
          'Right and left counts add to twelve. The right count is four less than the left count.',
          'Twice the right count is 12 − 4 = 8, so four steps went right.',
        ],
        4,
      ],
      [
        'Find a biased endpoint',
        'Each independent step goes right with probability 3/4. From zero, what is the chance of finishing at one after three steps?',
        'Exactly two steps must go right.',
        [
          'Each ordering with two right steps and one left step has probability (3/4)² × (1/4) = 9/64.',
          'There are three places for the left step, giving 27/64 in total.',
        ],
        27 / 64,
      ],
      [
        'Compare two time scales',
        'For a fair walk from zero, compare the standard deviations after 25 and 100 steps. Explain why the second walk is typically farther from zero even though the mean stays zero.',
        'Independent steps have variance one each.',
        [
          'Both means are zero by symmetry. The variances are 25 and 100 because the step variances add.',
          'The standard deviations are five and ten. Four times as many steps doubles the scale of the spread, even though the expected position is unchanged.',
        ],
      ],
    ],
    connection: [
      'binomial',
      'The number of steps to the right is a count of independent successes. The binomial formula turns that count into the full distribution of the final position.',
    ],
  },
  markov: {
    goal: 'Translate a state diagram into a transition matrix, update a distribution and account for every route to a destination.',
    recall: [
      'Of 100 jobs, 60 are queued and 40 are running. If a quarter of the queued jobs start and half of the running jobs finish, how many are running next?',
      'Fifteen jobs start and twenty of the original forty keep running. The next running count is 35. These are two distinct sources for the same destination.',
    ],
    concept: [
      'Read rows as origins and columns as destinations',
      'A Markov model uses a state that carries the information needed to predict the next step. Given that state, the earlier history supplies no additional information about the next transition. If a machine’s chance of failure depends on its age, the state may need to include age as well as whether it is running.',
      'With a fixed row-stochastic matrix P, each row lists conditional probabilities for one current state. To find the next share in a destination, multiply each current share by the corresponding entry of its column and add. The new shares sum to one because each origin sends all its probability somewhere.',
    ],
    comparison: {
      caption: 'A job can be queued Q, running R or complete C',
      columns: ['Current state', 'Next state probabilities (Q, R, C)', 'Chance of a change'],
      rows: [
        ['Q', '(0.6, 0.4, 0)', '0.4'],
        ['R', '(0, 0.5, 0.5)', '0.5'],
        ['C', '(0, 0, 1)', '0'],
      ],
      observation:
        'The last state is absorbing. Once a job completes, it stays complete. A queued job cannot finish in one tick because the transition from Q to C has probability zero.',
    },
    example: {
      title: 'Forecast a job queue two ticks ahead',
      problem:
        'Use the transition rules in the table. A job starts queued. Find the distribution after two ticks and the probability it finishes on the third tick.',
      steps: [
        [
          'Advance once',
          'The job starts in Q with certainty. The first distribution is the first row of the transition matrix.',
          tex`p_1=(0.6,\,0.4,\,0)`,
        ],
        [
          'Combine incoming routes',
          'Queued jobs can only come from Q. Running jobs can come from Q or R. Completions at this tick come from R.',
          tex`p_2=(0.36,\,0.24+0.20,\,0.20)`,
        ],
        [
          'Count new completions',
          'Only a job running after tick two can complete for the first time on tick three. Half of that share makes the transition.',
          tex`P(\text{finish on tick 3})=0.44(0.5)=0.22`,
        ],
      ],
      check:
        'The tick-two shares sum to one. The probability of being complete by tick three is 0.20 + 0.22 = 0.42. Directly, the two routes to a new completion have probabilities 0.6 × 0.4 × 0.5 and 0.4 × 0.5 × 0.5.',
    },
    exercises: [
      [
        'Complete a row',
        'A transition row to states A, B and C is (0.25, 0.4, q). Find q.',
        'Every outcome of the next step must be accounted for.',
        [
          'The two given probabilities total 0.65.',
          'The third is 1 − 0.65 = 0.35. All three entries are nonnegative and sum to one.',
        ],
        0.35,
      ],
      [
        'Advance a mixed population',
        'A moves to B with probability 0.2 and B moves to A with probability 0.4. Initially 25% are in A. What fraction is in A next?',
        'Add the share that stays in A to the share that arrives from B.',
        [
          'The staying share is 0.25 × 0.8 = 0.2. The arriving share is 0.75 × 0.4 = 0.3.',
          'The new A fraction is 0.2 + 0.3 = 0.5.',
        ],
        0.5,
      ],
      [
        'Choose a better state',
        'A server is online or offline. After each failed repair, the next repair takes longer. Why might a two-state Markov model fail, and how could you improve it?',
        'Look for the history that still changes the prediction.',
        [
          'Two offline servers with different numbers of failed repairs can have different chances of returning online in the next hour.',
          'Include the repair count and, if necessary, time spent on the current repair in the state. Check whether that information suffices to predict the next step.',
        ],
      ],
    ],
    connection: [
      'matrix-products',
      'Multiplication by P combines incoming probabilities. Multiplication by P² combines all two-step routes through intermediate states, exactly as in a matrix product.',
    ],
  },
  stationarity: {
    goal: 'Find an invariant distribution by balancing probability flows and explain why a stationary distribution need not be a limit.',
    recall: [
      'A room holds 40 people. Eight leave and eight enter in one minute. What stays unchanged?',
      'The count stays at 40. Individual people can still move. A stationary distribution describes this kind of balance in probability.',
    ],
    concept: [
      'Balance incoming and outgoing probability',
      'A stationary row vector π is a probability distribution satisfying πP = π. For each state, the share that arrives from other states must equal the share that leaves for other states. Probability that stays in place appears on both sides and cancels. The components must also be nonnegative and sum to one.',
      'For a finite chain where every state can reach every other, the stationary distribution is unique. Convergence from any start also requires that the chain avoid a fixed cycling pattern. A deterministic alternation offers a simple example of a unique stationary distribution with no limit from a single state.',
    ],
    comparison: {
      caption: 'Two states A and B, each switching with the same probability p',
      columns: ['Switch probability p', 'Stationary share in A', 'A share over time from A'],
      rows: [
        ['0', 'Any fraction', '1, 1, 1, …'],
        ['1/4', '1/2', '1, 3/4, 5/8, …'],
        ['1/2', '1/2', '1, 1/2, 1/2, …'],
        ['1', '1/2', '1, 0, 1, 0, …'],
      ],
      observation:
        'Starting with equal shares keeps both shares unchanged in every row. From a single state, the last chain alternates forever. A stationary distribution can exist even when the sequence oscillates.',
    },
    example: {
      title: 'Balance a three-stage cycle',
      problem:
        'A device moves from A to B with probability 1/2, from B to C with probability 1/4, and from C to A with probability one. Otherwise it stays where it is. Find the stationary shares.',
      steps: [
        [
          'Identify the flow',
          'Every stage has one incoming route and one outgoing route apart from staying. In equilibrium the three moving shares must equal a common flow q.',
          tex`\pi_A/2=\pi_B/4=\pi_C=q`,
        ],
        [
          'Normalise the shares',
          'The stages hold 2q, 4q and q. Add them to obtain the entire probability mass.',
          tex`2q+4q+q=1\quad\Rightarrow\quad q=1/7`,
        ],
        [
          'Interpret the distribution',
          'The slowest stage B holds the largest fraction. Its smaller chance of leaving requires a larger share there to maintain the same flow.',
          tex`\pi=(2/7,\,4/7,\,1/7)`,
        ],
      ],
      check:
        'A keeps 1/7 and receives 1/7 from C. B keeps 3/7 and receives 1/7 from A. C receives 1/7 from B and keeps nothing. These are precisely the starting shares.',
    },
    exercises: [
      [
        'Balance two rooms',
        'A moves to B with probability 1/5 and B moves to A with probability 3/5. What is the stationary fraction in A?',
        'Let x be the share in A. Set x/5 equal to 3(1 − x)/5.',
        [
          'The balance equation simplifies to x = 3 − 3x.',
          'Therefore 4x = 3 and the fraction is 3/4. Each direction moves 3/20 of the total.',
        ],
        3 / 4,
      ],
      [
        'Fill a missing share',
        'A stationary distribution on three states has shares 0.2 in A and 0.35 in B. What is the share in C?',
        'The three shares form a probability distribution.',
        [
          'The known shares sum to 0.55.',
          'The last share is 1 − 0.55 = 0.45. Checking stationarity would also require the transition probabilities.',
        ],
        0.45,
      ],
      [
        'Find all stationary distributions',
        'Three states have these rules. A stays at A, B stays at B, and C moves to A or B with equal probability. Describe every stationary distribution and explain what happens from C.',
        'No transition leads to C, even from C itself.',
        [
          'The stationary share of C must be zero. Every split (x, 1 − x, 0) with 0 ≤ x ≤ 1 stays unchanged because both A and B are absorbing.',
          'Starting in C gives (1/2, 1/2, 0) after one step. The eventual distribution depends on the starting state, so there is no common limit for all starts.',
        ],
      ],
    ],
    connection: [
      'eigenvectors',
      'An invariant row vector is a left eigenvector with eigenvalue one. Normalising it to total mass one gives a candidate stationary distribution whose entries must be nonnegative.',
    ],
  },
  waiting: {
    goal: 'Compute a first-success probability and a tail probability, then account for a limit on the number of attempts.',
    recall: [
      'A retry succeeds with probability 0.4. What is the chance that two independent attempts both fail?',
      'The failure probability is 0.6. Independence gives 0.6 × 0.6 = 0.36. This is the chance that another attempt is still needed after two tries.',
    ],
    concept: [
      'Count attempts that are actually made',
      'Let T be the trial of the first success, including that successful trial. With independent attempts and fixed probability p > 0, the event T > k means the first k attempts failed. Its probability is (1 − p)ᵏ. Subtract this from one to get success by attempt k.',
      'A retry limit m changes the actual number of attempts to the smaller of T and m. To count the expected attempts, add the probability of making each one. Attempt j is made exactly when the preceding j − 1 attempts have failed. The finite sum counts the final attempt even when it fails.',
    ],
    comparison: {
      caption: 'Independent attempts with success probability 1/2',
      columns: ['Attempt k', 'First success on k', 'Success by k'],
      rows: [
        ['1', '1/2', '1/2'],
        ['2', '1/4', '3/4'],
        ['3', '1/8', '7/8'],
        ['4', '1/16', '15/16'],
      ],
      observation:
        'The probability of a first success on a particular trial falls because fewer runs reach it. Given that the trial is reached, the chance of success is still one half.',
    },
    example: {
      title: 'Budget for limited retries',
      problem:
        'A request succeeds with probability 0.4 on each independent attempt. Stop on success or after three attempts. Find the probability of completion and the average number of attempts used.',
      steps: [
        [
          'Compute the chance of failure',
          'All three attempts must fail to leave the request unfinished. Subtract the probability of that event from one.',
          tex`P(T\le3)=1-0.6^3=0.784`,
        ],
        [
          'Count attempts reached',
          'The first attempt is certain. The second needs one failure and the third needs two. Add these probabilities to count the expected attempts.',
          tex`E[\min(T,3)]=1+0.6+0.36=1.96`,
        ],
        [
          'Compare with unlimited retries',
          'Without the limit the mean wait is the reciprocal of the success probability. The cap saves attempts but leaves some requests unfinished.',
          tex`E[T]=1/0.4=2.5,\qquad P(T>3)=0.216`,
        ],
      ],
      check:
        'Exactly one attempt is used with probability 0.4, two with probability 0.24 and three with probability 0.36. Their weighted sum is 0.4 + 2(0.24) + 3(0.36) = 1.96.',
    },
    exercises: [
      [
        'Wait past a deadline',
        'A trial succeeds independently with probability 1/3. What is the probability of still waiting after two trials?',
        'Both trials must fail.',
        ['The chance of failing one trial is 2/3.', 'The chance of two failures is (2/3)² = 4/9.'],
        4 / 9,
      ],
      [
        'Count attempts with a cap',
        'Each attempt succeeds independently with probability 1/4. You stop on success or after two attempts. What is the expected number of attempts?',
        'The second attempt happens only if the first fails.',
        [
          'You always use the first attempt and use the second with probability 3/4.',
          'The expected count is 1 + 3/4 = 7/4.',
        ],
        7 / 4,
      ],
      [
        'Distinguish a fresh start',
        'The chance of success is 0.3 on the first trial and 0.8 after each failure. Assume these are conditional chances given the previous failures. Is the wait geometric? Find the probability of success by trial two.',
        'Write down the chance of two consecutive failures using the two different probabilities.',
        [
          'The wait is not geometric because the success chance changes after a failure. The probability of failing twice is 0.7 × 0.2 = 0.14.',
          'Success by the second attempt has probability 1 − 0.14 = 0.86. A model with constant probability 0.3 would give only 0.51.',
        ],
      ],
    ],
    connection: [
      'geometric-series',
      'The expected number of attempts with a cap is a finite geometric sum. Letting the cap grow without bound gives the familiar mean 1/p.',
    ],
  },
  'monte-carlo': {
    goal: 'Estimate an integral from independent samples, quantify sampling error and explain how the choice of sampling rule changes the estimate.',
    recall: [
      'A function has average height three on an interval of width four. What area does that represent?',
      'Multiply average height by width to get twelve. A Monte Carlo estimate replaces the exact average over the interval by an average of sampled heights.',
    ],
    concept: [
      'Estimate the average height and its uncertainty',
      'Draw independent uniform inputs from an interval of length L. For each input evaluate the integrand. The expected height is the integral divided by L, so multiplying the sample mean by L gives an unbiased estimate. Different samples give different estimates even with the same number of draws.',
      'With finite variance, the standard error of that estimate is L times the standard deviation of a single height divided by √n. When the true spread is unknown, estimate it with the sample standard deviation. The standard error describes repeated sampling and does not bound the error on a particular run.',
    ],
    comparison: {
      caption: 'Estimating an integral over width two with height standard deviation three',
      columns: ['Independent samples', 'Standard error', 'Relative to 100 samples'],
      rows: [
        ['100', '0.6', '1'],
        ['400', '0.3', '1/2'],
        ['900', '0.2', '1/3'],
        ['10,000', '0.06', '1/10'],
      ],
      observation:
        'To cut standard error in half you need four times as many independent samples. The actual error can increase on a particular run even as the typical spread decreases.',
    },
    example: {
      title: 'Estimate an integral from four heights',
      problem:
        'Four independent uniform draws on [0, 2] give the inputs 0.25, 0.75, 1.25 and 1.75, shown to two decimals. Estimate the integral of f(x) = 2x and its standard error using these rounded values.',
      steps: [
        [
          'Find the sampled mean',
          'The heights are 0.5, 1.5, 2.5 and 3.5. The interval width is two, so multiply the average height by two.',
          tex`\bar f=8/4=2,\qquad \widehat I=2(2)=4`,
        ],
        [
          'Estimate the spread',
          'The deviations from the mean are −1.5, −0.5, 0.5 and 1.5. Their squares sum to five. Use three degrees of freedom to estimate the variance.',
          tex`s^2=\frac{5}{4-1}=\frac53`,
        ],
        [
          'Scale the uncertainty',
          'Multiply the estimated standard deviation by the width and divide by the square root of the sample count.',
          tex`\widehat{\mathrm{SE}}=\frac{2\sqrt{5/3}}{\sqrt4}\approx1.291`,
        ],
      ],
      check:
        'The exact integral is the area of a triangle of base two and height four, giving four. This run happens to match it. The estimated standard error describes variation across runs, so it can be positive even here.',
    },
    exercises: [
      [
        'Estimate an area',
        'Three uniform samples on [2, 7] give heights 2, 4 and 6. Estimate the integral.',
        'The width of the interval is five.',
        [
          'The average sampled height is (2 + 4 + 6)/3 = 4.',
          'Multiplying this by five gives an estimate of 20.',
        ],
        20,
      ],
      [
        'Plan a larger run',
        'An estimate has standard error 0.6 with 100 independent samples. How many samples would give standard error 0.2 under the same model?',
        'A threefold reduction in standard error takes nine times the sample size.',
        [
          'The required ratio of sample sizes is (0.6/0.2)² = 9.',
          'The total sample size is 100 × 9 = 900.',
        ],
        900,
      ],
      [
        'Spot a sampling error',
        'To estimate the integral of x on [0, 1], a program draws uniform U on [0, 1] and uses X = U² as its input. Explain the bias in averaging X and give a simple fix.',
        'Compare the average of U² with the average of U.',
        [
          'Squaring moves most inputs towards zero. The expected value of U² is the integral of u² on [0, 1], which is 1/3. The desired integral is 1/2.',
          'Averaging X therefore underestimates the target on average by 1/6. Use the original uniform inputs U instead. More draws alone would concentrate the estimate near the wrong value.',
        ],
      ],
    ],
    connection: [
      'sampling',
      'The same square-root law governs the standard error of a sample mean. Here the interval width rescales both that mean and its uncertainty.',
    ],
  },
  poisson: {
    goal: 'Convert a rate into a count distribution, combine independent sources and calculate the chance of crossing a capacity threshold.',
    recall: [
      'A service receives an average of 18 requests per hour. What is the expected count in ten minutes at the same rate?',
      'Ten minutes is one sixth of an hour. Multiply 18 by 1/6 to get an expected count of three. The observed count can vary around this average.',
    ],
    concept: [
      'Use the expected count for the whole window',
      'In a homogeneous Poisson process, the number of events in a window has a Poisson distribution with mean m = λt. Express the duration in the same time unit as the rate. The mean also gives the variance, so the standard deviation is √m. The probability of k events is exp(−m) times mᵏ/k!.',
      'For independent sources, the total count is Poisson with mean equal to the sum of their means. For a capacity limit c, compute the chance of exceeding it by subtracting the probabilities of counts zero through c from one. This finite calculation avoids summing an infinite tail.',
    ],
    comparison: {
      caption: 'A Poisson process averaging four events per hour',
      columns: ['Window', 'Mean count', 'Probability of no events'],
      rows: [
        ['15 min', '1', 'exp(−1) ≈ 0.368'],
        ['30 min', '2', 'exp(−2) ≈ 0.135'],
        ['45 min', '3', 'exp(−3) ≈ 0.050'],
        ['60 min', '4', 'exp(−4) ≈ 0.018'],
      ],
      observation:
        'Doubling the duration doubles the mean and squares the probability of a quiet window. Both halves must be quiet, and the counts in disjoint windows are independent.',
    },
    example: {
      title: 'Estimate the risk of exceeding capacity',
      problem:
        'Two independent streams bring six and three requests per hour. A batch processor handles up to two requests arriving within a 20-minute window. Under homogeneous Poisson models, how often is the limit exceeded?',
      steps: [
        [
          'Combine the means',
          'The window is one third of an hour. The mean counts are two and one. Independence allows the two Poisson counts to be combined.',
          tex`m=(6+3)/3=3`,
        ],
        [
          'Count the cases that fit',
          'The batch can handle zero, one or two requests. Start with the zero-count probability and multiply successively by three and by three halves.',
          tex`P(N\le2)=e^{-3}(1+3+9/2)`,
        ],
        [
          'Take the complement',
          'Exceeding the limit means three or more. Subtract the total probability of the cases that fit.',
          tex`P(N>2)=1-\frac{17}{2}e^{-3}\approx0.577`,
        ],
      ],
      check:
        'For two arrivals, the independent streams can contribute (2, 0), (1, 1) or (0, 2). Their probabilities sum to exp(−3) times 2 + 2 + 1/2, recovering the coefficient 9/2.',
    },
    exercises: [
      [
        'Match the units',
        'Arrivals occur at a constant average of 30 per hour. Find the mean count in eight minutes.',
        'Use eight sixtieths of an hour.',
        ['The length of the window is 8/60 hours.', 'The mean is 30 × 8/60 = 4 arrivals.'],
        4,
      ],
      [
        'Count an active window',
        'A Poisson count has mean two. What is the probability of at least one event?',
        'Use the complement of the zero-count event.',
        [
          'The probability of zero events is exp(−2).',
          'The chance of one or more events is 1 − exp(−2) ≈ 0.865.',
        ],
        1 - Math.exp(-2),
      ],
      [
        'Test the model',
        'A request log has a mean of three and a variance of twelve across many equally long windows. Explain why a single homogeneous Poisson model deserves scrutiny and suggest a check.',
        'Compare the observed spread with the model’s variance at the same mean.',
        [
          'A Poisson count with mean three has variance three. The observed variance is four times as large, which suggests more variation than the model predicts.',
          'Compare windows at the same time of day and inspect successive windows for bursts. Changing rates or dependent arrivals can inflate the spread. A finite sample alone cannot identify the cause.',
        ],
      ],
    ],
    connection: [
      'waiting',
      'A sequence of disjoint equal windows gives independent trials if success means at least one Poisson arrival. The first occupied window then has a geometric distribution with success probability 1 − exp(−m).',
    ],
  },
} satisfies ChapterText
