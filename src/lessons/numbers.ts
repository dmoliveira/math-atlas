import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  'place-value': {
    goal: 'Read a decimal digit by digit, round to a requested place and work out what a rounded reading can tell you.',
    recall: [
      'How many loose beads would you get by undoing four bundles of ten and adding two loose beads?',
      'Each bundle contributes ten, so you have 40 + 2 = 42 beads. The 4 records the number of bundles. Its contribution to the total is 40.',
    ],
    concept: [
      'What the zero holds open',
      'Write 406.08 on a place-value chart. The 4 counts hundreds, the 6 counts ones and the 8 counts hundredths. The empty tens and tenths still need positions. If you erased the zero just after the point, the 8 would move into the tenths place and become ten times as valuable.',
      'A decimal point fixes the boundary between whole units and parts of a unit. Put two measurements one below the other with their points aligned. You can append zeros on the far right of the fractional part to give them the same number of places. Compare from the left until two digits differ.',
    ],
    comparison: {
      caption: 'Three lengths near 4 metres',
      columns: ['Reading', 'In hundredths of a metre', 'Nearest tenth'],
      rows: [
        ['4.06 m', '406', '4.1 m'],
        ['4.30 m', '430', '4.3 m'],
        ['4.34 m', '434', '4.3 m'],
      ],
      observation:
        'The last two readings round to the same tenth. Keep the original digits for a comparison or a calculation, then round the result to the precision you need.',
    },
    example: {
      title: 'Can a measured strip fit in a frame?',
      problem:
        'A ruler reads 8.47 cm. A frame accepts strips up to 8.48 cm. A label will show the length to the nearest tenth. What should the label say, and can you decide the fit from the label alone?',
      steps: [
        [
          'Find the neighbours',
          'A tenth is ten hundredths. The neighbouring tenths are 8.4 and 8.5. Writing an extra zero makes it easy to count the gaps.',
          tex`8.40<8.47<8.50`,
        ],
        [
          'Choose the nearer mark',
          'The strip is seven hundredths above the lower mark and three hundredths below the upper one. The shorter distance gives the label.',
          tex`8.50-8.47=0.03`,
        ],
        [
          'Compare at the original precision',
          'The original reading is one hundredth below the limit. On those readings the strip fits, even though the rounded label looks too large.',
          tex`8.48-8.47=0.01`,
        ],
      ],
      check:
        'A strip measuring 8.49 cm would also carry the label 8.5 cm, yet it would exceed the limit. The label alone cannot settle the question.',
    },
    exercises: [
      [
        'Read a single digit',
        'What is the value contributed by the 6 in 2,064.13?',
        'Count left from the ones position, which is immediately before the point.',
        [
          'The 4 counts ones. The 6 is one position to its left, in the tens place.',
          'Six groups of ten contribute 60. The hundreds place is empty.',
        ],
        60,
      ],
      [
        'Round a distance',
        'A surveyor records 13.956 m. Round directly to the nearest tenth of a metre. Enter the number of metres.',
        'Write the next two tenths as 13.900 and 14.000.',
        [
          'The distance from 13.900 is 0.056 m. The distance from 14.000 is 0.044 m.',
          'The higher mark is closer. Report 14.0 m. The final zero records the requested precision.',
        ],
        14,
      ],
      [
        'Compare two readings',
        'A student says 0.409 is greater than 0.41 because 409 is greater than 41. How would you test the claim with the same unit?',
        'Write both numbers in thousandths.',
        [
          'The first reading contains 409 thousandths. Since one hundredth is ten thousandths, 0.41 contains 410 thousandths.',
          'The second reading is larger by one thousandth. The original comparison mixed two different units.',
        ],
      ],
    ],
    connection: [
      'errors',
      'A rounding interval tells an engineer how much a measurement might differ from its displayed value. The same idea gives a bound on the error in a computed result.',
    ],
  },
  operations: {
    goal: 'Translate a story into a calculation, identify which quantities repeat and check the result by regrouping.',
    recall: [
      'How many dots are in three rows of four dots each? How many rows of three would hold that same count?',
      'Count 4 + 4 + 4 to get 12. Turning the rectangle gives four rows of three, so 3 × 4 and 4 × 3 both count the same dots.',
    ],
    concept: [
      'Which part of the story repeats?',
      'A delivery has five boxes with six bottles each and a separate bag of two bottles. Draw a boundary around one box. Only the six bottles inside the boundary repeat five times. If the driver puts a bag of two in every box, the repeated group now holds eight bottles.',
      'Read parentheses as instructions to make one quantity before using it in the next operation. When a quantity is divided into equal groups, ask whether the divisor is the number of groups or their size. With 24 bottles, dividing by six can give four bottles per box or four boxes of six.',
    ],
    comparison: {
      caption: 'How the same three numbers describe different deliveries',
      columns: ['Arrangement', 'Calculation', 'Bottles'],
      rows: [
        ['Five boxes, two loose', '5 × 6 + 2', '32'],
        ['Two extras in each box', '5 × (6 + 2)', '40'],
        ['Two extra boxes', '(5 + 2) × 6', '42'],
      ],
      observation:
        'Read the multiplication aloud with its units. In the last row, seven boxes times six bottles per box gives 42 bottles. Adding boxes to bottles would mix units.',
    },
    example: {
      title: 'Packing a school order',
      problem:
        'A teacher needs two pencils and one eraser for every student in four classes of 18. The store has 25 loose pencils, sells pencils in packs of ten and has enough erasers. How many packs should the teacher buy?',
      steps: [
        [
          'Count the students',
          'Every class has the same size. Find the total once, since both supplies depend on this number.',
          tex`4\times18=72`,
        ],
        [
          'Account for the loose pencils',
          'Each student needs two pencils. Deduct the supply already on hand from the total demand. The erasers go into a separate count.',
          tex`2\times72-25=119`,
        ],
        [
          'Buy enough whole packs',
          'Eleven packs supply only 110 pencils. The remaining nine require one more pack, so the teacher buys twelve.',
          tex`119=11\times10+9`,
        ],
      ],
      check:
        'Twelve packs and 25 loose pencils give 145. Handing out 144 leaves one spare. The teacher also supplies 72 erasers, making 216 items handed out.',
    },
    exercises: [
      [
        'Group before multiplying',
        'Calculate 5 × (7 − 2) + 3.',
        'Find the size of one group before counting all five.',
        [
          'Inside the parentheses, 7 − 2 gives 5.',
          'Five groups of 5 make 25. Add the three separate items to get 28.',
        ],
        28,
      ],
      [
        'Fill the crates',
        'A stall has seven trays with 12 apples each. One apple in each tray is bruised. Pack the remaining apples into crates of eight. How many full crates can be filled?',
        'Remove the bruised fruit before dividing. Keep track of any remainder.',
        [
          'Each tray contributes 11 apples, giving 7 × 11 = 77.',
          'Nine crates take 72 apples and five remain. A tenth full crate would need 80 apples.',
        ],
        9,
      ],
      [
        'Explain the order',
        'A friend proposes that 36 ÷ 6 × 3 and 36 ÷ (6 × 3) always agree. What would each instruction do to 36 counters?',
        'Use the first division to form six equal piles.',
        [
          'In the first instruction, each of six piles has six counters. Taking three such piles gives 18.',
          'In the second, divide the counters among 18 piles. Each has two. The parentheses change what the divisor counts.',
        ],
      ],
    ],
    connection: [
      'expressions',
      'Replace the class size with n. The total pencil demand becomes 4 × n × 2. Using a letter lets the same calculation serve a different class size.',
    ],
  },
  'signed-numbers': {
    goal: 'Use a reference point and a direction to calculate final position, signed change and total distance.',
    recall: [
      'A marker at 2 moves three places left. Which number does it reach?',
      'Read the positions in order. The first step reaches 1, the second reaches 0 and the third reaches −1. Zero is one of the positions on the line.',
    ],
    concept: [
      'A position and a change answer different questions',
      'Set the entrance of a building at height zero. A room at −6 m lies six metres below it. A climb of +4 m describes movement, so the new height is −2 m. You can decide the direction of the movement from its sign even before you know the starting height.',
      'For the reverse journey, start at −2 m and move down four metres. The two changes add to zero. The distance walked is eight metres because both trips cover four. When subtracting a negative, picture undoing a movement to the left by moving the same distance to the right.',
    ],
    comparison: {
      caption: 'Three trips starting at −6 m',
      columns: ['Finish', 'Change in height', 'Distance on a direct trip'],
      rows: [
        ['−9 m', '−9 − (−6) = −3 m', '3 m'],
        ['−6 m', '−6 − (−6) = 0 m', '0 m'],
        ['+2 m', '2 − (−6) = +8 m', '8 m'],
      ],
      observation:
        'For the trip across zero, the first six metres reach the entrance. Two more metres reach the destination. Taking the absolute value of the change gives the direct distance.',
    },
    example: {
      title: 'Read a diving robot’s log',
      problem:
        'A robot starts 7 m below the surface. It descends 5 m, rises 9 m and descends 2 m. Find its final height relative to the surface, its net change and its total vertical travel.',
      steps: [
        [
          'Choose a direction',
          'Use upward as positive. The starting height is −7 m and the changes are −5, +9 and −2 metres.',
          tex`-7-5=-12`,
        ],
        [
          'Follow the turns',
          'The climb brings the robot to −3 m. The last descent puts it two metres lower.',
          tex`-12+9-2=-5`,
        ],
        [
          'Separate change from distance',
          'The robot finishes two metres above its starting point. To count all the travel, add the lengths of the three legs.',
          tex`-5-(-7)=2,\quad 5+9+2=16`,
        ],
      ],
      check:
        'The three signed changes also sum to +2 m. Adding this to the starting height gives −5 m. The 16 m of travel includes movements that cancel each other in the height calculation.',
    },
    exercises: [
      [
        'Subtract a negative',
        'Evaluate −8 − (−11).',
        'Ask how far you move from −11 to reach −8.',
        [
          'Moving from −11 to −8 takes three steps to the right.',
          'The change is positive, so −8 − (−11) = +3.',
        ],
        3,
      ],
      [
        'Record the net change',
        'An instrument starts at −4 °C, warms by 9 °C, cools by 12 °C and warms by 1 °C. What is the net change in degrees Celsius?',
        'Add only the three changes, with signs.',
        [
          'The sum of the changes is 9 − 12 + 1 = −2 °C.',
          'The final temperature is −6 °C. Subtracting the initial −4 °C confirms a fall of 2 °C.',
        ],
        -2,
      ],
      [
        'Find a missing journey',
        'Two walkers both start at −3 and finish at 4. One travels 7 units and the other travels 11. Give a possible route for each and explain why the net changes agree.',
        'Try two steps in the wrong direction before walking to 4.',
        [
          'One walker goes directly from −3 to 4, a distance of 7. The other goes from −3 to −5, then from −5 to 4, travelling 2 + 9 = 11.',
          'Their signed changes are +7 and −2 + 9 = +7. The two endpoints determine the change even when the paths differ.',
        ],
      ],
    ],
    connection: [
      'vectors',
      'A journey on a map needs a signed change in each coordinate. The pair of changes gives a displacement vector, and its length gives the direct distance.',
    ],
  },
  fractions: {
    goal: 'Choose a common unit for fractions, add unlike parts and recognise when a fraction refers to a new whole.',
    recall: [
      'If you cut each fourth of a strip into three equal pieces, how many pieces now cover the strip? How many cover one original fourth?',
      'There are 4 × 3 = 12 pieces in the whole. Three of them make one original fourth. You have just found 1/4 = 3/12 by changing the unit of measurement.',
    ],
    concept: [
      'Choose a piece that fits both fractions',
      'To add 1/4 and 1/6, look for a size of piece that fills a quarter and a sixth exactly. Twelfths work because 12 is a multiple of both denominators. A quarter takes three twelfths and a sixth takes two. The sum is five twelfths. A larger common denominator, such as 24, works too.',
      'With a fraction of a quantity, ask which amount you are dividing. Taking 1/4 of a ribbon 2/3 of a metre long means dividing that shorter length into four. Each share is 2/12 of a metre. To picture the multiplication, draw three columns and four rows. Two columns of one row cover two of the twelve cells.',
    ],
    comparison: {
      caption: 'Three ways to add one quarter and one sixth',
      columns: ['Unit', 'Rename the pieces', 'Total'],
      rows: [
        ['Twelfths', '3/12 + 2/12', '5/12'],
        ['Twenty-fourths', '6/24 + 4/24', '10/24'],
        ['Thirty-sixths', '9/36 + 6/36', '15/36'],
      ],
      observation:
        'In each row the pieces have equal size. You can simplify the last two answers by dividing both counts by a common factor. The amount stays fixed.',
    },
    example: {
      title: 'Two cuts from a roll of cloth',
      problem:
        'A dressmaker cuts 3/8 of a roll for a jacket. She uses 1/3 of what remains for a pocket. What fraction of the original roll is left? How much cloth is that on a 24 m roll?',
      steps: [
        [
          'Find the new whole',
          'After the first cut, five eighths remain. The pocket uses one of three equal shares of this remainder.',
          tex`1-\frac38=\frac58`,
        ],
        [
          'Measure the second cut',
          'Split each of those five eighths into three. One share takes five of the original roll’s 24 equal pieces.',
          tex`\frac13\times\frac58=\frac5{24}`,
        ],
        [
          'Count the pieces left',
          'Five eighths is fifteen twenty-fourths. Remove five pieces for the pocket and simplify. Each twenty-fourth is one metre on this roll, so ten pieces give 10 m.',
          tex`\frac{15}{24}-\frac5{24}=\frac5{12}`,
        ],
      ],
      check:
        'In metres, the jacket takes 9, leaving 15. A third of 15 is 5. The final 10 m agrees with 5/12 of 24. The two cuts and the remainder add up to 24 m.',
    },
    exercises: [
      [
        'Add unlike parts',
        'Find 5/6 + 3/8. Enter a fraction or a decimal.',
        'Try twenty-fourths. How many fit in each sixth and in each eighth?',
        [
          'One sixth contains four twenty-fourths, so 5/6 = 20/24. One eighth contains three, so 3/8 = 9/24.',
          'The sum is 29/24, or one whole and five twenty-fourths. An answer above one makes sense because 3/8 exceeds the missing 1/6.',
        ],
        29 / 24,
      ],
      [
        'Work with a remainder',
        'A tank contains 40 litres. A gardener uses 3/5 of the water, then uses 1/4 of what remains. How many litres are left?',
        'Find the quantity left after the first use before taking a quarter.',
        [
          'The first use takes 24 litres, leaving 16. A quarter of 16 is 4 litres.',
          'The tank now holds 12 litres. You can also keep 2/5 of the original and then keep 3/4 of that, giving 6/20 of 40.',
        ],
        12,
      ],
      [
        'Judge a shortcut',
        'A classmate adds 1/2 and 1/3 by writing 2/5. Use a bound and a common unit to show why that result fails.',
        'Adding a positive quantity to one half must increase it.',
        [
          'Two fifths is less than a half because four fifths is less than one. A sum of a half and a positive third must exceed a half.',
          'Using sixths, the two quantities are 3/6 and 2/6. Their sum is 5/6. The shortcut has changed the size of the pieces while counting them.',
        ],
      ],
    ],
    connection: [
      'conditional',
      'Counting a fraction of a smaller group is the first step in conditional probability. If you only inspect faulty parts, the number of faulty parts becomes your new total.',
    ],
  },
  ratios: {
    goal: 'Scale a mixture, convert units in a rate and recognise when a fixed rate would give the wrong prediction.',
    recall: [
      'A mixture has three cups of oats and two cups of nuts. How much of each ingredient makes twice as much mixture?',
      'Double both counts to get six cups of oats and four of nuts. The ratio 6 to 4 simplifies to 3 to 2. Each batch has the same share of oats.',
    ],
    concept: [
      'Name the quantity in the denominator',
      'The ratio of oats to nuts is 3 to 2. To find the fraction of oats in the whole mixture, use the full five cups as the denominator. To find how much oats to add per cup of nuts, use the two cups of nuts. The answers, 3/5 and 3/2, serve different purposes.',
      'A rate is a quotient with units attached. Write 15 kilometres in 30 minutes as 0.5 kilometres per minute. To express it per hour, multiply by 60 minutes per hour. The minutes cancel, giving 30 kilometres per hour. If the speed varies, this describes the average over that trip.',
    ],
    comparison: {
      caption: 'A tap delivering 240 millilitres every 30 seconds',
      columns: ['Elapsed time', 'Water delivered', 'Rate in mL/s'],
      rows: [
        ['10 s', '80 mL', '80 ÷ 10 = 8'],
        ['30 s', '240 mL', '240 ÷ 30 = 8'],
        ['90 s', '720 mL', '720 ÷ 90 = 8'],
      ],
      observation:
        'The quotient stays constant. Tripling the time triples the amount delivered. If the tap takes several seconds to reach full flow, this table will overestimate the first few seconds.',
    },
    example: {
      title: 'How long will the reservoir take to fill?',
      problem:
        'A pump delivers 750 mL in 20 seconds. A reservoir already holds 1.5 L and needs 6 L in total. Assume a steady flow. How long should the pump run?',
      steps: [
        [
          'Measure the missing amount',
          'Both starting and target volumes are in litres. Subtract them before converting the difference to match the pump rating.',
          tex`6-1.5=4.5\ \mathrm L=4500\ \mathrm{mL}`,
        ],
        [
          'Count equal deliveries',
          'The pump adds 750 mL every twenty seconds. Divide the volume needed by the volume in one delivery.',
          tex`4500\div750=6`,
        ],
        [
          'Recover the time',
          'Six intervals of twenty seconds give 120 seconds. Divide by sixty seconds per minute to report the runtime.',
          tex`6\times20=120\ \mathrm s=2\ \mathrm{min}`,
        ],
      ],
      check:
        'In one minute the pump delivers three lots of 750 mL, or 2.25 L. Two minutes add 4.5 L. With the original 1.5 L, the reservoir reaches 6 L.',
    },
    exercises: [
      [
        'Scale a mixture',
        'A paint mix uses blue and white in the ratio 2 to 5 by volume. How many millilitres of blue are needed for 350 mL of paint?',
        'Find how much one of the seven equal parts holds.',
        [
          'There are 2 + 5 = 7 equal parts. Each part is 350 ÷ 7 = 50 mL.',
          'Blue takes two parts, so use 100 mL of blue. The remaining 250 mL is white.',
        ],
        100,
      ],
      [
        'Convert a rate',
        'A conveyor carries 180 packages every 45 seconds. At that steady rate, how many packages move in five minutes?',
        'Convert five minutes to seconds and find the rate per second.',
        [
          'The conveyor moves 180 ÷ 45 = 4 packages per second.',
          'Five minutes is 300 seconds, so the count is 4 × 300 = 1,200 packages.',
        ],
        1200,
      ],
      [
        'Test a prediction',
        'A printer takes 10 seconds to warm up, then prints one sheet every two seconds. A student times five sheets from a cold start and doubles the time to predict ten sheets. How far off is the prediction?',
        'Count the warm-up once for each job.',
        [
          'Five sheets take 10 + 5 × 2 = 20 seconds. Doubling predicts 40 seconds.',
          'Ten sheets need 10 + 10 × 2 = 30 seconds. The 10-second overestimate comes from counting the fixed setup time twice.',
        ],
      ],
    ],
    connection: [
      'slope',
      'The printer has a fixed setup time and a steady time per sheet. Plot time against sheet count. The per-sheet rate becomes the slope and the setup time becomes the intercept.',
    ],
  },
  percentages: {
    goal: 'Identify the base of a percentage, distinguish percentage points from relative change and reverse a change.',
    recall: [
      'What is 10% of 70? What is 5% of the same amount?',
      'One tenth of 70 is 7. Half of that is 3.5, so 5% of 70 is 3.5. Both calculations use the same starting amount.',
    ],
    concept: [
      'Keep the base in view',
      'A class grows from 20 to 25 students. The increase is five students. Compared with the original 20, that is 5/20 = 25%. If the class then returns to 20 students, the drop is still five students, but the base is now 25. The relative decrease is 5/25 = 20%.',
      'For a rise of 25%, keep the original 100% and add 25% of it. Multiplying by 1.25 does both at once. To undo the rise, divide by 1.25. This is equivalent to multiplying by 0.8. The two factors multiply to one, which is why a 20% reduction restores the original amount.',
    ],
    comparison: {
      caption: 'A survey with 200 responses and a rising approval rate',
      columns: ['Approval rate', 'Approvals', 'Change from 40%'],
      rows: [
        ['40%', '80', '0 points'],
        ['45%', '90', '5 points'],
        ['50%', '100', '10 points'],
      ],
      observation:
        'From 40% to 50% the increase is ten percentage points. The number of approvals grows by 20 out of 80, a relative increase of 25%.',
    },
    example: {
      title: 'Work backwards from a sale price',
      problem:
        'A shop gives a 20% discount and then adds a 5% service charge to the discounted price. A buyer pays £84. What was the shelf price, and how much did the buyer save overall?',
      steps: [
        [
          'Find the multiplier for each change',
          'The sale leaves 80% of the shelf price. The service charge brings the discounted price to 105% of itself.',
          tex`0.80\times1.05=0.84`,
        ],
        [
          'Recover the starting price',
          'The payment is 84% of the original. Divide by the combined multiplier to recover the amount corresponding to 100%.',
          tex`84\div0.84=100`,
        ],
        [
          'Compare the two prices',
          'The shelf price was £100. The saving is £16, so the overall reduction is 16% of the starting price.',
          tex`(100-84)\div100=0.16`,
        ],
      ],
      check:
        'A 20% discount takes £100 down to £80. The charge is 5% of £80, or £4. Adding that gives the recorded payment of £84.',
    },
    exercises: [
      [
        'Recover the base',
        'A row of seats is 60% occupied. There are 42 occupied seats. How many seats are in the row?',
        'Convert 60% to a multiplier and reverse the multiplication.',
        [
          'The occupied count is 0.6 times the total. Divide 42 by 0.6 to get 70.',
          'Check by taking six tenths of 70. Each tenth is seven seats, so six tenths is 42.',
        ],
        70,
      ],
      [
        'Combine changes',
        'A storage limit starts at 500 GB. It grows by 20%, then falls by 15% of its new size. What limit remains in GB?',
        'Use 1.2 for the increase and 0.85 for the decrease.',
        [
          'The increase adds 100 GB, producing 600 GB.',
          'Fifteen percent of 600 is 90. Subtracting it leaves 510 GB, two percent above the original.',
        ],
        510,
      ],
      [
        'Compare two reports',
        'A defect rate falls from 4% to 3%. One report says it fell by one percentage point and another says it fell by 25%. How can both be right?',
        'Imagine 100 parts in each batch and compare the two counts of defects.',
        [
          'The difference between the quoted rates is one percentage point. With 100 parts in each batch, the counts fall from four to three.',
          'The reduction of one defect is one quarter of the original four. This is a relative reduction of 25%.',
        ],
      ],
    ],
    connection: [
      'exponentials',
      'If a quantity changes by the same percentage each period, the same multiplier appears repeatedly. Powers give a compact way to calculate the result after many periods.',
    ],
  },
} satisfies ChapterText
