import {
  type ChapterGuides,
  guide,
  frame,
  round,
  teal,
  orange,
  ink,
  jade,
  peach,
  blue,
  ivory,
  lilac,
  box,
  ball,
  arrow,
  line,
  text,
  times,
  strip,
  numberLine,
  columns,
} from './paper.tsx'

export default {
  'place-value': guide(
    'Move a single digit',
    ['Position of 5', 0, 4, 1, 1, ['Hundreds', 'Tens', 'Ones', 'Tenths', 'Hundredths']],
    (n) => {
      const tags = ['100', '10', '1', '0.1', '0.01']
      return frame(
        <>
          {text(260, 29, 'Value of each place', teal, 17)}
          {times(5, (i) => {
            const x = 76 + i * 91 + (i > 2 ? 9 : 0)
            return (
              <>
                {text(x, 67, tags[i], i === n ? orange : ink, 19)}
                {box(x - 37, 86, 74, 88, i === n ? peach : '#dfeae3', 11)}
                {text(x, 134, i === n ? '5' : '0', ink, 44)}
              </>
            )
          })}
          {ball(303, 166, 5, ink)}
          {arrow(76 + n * 91 + (n > 2 ? 9 : 0), 217, 76 + n * 91 + (n > 2 ? 9 : 0), 185, orange)}
        </>,
        '5 × ' + tags[n] + ' = ' + round(5 * 10 ** (2 - n)),
        n === 2
          ? 'Five ones make five. Move one space right to make half a unit.'
          : 'The point stays put. Each move to the left makes the value ten times as large.',
      )
    },
    'Set one small square aside and call it one. A row of ten squares becomes a strip. Ten strips fill a hundred-square board. Now count 205 squares without writing the zero. The two remaining digits would say 25. A zero keeps an empty place visible.',
    'You can regroup without changing the amount. Exchange one strip for ten singles to turn 3 tens and 2 ones into 2 tens and 12 ones. The same exchange explains borrowing in subtraction. To measure less than one square, split the square into ten equal strips and name each one a tenth.',
    'The longer decimal can be smaller. Compare 0.9 with 0.15 by writing 0.90 and 0.15. Ninety hundredths is greater than fifteen hundredths.',
    'A sensor rounds positive distances to the nearest tenth of a metre, with halfway values rounded up. Its display reads 4.7 m. Which true distances could it represent? Two such readings are added. Can their true sum round to 9.5 m?',
    'Mark the midpoints between 4.6, 4.7 and 4.8. Try a pair near the upper endpoint.',
    [
      'The possible distances run from 4.65 m inclusive to 4.75 m exclusive. Exactly 4.75 would display 4.8.',
      'Two distances together can be anywhere from 9.30 m inclusive to 9.50 m exclusive. Adding displayed values alone gives 9.4 m.',
      'Choose 4.74 m twice. Each display reads 4.7 m, yet 9.48 m rounds to 9.5 m. Keep unrounded measurements until the final step.',
    ],
  ),
  operations: guide(
    'Where do the extra two go?',
    ['Number of groups', 1, 6, 1, 4],
    (n) =>
      frame(
        <>
          {text(34, 26, n + ' × 3 + 2', ink, 22, 'start')}
          {times(n, (i) => (
            <>
              {box(34 + 66 * i, 46, 59, 46, '#dceae1')}
              {times(3, (j) => ball(48 + 66 * i + 15 * j, 69, 6.5, teal))}
            </>
          ))}
          {times(2, (j) => ball(452 + 24 * j, 69, 9, orange))}
          {line(34, 112, 486, 112, '#cadaD2', 1)}
          {text(34, 139, n + ' × (3 + 2)', ink, 22, 'start')}
          {times(n, (i) => (
            <>
              {box(34 + 76 * i, 160, 69, 46, '#dceae1')}
              {times(5, (j) => ball(45 + 76 * i + 12 * j, 183, 5.2, j < 3 ? teal : orange))}
            </>
          ))}
        </>,
        3 * n + 2 + ' items above · ' + 5 * n + ' below',
        n === 1
          ? 'With one group, both rules give the same total. Try two groups.'
          : 'Below, every group gets the orange pair. Above, only one pair is added to the total.',
      ),
    'Read a calculation as an instruction for building groups. Three boxes of four pencils and a single spare make 4 + 4 + 4 + 1. Multiplication compresses that repeated part to 3 × 4. If a spare goes in each box, the group size becomes five.',
    'Draw a rectangle with three rows and five columns. Split it after column four. The left piece has 3 × 4 dots, the right piece has 3 × 1. This is why multiplying a sum distributes across both terms. Factoring reverses the move by finding the common row count.',
    'In 24 ÷ 4 × 2 the product and division have equal priority. Move left to right to get 12. With 24 ÷ (4 × 2) you get 3.',
    'A club packs six trays. Each tray has four rows of five cups, but two cups per tray are cracked. Three unopened packs of eight cups are also available. How many full teams of seven can be served, and how many cups remain?',
    'Work out the usable cups on one tray first. Use the remainder to check the division.',
    [
      'One tray gives 4 × 5 − 2 = 18 usable cups. The six trays give 108.',
      'The unopened packs supply 3 × 8 = 24 more. Together the club has 132 cups.',
      'Since 18 × 7 = 126 and 19 × 7 = 133, there are 18 full teams and six cups left.',
    ],
  ),
  'signed-numbers': guide(
    'Walk across zero',
    ['Final position', -6, 6, 1, 3],
    (n) => {
      const { X, axisLine } = numberLine(-6, 6, 140)
      return frame(
        <>
          {axisLine}
          {text(260, 35, 'Start at −3', teal, 21)}
          {line(X(-3), 92, X(-3), 138, teal, 2, true)}
          {arrow(X(-3), 91, X(n), 91, orange, 4)}
          {ball(X(-3), 140, 7, teal)}
          {ball(X(n), 140, 6, orange, ivory)}
          {line(X(n), 95, X(n), 134, orange, 2, true)}
          {text(260, 211, 'Distance travelled = ' + Math.abs(n + 3), ink, 19)}
        </>,
        round(n) + ' − (−3) = ' + round(n + 3),
        n === -3
          ? 'Returning to the same point gives zero change.'
          : n < -3
            ? 'The motion is leftwards. Change is negative and distance is positive.'
            : 'The motion is rightwards. You can move up even while staying below zero.',
      )
    },
    'A position tells you where you are relative to a chosen origin. A change tells you which way to move and how far. Starting at −3 and moving right by 2 gets you to −1. Reversing that move takes you back to −3.',
    'To find a missing change, ask what you must add to the starting position to get the ending position. Going from −3 to 5 requires 3 steps to zero and 5 more to the right. Subtracting the starting position gives 5 − (−3) = 8. The two descriptions agree.',
    'Distance between two positions is the absolute value of their difference. A path with a reversal can be longer than the distance between the endpoints.',
    'A lift starts on floor −4, rises to floor 7, descends to −2 and finishes on floor 1. Floors are evenly spaced and include zero. What are its net change and total travel? Can another route with those endpoints travel exactly 24 floors?',
    'Let U and D count the floors travelled up and down. Compare U + D with U − D.',
    [
      'The three changes are +11, −9 and +3. The net change is +5. The total travel is 11 + 9 + 3 = 23 floors.',
      'Any such route has U − D = 5, so U = D + 5. Its total length must be 2D + 5.',
      'Twice an integer plus five is odd. A 24-floor route is impossible while each move covers a whole number of floors.',
    ],
  ),
  fractions: guide(
    'Cut the same bar into smaller pieces',
    ['Pieces per third', 1, 6, 1, 2],
    (n) =>
      frame(
        <>
          {text(33, 30, '2 of 3 pieces', teal, 18, 'start')}
          {text(487, 30, '2/3', teal, 21, 'end')}
          {strip(32, 50, 456, 49, 3, 2, jade)}
          {text(33, 139, 2 * n + ' of ' + 3 * n + ' pieces', blue, 18, 'start')}
          {text(487, 139, 2 * n + '/' + 3 * n, blue, 21, 'end')}
          {strip(32, 158, 456, 49, 3 * n, 2 * n, lilac)}
          {line(336, 39, 336, 219, orange, 2.5, true)}
          {ball(336, 106, 4, orange)}
        </>,
        '2/3 = ' + 2 * n + '/' + 3 * n,
        'The orange mark never moves. Each third now holds ' +
          n +
          (n === 1 ? ' piece.' : ' smaller pieces.') +
          ' The shaded lengths still match.',
      ),
    'First decide what counts as one whole. Stretch a paper strip from 0 to 1. Fold it into three equal sections, then shade two. The shaded length is two copies of one third. If you unfold it and cut only the unshaded part, counting pieces alone will no longer measure length fairly.',
    'Now fold every third in half. Each part is half as long and there are twice as many parts. Multiplying by 2/2 has multiplied by one. This explains why common denominators work. To add a half and a third, rename both in sixths. Three sixths plus two sixths leaves just one piece short of a whole.',
    'Check the base of every fraction. Half of what remains after a third is used equals half of two thirds, or one third of the original.',
    'A tank is 3/4 full. A team uses 2/5 of the water in it, then adds 18 litres. The tank is now 3/5 full. How many litres does the tank hold, and how much water was used?',
    'Call the full capacity one. Find the fraction of the tank represented by 18 litres.',
    [
      'After the team uses 2/5 of the contents, it keeps 3/5 of 3/4. That is 9/20 of the full capacity.',
      'The final level is 3/5 = 12/20. The 18 litres supplied the missing 3/20. One twentieth is 6 litres, so the tank holds 120 litres.',
      'It started with 90 litres. Removing 36 leaves 54. Adding 18 gives 72 litres, exactly 3/5 of 120.',
    ],
  ),
  ratios: guide(
    'Scale a mixture',
    ['Batches', 1, 6, 1, 3],
    (n) =>
      frame(
        <>
          {text(28, 25, 'Juice', orange, 19, 'start')}
          {text(489, 25, 2 * n + ' cups', ink, 19, 'end')}
          {times(n, (i) => (
            <>
              {box(28 + 78 * i, 46, 69, 52, '#ffe2be')}
              {times(2, (j) => ball(49 + 78 * i + 27 * j, 72, 10, orange))}
            </>
          ))}
          {text(28, 135, 'Water', blue, 19, 'start')}
          {text(489, 135, 3 * n + ' cups', ink, 19, 'end')}
          {times(n, (i) => (
            <>
              {box(28 + 78 * i, 154, 69, 52, '#e0e7fd')}
              {times(3, (j) => ball(43 + 78 * i + 19 * j, 180, 7.5, blue))}
            </>
          ))}
        </>,
        2 * n + ' to ' + 3 * n + ' · ' + 5 * n + ' cups in total',
        'Every five cups contain two cups of juice. The juice fraction stays at 2/5 as you scale both ingredients.',
      ),
    'Place two orange counters next to three blue counters. One batch has five counters. Build a second identical batch and you still have two orange counters for every three blue ones. You can read a ratio by comparing two parts, or compare one part with the total.',
    'To work backwards from 35 cups, divide by the five cups in a batch. Seven batches need 14 cups of juice and 21 of water. When the quantities have different units, the same division can produce a rate. Kilometres divided by hours measures how far you travel per hour.',
    'Units can hide a large error. A rate in litres per minute times a time in seconds needs a conversion. Write 90 seconds as 1.5 minutes before multiplying.',
    'A printer makes 15 identical parts in 12 minutes at a steady rate. A second printer makes 9 in 6 minutes. Both start together. How many complete parts are ready after 10 minutes? How long until 33 are ready?',
    'Count completed parts for each printer separately. A fraction of a part cannot be shipped.',
    [
      'The first completes 1.25 parts per minute, the second 1.5. After 10 minutes they have made 12 whole parts and 15 whole parts, so 27 are ready.',
      'Together their continuous rate is 2.75 parts per minute. Before 33 ÷ 2.75 = 12 minutes, even the continuous total is below 33.',
      'At 12 minutes the first has made exactly 15 and the second exactly 18. The lower bound is achieved.',
    ],
  ),
  percentages: guide(
    'Raise and lower by the same percent',
    ['Percentage change (%)', 0, 60, 5, 25],
    (n) => {
      const p = 100 + n,
        end = p * (1 - n / 100)
      return frame(
        columns([100, p, end], ['Start', 'After rise', 'After fall'], 2, 160),
        '100 → ' + p + ' → ' + round(end),
        'The second change is ' +
          n +
          '% of ' +
          p +
          '. The overall loss is ' +
          round(100 - end) +
          '% of the starting amount.',
      )
    },
    'One percent is one share when a whole is split into a hundred equal shares. If the whole has 80 objects, one percent represents 0.8 objects on average. Ten percent represents eight. Expressing shares this way lets you compare groups of different sizes.',
    'A 20% rise keeps the original amount and adds 20 parts for every 100, giving a multiplier of 1.2. A 20% fall keeps 80 parts per 100, giving 0.8. Multiplying these factors gives 0.96. In general a rise and fall by the same fraction r multiply the original by (1 + r)(1 − r) = 1 − r².',
    'To undo a rise of 25%, divide by 1.25. Subtracting 25% of the larger amount removes too much. Recovering the smaller amount takes a 20% fall.',
    'A storage tool compresses a folder by 30%, then removes 20% of what remains. The result is 84 MB. What was the original size? What percentage increase takes 84 MB back to that size?',
    'Combine the two remaining fractions before working backwards. Identify the base for the last percentage.',
    [
      'The remaining fraction is 0.70 × 0.80 = 0.56. The total reduction is 44%.',
      'The original size was 84 ÷ 0.56 = 150 MB. Checking forward gives 105 MB after compression and then 84 MB.',
      'Restoring 66 MB relative to 84 MB needs an increase of 66/84 = 11/14, about 78.57%.',
    ],
  ),
} satisfies ChapterGuides
