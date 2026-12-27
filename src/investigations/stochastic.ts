import type { Investigation } from './model.ts'

export default {
  introduction:
    'A fleet has 100 bicycles. Every hour each bicycle at A moves to B with probability 0.3, and each bicycle at B moves to A with probability 0.2. Start with all the bicycles at A. Predict the flow, compare an average with individual runs and test what happens if bicycles travel together.',
  stages: {
    'random-walk': {
      idea: 'First isolate one station for ten independent events. Each arrival adds one bicycle and each departure removes one. Assume the station starts with 20 and has room for every arrival. A step is either +1 or −1, so its square is always one. Its variance is one minus the squared mean step.',
      decision: [
        'How should you predict the variance of the count after ten independent events?',
        [
          'Add the variances of the ten steps',
          'Independence makes the cross terms vanish when you square the centred sum. The fixed starting count adds no variance.',
        ],
        [
          'Square the expected total change',
          'This measures the size of the drift. Even a walk with zero drift can spread out over many possible endpoints.',
        ],
        [
          'Add the probabilities of an arrival and a departure',
          'They sum to one for every step. The relative sizes of the probabilities determine how variable the signed change is.',
        ],
      ],
      task: [
        'Measure the spread of a walk',
        'A station starts with 20 bicycles. For each of ten independent events the count rises by one with probability 0.6 or falls by one with probability 0.4. Find the variance of the final count.',
        'For a single step S, use Var(S) = E[S²] − E[S]². Then add the ten variances.',
        [
          'The mean step is 0.6 − 0.4 = 0.2. The squared step is always one, giving variance 1 − 0.2² = 0.96.',
          'The final variance is 10 × 0.96 = 9.6 bicycles squared. Its square root is about 3.10 bicycles.',
          'The final count has mean 22. A run ends on an even number between 10 and 30 because every step changes parity and there are ten steps.',
        ],
        9.6,
      ],
    },
    markov: {
      idea: 'Now return to the two-station fleet. For a bicycle currently at A, the probability of staying is 0.7. For one at B, the probability of entering A is 0.2. If its current probability of being at A is p, the next probability is 0.7p + 0.2(1 − p).',
      decision: [
        'How should you advance the expected number at A by one hour?',
        [
          'Add expected stays at A to expected arrivals from B',
          'If the expected count at A is a, the count at B has expectation 100 − a. The update is 0.7a + 0.2(100 − a).',
        ],
        [
          'Multiply the current expectation by 0.7',
          'This counts the bicycles staying at A. Beginning in the second hour, some of the fleet can return from B.',
        ],
        [
          'Subtract ten bicycles each hour',
          'The net movement depends on how many bicycles are at each station. A fixed subtraction would eventually give a negative count.',
        ],
      ],
      task: [
        'Predict the third hour',
        'All 100 bicycles start at A. Each hour a bicycle at A moves to B with probability 0.3 and one at B moves to A with probability 0.2. Find the expected number at A after three hours.',
        'Start at a = 100. For each hour replace a by 20 + 0.5a.',
        [
          'After one hour, the expected number at A is 70. After two it is 0.7 × 70 + 0.2 × 30 = 55.',
          'After three it is 0.7 × 55 + 0.2 × 45 = 38.5 + 9 = 47.5 bicycles.',
          'The expected counts still add to 100. An individual run has integer counts. The half bicycle comes from averaging across possible outcomes.',
        ],
        47.5,
      ],
    },
    stationarity: {
      idea: 'The expected count at A follows aₙ₊₁ = 20 + 0.5aₙ. The fixed point is 40. Subtracting 40 from the update shows that the difference from equilibrium halves every hour. Starting at 100 gives an expected excess of 60 × (1/2)ⁿ after n hours.',
      decision: [
        'What does reaching the stationary distribution mean for the two stations?',
        [
          'The expected flows in the two directions balance',
          'With expected counts 40 and 60, each direction carries 12 bicycles per hour on average. Individual bicycles can keep moving.',
        ],
        [
          'Every run has exactly 40 bicycles at A',
          'Stationarity specifies a distribution. Individual counts can differ from its mean and can change from one hour to the next.',
        ],
        [
          'The two stations have equal expected counts',
          'The movement probabilities differ. With 50 at each station, the expected flows would be 15 towards B and ten towards A.',
        ],
      ],
      task: [
        'Decide when the mean is close',
        'The expected count at A begins at 100 and updates by aₙ₊₁ = 20 + 0.5aₙ. What is the smallest whole number of hours until the expectation is within one bicycle of 40?',
        'Find the first n for which 60/2ⁿ is at most one.',
        [
          'The excess after five hours is 60/32 = 1.875, which is still too large.',
          'At six hours the excess is 60/64 = 0.9375, so the expected count is 40.9375. Six hours is the first time the condition holds.',
          'The mean continues to approach 40. This calculation says nothing about the first time any individual trajectory passes through 40.',
        ],
        6,
      ],
    },
    waiting: {
      idea: 'Follow one bicycle now at B and stop counting when it first arrives at A. Each hour at B has a fresh chance of success of 0.2. Waiting exactly three hours requires two failures and then a success. A bicycle that has already waited several hours still has the same chance next hour.',
      decision: [
        'What event gives a first arrival at A exactly three hours from now?',
        [
          'Stay twice at B, then move to A',
          'Both earlier hours must end at B. After the first move to A the waiting time is already fixed.',
        ],
        [
          'Move to A at least once in the next three hours',
          'This also counts arrivals in the first and second hours. Those events belong to shorter waits.',
        ],
        [
          'Be at A after three hours regardless of the earlier route',
          'A bicycle could arrive earlier and still be at A at hour three. The question concerns its first arrival.',
        ],
      ],
      task: [
        'Time the first return',
        'A bicycle starts at B. Each hour it has an independent probability of 0.2 of moving to A if it is still at B. Find the probability that the first move to A occurs exactly three hours from now.',
        'Multiply the two probabilities of staying at B by the probability of moving on the third trial.',
        [
          'Staying at B for two hours takes probability 0.8² = 0.64. The next move to A has conditional probability 0.2.',
          'The probability of exactly three hours is 0.64 × 0.2 = 0.128.',
          'Another check subtracts the chance of still waiting after three hours from the chance after two. The difference is 0.8² − 0.8³ = 0.128.',
        ],
        0.128,
      ],
    },
    'monte-carlo': {
      idea: 'Simulate one hour by giving each bicycle a fresh independent uniform random number between zero and one. Move it when the number falls below its current station’s transition probability. Record the count at A after two hours. Independent repetitions estimate the mean, and the spread of their average falls with the square root of the run count.',
      decision: [
        'How should you simulate an hour when every bicycle moves independently?',
        [
          'Draw once per bicycle using its station at the start of the hour',
          'Commit all moves together. A bicycle that changes station cannot move again in this same hour.',
        ],
        [
          'Draw one number for the whole fleet',
          'Sharing the draw makes the movements dependent. The average can stay correct while the counts become much more variable.',
        ],
        [
          'Move exactly three tenths of A and two tenths of B',
          'This follows expected flow. It removes random variation and can even produce fractional counts.',
        ],
      ],
      task: [
        'Plan the number of runs',
        'After two hours, each of 100 independent bicycles is at A with probability 0.55. Average the counts at A across 100 independent runs. What is the standard error of that average in bicycles?',
        'One run has count variance 100 × 0.55 × 0.45. Divide the variance by the number of runs before taking the square root.',
        [
          'One count is a sum of 100 independent zero-or-one indicators. Its variance is 24.75, so its standard deviation is about 4.975 bicycles.',
          'Averaging 100 independent counts gives variance 24.75/100. The standard error is √0.2475 ≈ 0.497 bicycles.',
          'Four times as many independent runs would halve the standard error. The variability of a single run would still be about 4.975 bicycles.',
        ],
        Math.sqrt(0.55 * 0.45),
      ],
    },
    poisson: {
      idea: 'For a separate demand model, suppose requests arrive at A as a Poisson process at six per hour. Events occur in continuous time and the count in a window can exceed the number of available bicycles. For twenty minutes, the mean is two. A short sum gives the chance that two bicycles suffice.',
      decision: [
        'How can you find the chance that requests exceed a reserve of two bicycles with no returns?',
        [
          'Subtract the probabilities of zero, one and two requests from one',
          'These are exactly the counts the reserve can cover. Their complement starts at three requests.',
        ],
        [
          'Use the probability of exactly three requests',
          'Three requests would leave one unserved, and four or more would leave at least two unserved. Add all counts above two or use the complement.',
        ],
        [
          'Use the mean of two as the maximum number of requests',
          'A Poisson count can exceed its mean. The mean describes the average across many windows. Individual counts can be larger.',
        ],
      ],
      task: [
        'Check the reserve',
        'Requests arrive as a Poisson process at six per hour. Two bicycles are available and there are no returns during the next twenty minutes. Find the probability that more than two requests arrive.',
        'Use mean two and the probabilities exp(−2) × 2ᵏ/k! for k = 0, 1 and 2.',
        [
          'Twenty minutes is one third of an hour, so the expected count is 6/3 = 2.',
          'The probabilities of zero, one and two requests sum to exp(−2)(1 + 2 + 2) = 5 exp(−2).',
          'The chance of more than two requests is 1 − 5 exp(−2) ≈ 0.323. A reserve equal to the mean would leave a shortage in almost one third of such windows.',
        ],
        1 - 5 * Math.exp(-2),
      ],
    },
  },
  conclusion: [
    'What if the fleet moves together?',
    'Replace the independent bicycle movements with one shared decision per hour. The whole fleet starts at A. If it is at A it moves to B with probability 0.3, and if at B it moves to A with probability 0.2. At equilibrium compare the mean number at A and the probability of finding A empty under the two models.',
    'The stationary chance for any bicycle to be at A is 0.4 in either model. Ask how many independent events must occur for A to be empty.',
    [
      'In both models the expected number at A is 100 × 0.4 = 40. This follows by adding the individual probabilities, even for dependent bicycles.',
      'With independent movements from a fixed starting state, the bicycles are independent at equilibrium. The chance that all are at B is 0.6¹⁰⁰, about 6.53 × 10⁻²³.',
      'With a shared decision the fleet stays together. The probability that all are at B is 0.6, so A is empty 60% of the time. The two models agree on the mean and give radically different predictions for availability.',
    ],
  ],
} satisfies Investigation
