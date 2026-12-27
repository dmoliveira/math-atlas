import type { Investigation } from './model.ts'

export default {
  introduction:
    'A bike shop offers two plans. Use the shop’s tariff and a pair of receipts to check the bills. Then ask how battery life and a different pricing rule would change your advice to a rider.',
  stages: {
    expressions: {
      idea: 'For a ride of h whole hours, plan A charges eight tokens once and three for each hour. Plan B charges twenty once and one per hour. Group the repeated charges before adding the starting fees. Subtracting the two expressions gives the price difference for every ride length.',
      decision: [
        'Which expression gives the extra cost of A over B for a ride of h hours?',
        [
          '(8 + 3h) − (20 + h)',
          'The entire bill for B is subtracted. The two starting fees contribute −12 and the hourly charges contribute 2h.',
        ],
        [
          '8 + 3h − 20 + h',
          'The last term adds B’s hourly charge. Subtracting a group reverses both signs inside it.',
        ],
        [
          '(8 + 3)h − (20 + 1)h',
          'This charges both starting fees each hour. The shop collects each fee only once per ride.',
        ],
      ],
      task: [
        'Compare a four-hour ride',
        'Find the signed difference A − B in tokens for four hours. Use A = 8 + 3h and B = 20 + h.',
        'Simplify the expression to 2h − 12 before substituting.',
        [
          'At h = 4 the difference is 2 × 4 − 12 = −4 tokens.',
          'Check the individual bills. Plan A costs 20 and B costs 24. The difference 20 − 24 agrees.',
          'A negative difference means A is cheaper. Each extra hour adds two tokens to that difference.',
        ],
        -4,
      ],
    },
    equations: {
      idea: 'A tie is an equality between bills. Plan B begins twelve tokens above A but gains two fewer tokens per hour. A closes the gap at a steady rate. Solving an equation gives the exact crossing even if a graph is drawn at a coarse scale.',
      decision: [
        'How can you simplify 8 + 3h = 20 + h while keeping the same solutions?',
        [
          'Subtract h and eight from both sides',
          'The common hourly part and the smaller fixed fee cancel. The equation becomes 2h = 12.',
        ],
        [
          'Subtract h from the left and eight from the right',
          'Removing different quantities changes the balance. At h = 6 the original sides both equal 26, but the new sides would give 20 and 18.',
        ],
        [
          'Divide only the hourly charges by three',
          'Scaling only one term in each sum changes both bills. An equivalent division acts on each whole side.',
        ],
      ],
      task: [
        'Locate the tie',
        'Plan A costs 8 + 3h and plan B costs 20 + h. At how many hours do the two plans charge the same amount?',
        'The twelve-token gap closes by two tokens each hour.',
        [
          'Equating the bills gives 8 + 3h = 20 + h. Remove h and eight to get 2h = 12.',
          'The tie occurs after six hours. Both bills then equal 26 tokens.',
          'The difference changes by two every hour, so it can reach zero only once.',
        ],
        6,
      ],
    },
    inequalities: {
      idea: 'On weekends the shop adds four tokens to B’s starting fee. The new difference A − B is 2h − 16. The sign of this difference tells you which plan wins. A strict price advantage excludes a tie, and only positive whole hours are sold.',
      decision: [
        'Which condition says that A is strictly cheaper on a weekend?',
        [
          '2h − 16 < 0',
          'A smaller bill for A makes the difference negative. Equality would describe the tie.',
        ],
        ['2h − 16 ≤ 0', 'This includes an eight-hour ride when the two plans cost the same.'],
        [
          '2h − 16 > 0',
          'A positive difference means B costs less. The cheaper plan switches after the crossing.',
        ],
      ],
      task: [
        'Check the last cheaper hour',
        'On weekends the bills are 8 + 3h and 24 + h. What is the greatest whole number of hours for which A is cheaper?',
        'Find the threshold and test the integer immediately below it.',
        [
          'From 8 + 3h < 24 + h we get 2h < 16, so h < 8.',
          'The allowed durations are one through seven hours. At seven, A costs 29 and B costs 31.',
          'At eight both cost 32, so the strict inequality rules out eight. The answer is seven hours.',
        ],
        7,
      ],
    },
    systems: {
      idea: 'Suppose the printed price for B is missing. Two weekday receipts show 23 tokens for three hours and 29 for nine hours. Let F be the fixed charge and r the hourly rate. Each receipt gives one line of possible pairs (F, r). The two lines meet at the only pair that explains both bills.',
      decision: [
        'Which equation follows by subtracting the three-hour bill from the nine-hour bill?',
        [
          '6r = 6',
          'Subtract F + 3r = 23 from F + 9r = 29. The fixed charge disappears and the six extra hours cost six tokens.',
        ],
        ['12r = 52', 'Adding the bills also adds two fixed fees. The full sum is 2F + 12r = 52.'],
        [
          '9r = 29',
          'This treats the entire nine-hour bill as an hourly charge. The fee F must be accounted for.',
        ],
      ],
      task: [
        'Recover the missing fee',
        'The two receipts satisfy F + 3r = 23 and F + 9r = 29. Find the fixed fee F in tokens.',
        'Find the hourly rate by elimination. Use either receipt to recover F.',
        [
          'The second receipt costs six tokens more for six more hours. Thus r = 1 token per hour.',
          'From the first receipt F = 23 − 3 × 1 = 20 tokens.',
          'The other bill gives 20 + 9 = 29. This confirms the published weekday rule for plan B.',
        ],
        20,
      ],
    },
    powers: {
      idea: 'The rented bike starts with 512 watt-hours in a simulation. Each hour it retains three quarters of the energy it had at the start of that hour. A fixed fraction of a changing quantity leads to repeated multiplication. A fixed number of watt-hours per hour would lead to subtraction.',
      decision: [
        'Which expression gives the remaining energy after three hours?',
        [
          '512 × (3/4)³',
          'There are three retention factors. The amount lost gets smaller as the available energy falls.',
        ],
        [
          '512 × (1 − 3/4)³',
          'This keeps only the quarter that should be lost at each step. The retention fraction is three quarters.',
        ],
        [
          '512 − 3 × 128',
          'The first loss is 128 watt-hours. The second loss is a quarter of the smaller remaining amount.',
        ],
      ],
      task: [
        'Test a three-hour booking',
        'Starting at 512 watt-hours, the bike retains 3/4 of its energy each hour. How many watt-hours are left after three hours?',
        'Multiply three times by 3/4. Track the new starting amount each time.',
        [
          'The first hour leaves 384 watt-hours. The second leaves 288.',
          'The third leaves 288 × 3/4 = 216 watt-hours. The same result follows from 512 × 27/64.',
          'The losses are 128, 96 and 72. Their sum of 296 plus the remaining 216 accounts for the starting 512.',
        ],
        216,
      ],
    },
    quadratics: {
      idea: 'The shop tests a third tariff C = 8 + h². The hourly part now grows faster on longer rides. To compare it with B = 20 + h, use the difference C − B. Its sign changes at the roots of a quadratic, and a negative root lies outside the possible ride durations.',
      decision: [
        'Which product represents the difference C − B?',
        [
          '(h − 4)(h + 3)',
          'The constant is −12 and the coefficient of h is −1. The product expands to h² − h − 12.',
        ],
        [
          '(h + 4)(h − 3)',
          'The constant is right, but the middle term becomes +h. Subtracting B gives −h.',
        ],
        [
          '(h − 6)(h − 2)',
          'This has constant +12 and middle coefficient −8. Check both the sum and product of the two constants.',
        ],
      ],
      task: [
        'Find the feasible crossing',
        'At how many positive whole hours do C = 8 + h² and B = 20 + h agree?',
        'Solve (h − 4)(h + 3) = 0 and check each root against the domain.',
        [
          'The product vanishes at four and at −3. Only four is a possible ride duration.',
          'At four hours both tariffs charge 24 tokens.',
          'For positive h, the factor h + 3 is positive. The other factor shows C is cheaper before four hours and dearer afterwards.',
        ],
        4,
      ],
    },
  },
  conclusion: [
    'Recommend a plan with a battery limit',
    'A rider wants the longest possible whole-hour weekday trip while retaining at least 150 watt-hours. Start with 512 watt-hours and retain three quarters each hour. Which of A = 8 + 3h, B = 20 + h and C = 8 + h² gives the lowest price for that trip? Does your answer change on a weekend when B adds four tokens?',
    'Check the energy at four and five hours, then compare all three prices at the feasible duration.',
    [
      'Four hours leave 216 × 3/4 = 162 watt-hours. Five leave 121.5. Since the energy decreases each hour, four is the longest feasible duration.',
      'At four hours, A costs 20, B costs 24 and C costs 24. A wins even though B and C tie with each other.',
      'The weekend charge raises B to 28, leaving A as the best plan. A lower price for a longer trip cannot help if the battery limit rules it out.',
    ],
  ],
} satisfies Investigation
