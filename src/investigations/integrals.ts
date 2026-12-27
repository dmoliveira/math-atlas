import type { Investigation } from './model.ts'

export default {
  introduction:
    'A tank begins with five litres. Its net flow is q(t) = t² − 2t litres per minute for the next four minutes. Reconstruct the level from readings, identify the lowest point and decide whether a backup pump can keep the level above a threshold.',
  stages: {
    riemann: {
      idea: 'The flow is negative while the tank drains. A rectangle below the time axis contributes a negative change. Sampling at the left of each minute gives one estimate. Sampling halfway through each minute gives another. The difference shows how sensitive the calculation is to the sampling rule.',
      decision: [
        'Which times supply the heights for four midpoint rectangles on [0, 4]?',
        [
          '0.5, 1.5, 2.5 and 3.5',
          'Each one-minute interval contributes its own centre. The width of every rectangle is one minute.',
        ],
        [
          '0, 1, 2 and 3',
          'These are the left endpoints. They produce a left sum of two litres for this flow.',
        ],
        [
          '1, 2, 3 and 4',
          'These are the right endpoints. The last reading is much larger than the midpoint of the last interval.',
        ],
      ],
      task: [
        'Estimate the net change',
        'For q(t) = t² − 2t, estimate the change in litres on [0, 4] using four midpoint rectangles.',
        'Evaluate q at the four half-minute marks and keep the signs.',
        [
          'The heights are −0.75, −0.75, 1.25 and 5.25 litres per minute.',
          'Each interval lasts one minute. The estimated change is −0.75 − 0.75 + 1.25 + 5.25 = 5 L.',
          'The estimated final level is ten litres after adding the initial five. The sum alone estimates the change.',
        ],
        5,
      ],
    },
    antiderivatives: {
      idea: 'The unknown level V has derivative q. Reverse the power rule term by term. The level is a cubic because differentiating a cubic gives a quadratic. Every vertical shift has the same derivative, so a single known volume is needed to fix the starting level.',
      decision: [
        'Which function has derivative t² − 2t and value five at zero?',
        [
          'V(t) = 5 + t³/3 − t²',
          'The cubic contributes t² and the negative square contributes −2t. The constant supplies the initial level.',
        ],
        [
          'V(t) = t³/3 − t²',
          'The derivative is correct, but this describes a change measured from zero. It would predict an empty tank at the start.',
        ],
        [
          'V(t) = 5 + t³ − 2t²',
          'The derivative would be 3t² − 4t. Divide each new power by its exponent.',
        ],
      ],
      task: [
        'Recover a missing reading',
        'What volume in litres does the model predict at minute one for V(0) = 5 and V′(t) = t² − 2t?',
        'Use V(t) = 5 + t³/3 − t².',
        [
          'At one minute the two variable terms contribute 1/3 and −1.',
          'The level is 5 − 2/3 = 13/3 litres. This is smaller than the starting amount, as the negative flow suggests.',
          'The rate at minute one is −1 L/min. Multiplying it by the entire minute would overstate the loss because the rate began at zero.',
        ],
        13 / 3,
      ],
    },
    'fundamental-theorem': {
      idea: 'The rate q(t) = t(t − 2) switches from negative to positive at minute two. The level therefore falls until then and rises afterwards. A final volume can hide how much water passed through the system. To count all movement, measure the decrease and increase separately.',
      decision: [
        'Which calculation counts total water moved in either direction between minutes zero and four?',
        [
          '[V(0) − V(2)] + [V(4) − V(2)]',
          'The first bracket measures the loss as a positive amount. The second measures the gain.',
        ],
        ['V(4) − V(0)', 'This gives the net change. The initial loss cancels part of the later gain.'],
        [
          'V(4) + V(0)',
          'Adding the endpoint levels counts water already in the tank. It ignores the direction change at minute two.',
        ],
      ],
      task: [
        'Count the total movement',
        'The tank holds 5 L at minute zero, 11/3 L at minute two and 31/3 L at minute four. It drains and then fills. How many litres pass through it in total?',
        'Add the amount drained to the amount added.',
        [
          'The amount drained is 5 − 11/3 = 4/3 L. The amount added is 31/3 − 11/3 = 20/3 L.',
          'Total movement is 24/3 = 8 L. The net change would be 16/3 L.',
          'The five-litre midpoint estimate was close to the net change. It misses the total movement because it counts the earlier loss with a minus sign.',
        ],
        8,
      ],
    },
    substitution: {
      idea: 'The flow can be written as (t − 1)² − 1. Its values at times equally far from minute one match. Setting u = t − 1 moves the centre of symmetry to zero. Because du = dt, this substitution just shifts the time origin and leaves interval lengths unchanged.',
      decision: [
        'Which bounds describe the first two minutes in the new variable u?',
        ['−1 to 1', 'At t = 0 the new coordinate is −1. At t = 2 it is 1.'],
        [
          '0 to 2',
          'These bounds are expressed in t. They would describe times from one to three in the shifted formula.',
        ],
        ['1 to 3', 'These would follow from adding one to t. Here the new variable subtracts one.'],
      ],
      task: [
        'Recover the initial loss by symmetry',
        'Using u = t − 1, find the positive volume drained in litres from t = 0 to t = 2 for q(t) = (t − 1)² − 1.',
        'Integrate 1 − u² on [0, 1] and double the result.',
        [
          'The rate of loss is 1 − u². It has equal values at u and −u, so the two halves contribute equal amounts.',
          'The integral from zero to one is 1 − 1/3 = 2/3 L. Doubling gives 4/3 L drained.',
          'The level falls from five to 5 − 4/3 = 11/3 L, agreeing with the cubic model.',
        ],
        4 / 3,
      ],
    },
    'geometric-series': {
      idea: 'A backup pump can deliver a sequence of quick pulses before the drain starts. The first delivers 2/3 L. Each later pulse delivers half as much. The total approaches the amount lost during the first two minutes, but a finite number of pulses leaves a small deficit.',
      decision: [
        'Which expression gives the amount still missing after three pulses?',
        [
          '(2/3)(1/2)³ ÷ (1 − 1/2)',
          'The first omitted pulse is the fourth. The rest form a geometric series beginning there.',
        ],
        [
          '(2/3)(1/2)³',
          'This counts only the first omitted pulse. The remaining tail includes every later pulse too.',
        ],
        [
          '(2/3)(1/2)² ÷ (1 − 1/2)',
          'The exponent two gives the third pulse, which has already been delivered.',
        ],
      ],
      task: [
        'Budget three pulses',
        'How many litres have been added after three pulses of 2/3 L, 1/3 L and 1/6 L?',
        'Express the three volumes in sixths of a litre.',
        [
          'The first three pulses give 4/6 + 2/6 + 1/6 = 7/6 L.',
          'The infinite total is (2/3)/(1 − 1/2) = 4/3 L. The difference after three pulses is 1/6 L.',
          'At minute two, a tank that received these three pulses at the start will hold 11/3 + 7/6 = 29/6 L.',
        ],
        7 / 6,
      ],
    },
    taylor: {
      idea: 'Near the minimum, set h = t − 2. The unassisted level at two is 11/3, its first derivative is zero and its second derivative is two. The quadratic approximation is 11/3 + h². The actual level is cubic, so the third-order contribution tells us the exact error here.',
      decision: [
        'Which term accounts for the difference between the true volume and the quadratic estimate?',
        ['h³/3', 'The third derivative is two. Divide by 3! to get 1/3 as the cubic coefficient.'],
        [
          'h²',
          'This is already included in the quadratic. It accounts for the curvature at the minimum.',
        ],
        ['2h', 'The slope at minute two is zero. A linear term would introduce a slope at the minimum.'],
      ],
      task: [
        'Bound the error near the minimum',
        'At t = 2.3 minutes, how many litres does the quadratic estimate 11/3 + (t − 2)² fall short of the true volume?',
        'Use h = 0.3 and calculate the missing cubic term.',
        [
          'The missing term is h³/3 = 0.3³/3 = 0.009 L.',
          'The quadratic gives about 3.757 L and the cubic about 3.766 L. Their difference is nine millilitres.',
          'At t = 1.7 the cubic term is negative. The error has the same absolute size, but now the quadratic is too high.',
        ],
        0.009,
      ],
    },
  },
  conclusion: [
    'Protect the minimum level',
    'The tank must hold at least 4.5 L throughout the four-minute experiment. A pump delivers 2/3 L in its first pulse and halves each later pulse. Find the smallest number of pulses needed if all are delivered before the start. Could you wait until minute one to deliver those pulses?',
    'Compare the unassisted minimum with the threshold. Also check the level just before minute one.',
    [
      'The lowest volume is 11/3 L at minute two. The deficit relative to 4.5 L is 5/6 L. One pulse adds 4/6 L, which falls short.',
      'Two pulses add 2/3 + 1/3 = 1 L. The new minimum is 14/3 L, above 4.5 L, so two are sufficient.',
      'Just before minute one the unassisted level approaches 13/3 L, below 4.5 L. Waiting that long would violate the limit before the pump operates.',
    ],
  ],
} satisfies Investigation
