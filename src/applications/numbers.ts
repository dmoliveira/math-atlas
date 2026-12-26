import { task, type ChapterTasks } from './task.ts'

export default {
  'place-value': task(
    'Read the scale',
    'A field bottle is labelled 1,250 millilitres. What amount does the digit 2 represent in this number?',
    'mL',
    200,
    'Start at the right. Label the places ones, tens, hundreds, then thousands.',
    'The 2 occupies the hundreds place. Two hundreds make 200 mL. You can check the whole label by adding 1,000 + 200 + 50 + 0.',
  ),
  operations: task(
    'Count the refills',
    'Six people each pack two full bottles. The team also carries three spare bottles between them. How many bottles are there altogether?',
    'bottles',
    15,
    'Draw one pair for each person. Add the shared spares just once.',
    'The six pairs contain 6 × 2 = 12 bottles. Add three shared spares for a total of 15. Multiplying 6 × (2 + 3) would give every person three spares.',
  ),
  'signed-numbers': task(
    'Log the change',
    'The kit starts with 18 litres. The team uses 7 litres and then refills 3 litres. What signed change should go in the supply log?',
    'L',
    -4,
    'Treat a withdrawal as negative and a refill as positive. Report the net effect of these two entries.',
    'Using water contributes −7 L and refilling contributes +3 L. The change is −4 L. The new level of 14 L is a useful check.',
  ),
  fractions: task(
    'Split the supply',
    'The team has 18 litres in equal bottles. It sets aside one third for the return walk. How many litres are left for the outward walk?',
    'L',
    12,
    'Draw three equal sections. Set aside just one of them.',
    'Divide 18 by 3 to get 6 litres per section. Two sections remain for the outward walk, so the team has 2 × 6 = 12 litres.',
  ),
  ratios: task(
    'Scale the mix',
    'A field kit contains six identical sample jars. Together they hold 750 millilitres. How many millilitres would ten jars hold at the same fill level?',
    'mL',
    1250,
    'Find the amount per jar before scaling to ten.',
    'Each jar holds 750 ÷ 6 = 125 mL. Ten jars hold 10 × 125 = 1,250 mL. As a check, the total increases in the ratio 10 to 6.',
  ),
  percentages: task(
    'Protect a reserve',
    'Reserve 10% of an 18 litre supply. After allocating 15 litres for field work, how much remains outside the reserve?',
    'L',
    1.2,
    'Compute the reserve from the original supply before subtracting the allocation.',
    'Ten percent of 18 is 1.8 L. There are 18 − 1.8 = 16.2 L available. Subtracting 15 leaves a margin of 1.2 L.',
  ),
} satisfies ChapterTasks
