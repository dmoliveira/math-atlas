import type { Investigation } from './model.ts'

export default {
  introduction:
    'You are packing rinse water for a six-person field team. Start with 18 litres and a two-day schedule. Follow the amounts from the bottle label to a packing decision, then see whether a seventh person can join.',
  stages: {
    'place-value': {
      idea: 'Each person needs 1.25 litres per day. A litre contains 1,000 millilitres. A tenth of a litre is therefore 100 mL, and a hundredth is 10 mL. Keeping the last digit matters when the same measurement will be used many times.',
      decision: [
        'A label reads 1.25 L. Which breakdown preserves the value of every digit?',
        [
          '1 L + 2 tenths + 5 hundredths',
          'The two sits immediately after the point and the five is one place farther right. The parts are 1 L, 200 mL and 50 mL.',
        ],
        [
          '1 L + 2 hundredths + 5 thousandths',
          'Those parts describe 1.025 L. A zero would need to occupy the tenths place.',
        ],
        [
          '1 L + 25 mL',
          'Twenty-five millilitres are 25 thousandths of a litre. Here the 25 counts hundredths.',
        ],
      ],
      task: [
        'Set the measuring jug',
        'The jug is marked in millilitres. At what mark should you stop to measure one person’s daily allowance of 1.25 L?',
        'Write 1.25 L as one litre plus twenty-five hundredths of a litre.',
        [
          'One litre reaches the 1,000 mL mark. The two tenths add 200 mL and the five hundredths add 50 mL.',
          'The mark is 1,000 + 200 + 50 = 1,250 mL. Dividing by 1,000 brings you back to 1.25 L.',
          'Rounding to 1.3 L before packing would add 50 mL to each allowance. Over twelve allowances that adds 600 mL.',
        ],
        1250,
      ],
    },
    operations: {
      idea: 'The team needs one 1,250 mL portion per person per day. A packing chart with a row for each of the six people and a column for each of the two days has twelve cells. Each cell uses the same quantity, so a product counts the entire chart.',
      decision: [
        'Which calculation counts the water in every cell of the chart exactly once?',
        [
          '6 × 2 × 1,250',
          'Six people each need two portions. Multiplying by the size of a portion gives the total in millilitres.',
        ],
        [
          '(6 + 2) × 1,250',
          'Adding rows and columns counts eight portions. In a chart, each of the six rows contains both days.',
        ],
        [
          '6 × (1,250 + 2)',
          'This adds a number of days to a volume. Two days require two complete portions.',
        ],
      ],
      task: [
        'Fill the packing chart',
        'Six people each use 1,250 mL on each of two days. How many millilitres are needed for the whole trip?',
        'Count the portions first. Then multiply by the size of one portion.',
        [
          'There are 6 × 2 = 12 portions. Ten portions need 12,500 mL and two more need 2,500 mL.',
          'The total is 15,000 mL. You could also pack 7,500 mL for each day and double that amount.',
          'The two orders of multiplication agree because they count the same cells by rows or by columns.',
        ],
        15000,
      ],
    },
    'signed-numbers': {
      idea: 'A positive balance means spare water. A negative balance records a shortfall. In the log, subtract each planned use from the remaining budget. Once a balance goes below zero it represents water still needed, since a real container cannot hold a negative amount.',
      decision: [
        'The team may use 16.2 L. Seven people would need 17.5 L. What should the balance column show?',
        [
          '16.2 − 17.5',
          'This subtracts the planned use from the available amount. The negative sign will show a shortage.',
        ],
        [
          '17.5 − 16.2',
          'This gives a positive size for the shortage. In a signed balance column a positive number would mean water left over.',
        ],
        ['16.2 + 17.5', 'The planned use reduces the balance. Adding it would model a refill.'],
      ],
      task: [
        'Record the shortfall',
        'The usable budget is 16.2 L. Subtract the 17.5 L needed by seven people. What signed balance in litres belongs in the log?',
        'Subtract the whole litres and the tenths separately, then combine their signed changes.',
        [
          'The whole parts give 16 − 17 = −1. The tenths give 0.2 − 0.5 = −0.3.',
          'The signed balance is −1.3 L. An extra 1.3 L of usable water would bring the balance to zero.',
          'Check by adding the balance to the demand. The result 17.5 + (−1.3) = 16.2 is the starting budget.',
        ],
        -1.3,
      ],
    },
    fractions: {
      idea: 'The reserve is one tenth of the starting water. Divide 18 litres into ten equal parts. One part stays sealed and nine are available. The six-person plan spends 15 litres from those nine parts. To compare plans, keep track of whether a fraction refers to all the water or just the usable portion.',
      decision: [
        'Which fraction of the usable water would the six-person plan consume?',
        [
          '15/16.2',
          'The usable total is nine tenths of 18, or 16.2 litres. It belongs in the denominator.',
        ],
        [
          '15/18',
          'This compares the plan with the entire supply, including the sealed reserve. It answers a different question.',
        ],
        [
          '1.2/16.2',
          'This counts only the spare water after the six-person plan. The fraction consumed is its complement.',
        ],
      ],
      task: [
        'Measure the spare share',
        'Of 16.2 usable litres, 1.2 litres remain after the trip. What fraction of the usable water is left? Enter a fraction.',
        'Convert both quantities to tenths of a litre and reduce the resulting fraction.',
        [
          'The spare water is 12 tenths and the usable total is 162 tenths. The fraction left is 12/162.',
          'Divide both counts by six to obtain 2/27. Each of these twenty-sevenths represents 0.6 L.',
          'The plan uses 25/27 of the usable water. Together 25/27 and 2/27 make the whole usable budget.',
        ],
        2 / 27,
      ],
    },
    ratios: {
      idea: 'Suppose the team shares its usable 16.2 L equally across all six people and both days. The unit rate measures water per person per day. First dividing by people gives the amount for one person for the whole trip. Dividing once more by days gives the amount for one day.',
      decision: [
        'Which division gives the daily allowance for a single person?',
        ['16.2 ÷ (6 × 2)', 'The denominator counts twelve person-days. Each one gets an equal share.'],
        ['16.2 ÷ 6', 'This gives one person’s two-day amount. Split that share across both days.'],
        [
          '16.2 ÷ 2',
          'This is the daily supply for the whole team. It still needs to be shared among six people.',
        ],
      ],
      task: [
        'Find the daily allowance',
        'If the six people share 16.2 L evenly over two days, how many millilitres can each person use each day?',
        'Convert the entire budget to millilitres before dividing by the number of person-days.',
        [
          'There are 16,200 mL available and 6 × 2 = 12 person-days.',
          'The daily share is 16,200 ÷ 12 = 1,350 mL. Twelve such portions use the full 16,200 mL.',
          'Each share exceeds the 1,250 mL requirement by 100 mL. Twelve spare amounts of 100 mL explain the 1.2 L left over.',
        ],
        1350,
      ],
    },
    percentages: {
      idea: 'Seven people need 17.5 L for two days. The reserve must be 10% of the starting amount, including any extra water packed. For each litre you add, 0.9 L goes towards the trip and 0.1 L goes into the reserve. Work backwards from the usable amount to find the starting supply.',
      decision: [
        'Which expression gives the smallest starting amount before rounding to whole litres?',
        [
          '17.5 ÷ 0.9',
          'The required 17.5 L must be 90% of the starting amount. Dividing by the retained fraction reverses the calculation.',
        ],
        [
          '17.5 × 1.1',
          'Adding 10% of the demand gives 19.25 L. Reserving 10% of that larger supply leaves only 17.325 L.',
        ],
        [
          '17.5 + 1.8',
          'The old reserve of 1.8 L belongs to the original 18 L supply. A larger starting amount calls for a larger reserve.',
        ],
      ],
      task: [
        'Choose the smallest whole supply',
        'Seven people need 17.5 L. With 10% of the starting amount reserved, what is the smallest whole number of litres that meets the requirement?',
        'Compare the usable amounts from 19 and 20 litres. A shortage of any size rules out a plan.',
        [
          'The exact threshold is 17.5 ÷ 0.9 = 175/9 L, a little more than 19.4 L.',
          'Nineteen litres leave 17.1 L usable. Twenty litres leave 18 L usable, which covers the demand.',
          'The smallest whole supply is 20 L. Rounding the threshold to the nearest whole litre would have left a shortage.',
        ],
        20,
      ],
    },
  },
  conclusion: [
    'Plan for a third day',
    'Seven people now need water for three days. The team can carry at most 29 whole litres. Keep the 10% reserve. Can the team make the trip at 1.25 L per person per day? If not, find the largest daily allowance in millilitres that fits and explain your rounding.',
    'First find the usable part of 29 L. Compare it with the demand for 21 person-days.',
    [
      'Seven people for three days need 21 × 1.25 = 26.25 L. The 29 L limit gives 29 × 0.9 = 26.1 L usable, a shortfall of 0.15 L.',
      'The budget is 26,100 mL for 21 person-days. Dividing gives about 1,242.857 mL per person per day. Round down to 1,242 whole millilitres.',
      'At 1,242 mL the team uses 26,082 mL, leaving 18 mL spare. At 1,243 mL it needs 26,103 mL, three too many. A 30 L supply would allow the original daily amount if the carrying limit changed.',
    ],
  ],
} satisfies Investigation
