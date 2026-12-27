import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  expressions: {
    goal: 'Build an expression from a description, simplify it by grouping like terms and test it with a value.',
    recall: [
      'A box holds two red and three blue pens. How many pens of each colour are in four boxes?',
      'Four copies of two red pens give eight red pens. Four copies of three blue pens give twelve blue pens. You can count the colours separately or multiply the total of five by four.',
    ],
    concept: [
      'What a letter stands for',
      'If one packet contains x stamps, three packets contain 3x stamps. The letter can stand for any allowed packet size. The number in front is the coefficient. It counts copies of the variable part. A single x has coefficient one, so 3x + x is 4x.',
      'You can combine two terms when the full variable parts match. In an area calculation, x² square tiles and 3x edge tiles grow differently when x changes. Keep x² + 3x as a sum. To see why, compare the totals for two different sizes.',
    ],
    comparison: {
      caption: 'A square of tiles with three extra rows',
      columns: ['Side length x', 'Square x²', 'Total x² + 3x'],
      rows: [
        ['1', '1', '1 + 3 = 4'],
        ['2', '4', '4 + 6 = 10'],
        ['4', '16', '16 + 12 = 28'],
      ],
      observation:
        'Doubling the side quadruples the square’s area and doubles the extra rows. If you combined the two terms as 4x, you would get 16 instead of 28 at x = 4.',
    },
    example: {
      title: 'One expression for a print order',
      problem:
        'A printer prepares six bundles with n leaflets and two labels each. Three leaflets are removed from the order for checking. Write the number of items delivered, then find it for n = 15.',
      steps: [
        [
          'Count one bundle',
          'The bundle has n leaflets and two labels. The same group occurs six times. The three removed items come from the entire order.',
          tex`6(n+2)-3`,
        ],
        [
          'Distribute and collect',
          'Multiply both parts of the bundle by six. The twelve labels and the removal of three items give a net constant of nine.',
          tex`6n+12-3=6n+9`,
        ],
        [
          'Substitute the packet size',
          'Replace every occurrence of n with 15. The six bundles originally contain 90 leaflets.',
          tex`6(15)+9=99`,
        ],
      ],
      check:
        'Count the finished order directly. There are 87 leaflets and 12 labels, making 99 items. Increasing n by one adds six items, as the coefficient predicts.',
    },
    exercises: [
      [
        'Evaluate with a negative',
        'Find 4(2x − 1) + 3x when x = −2.',
        'Put brackets around the negative value in both places.',
        [
          'Inside the parentheses, 2(−2) − 1 = −5. The first group contributes −20.',
          'The other term gives −6, so the sum is −26. Simplifying to 11x − 4 gives the same result.',
        ],
        -26,
      ],
      [
        'Track a setup charge',
        'A machine uses 5 minutes to start and 3 minutes for each part. Two identical runs each produce n parts. How many minutes do both runs take for n = 12?',
        'Decide whether the setup happens once or twice.',
        [
          'Each run takes 5 + 3n minutes. Two runs take 2(5 + 3n) = 10 + 6n.',
          'For twelve parts per run, the production time is 72 minutes. The two setups bring the total to 82 minutes.',
        ],
        82,
      ],
      [
        'Test an identity',
        'A student claims 3(x + 2) = 3x + 2 for all x. Use a value of x and a grouping argument to correct it.',
        'Start at x = 0 and count the extra items.',
        [
          'At zero the left side gives six while the right gives two. One counterexample disproves the claim.',
          'There are three copies of the extra two. Distributing gives 3x + 6 for every x.',
        ],
      ],
    ],
    connection: [
      'equations',
      'When you know the total number of printed items, the same expression becomes an equation. You can use it to recover the number of leaflets in each bundle.',
    ],
  },
  equations: {
    goal: 'Solve an equation with an unknown on both sides and distinguish a unique solution from a contradiction or an identity.',
    recall: [
      'Which operation undoes multiplying by five? Which operation undoes adding seven?',
      'Divide by five to recover the original amount after multiplication. Subtract seven to reverse addition. For a sequence of operations, undo the last one first.',
    ],
    concept: [
      'Keep the two sides equal',
      'An equation asks which values make two expressions equal. Imagine a balance holding equal masses. Subtracting the same amount on each side keeps the balance level. You can also add a multiple of the unknown on each side because both sides gain the same amount for any candidate value.',
      'To solve 5x − 2 = 2x + 7, subtract 2x from both sides. Three copies of x now balance nine after adding two. Divide by three to get x = 3. If all copies of x cancel, inspect the remaining statement. A true equality allows every value, while a false equality allows none.',
    ],
    comparison: {
      caption: 'What survives when the variable terms cancel?',
      columns: ['Equation', 'After subtracting 2x', 'Solutions'],
      rows: [
        ['5x − 2 = 2x + 7', '3x − 2 = 7', 'x = 3'],
        ['2x − 2 = 2x − 2', '−2 = −2', 'All real x'],
        ['2x − 2 = 2x + 7', '−2 = 7', 'None'],
      ],
      observation:
        'Only the first row leaves a nonzero coefficient to divide by. In the other rows the truth of the equation is independent of x.',
    },
    example: {
      title: 'Find the load on each shelf',
      problem:
        'A rack holds five identical boxes and a 6 kg tool case. Another holds three of the same boxes and an 18 kg case. Both racks carry equal loads. Find the mass of one box.',
      steps: [
        [
          'Define the unknown',
          'Let m be the mass of one box in kilograms. Each side is a total load in kilograms.',
          tex`5m+6=3m+18`,
        ],
        [
          'Remove identical loads',
          'Remove three boxes and 6 kg from both sides. Two boxes on the first side now balance 12 kg on the other.',
          tex`5m-3m=18-6`,
        ],
        [
          'Divide into equal shares',
          'The two boxes have equal mass. Each accounts for half of the remaining 12 kg.',
          tex`2m=12\quad\Rightarrow\quad m=6`,
        ],
      ],
      check:
        'Put 6 kg back into the original descriptions. The first rack carries 30 + 6 = 36 kg and the second carries 18 + 18 = 36 kg.',
    },
    exercises: [
      [
        'Collect the unknowns',
        'Solve 7x − 4 = 3x + 16.',
        'Subtract 3x from both sides, then add four.',
        [
          'Subtracting 3x gives 4x − 4 = 16. Adding four gives 4x = 20.',
          'Dividing by four gives x = 5. Both sides equal 31 at this value.',
        ],
        5,
      ],
      [
        'Recover a length',
        'A rectangle has perimeter 38 cm. Its length is 3 cm more than its width. Find the width in centimetres.',
        'Let the width be w. The perimeter includes two widths and two lengths.',
        [
          'The lengths are w + 3, so 2w + 2(w + 3) = 38. Simplify to 4w + 6 = 38.',
          'Four widths total 32 cm, giving w = 8 cm. The 11 cm length gives perimeter 2(8 + 11) = 38 cm.',
        ],
        8,
      ],
      [
        'Spot the contradiction',
        'Can any real number satisfy 3(x + 2) = 3x + 5? Show what happens when you expand the left side.',
        'Compare the constant parts after subtracting 3x.',
        [
          'Expansion gives 3x + 6 = 3x + 5. Subtracting 3x gives 6 = 5.',
          'The statement is false for every x. The left side always exceeds the right by one, so there is no solution.',
        ],
      ],
    ],
    connection: [
      'systems',
      'A single equation can determine one unknown. With two unknowns, a second independent balance can give the information needed to find both.',
    ],
  },
  inequalities: {
    goal: 'Solve a bound, write its interval and translate the allowed values into a decision about whole numbers.',
    recall: [
      'Which is larger, −2 or −6? What happens to the order when you multiply both by −1?',
      'On a number line, −2 lies to the right of −6. Their opposites are 2 and 6. Now 2 lies to the left of 6, so the order reverses.',
    ],
    concept: [
      'When to reverse a comparison',
      'Think of an inequality as a statement about the order of two points. Adding five moves both points to the right by five places. Multiplying by a positive number stretches or shrinks their separation. Both operations preserve the order.',
      'Multiplying by a negative number also reflects the points across zero. For instance, −3x ≤ 12 means x ≥ −4 after division by −3. Test x = 0, which satisfies the original inequality. An endpoint belongs to the answer when equality is allowed. Use a square bracket for an included endpoint.',
    ],
    comparison: {
      caption: 'How to read bounds at four',
      columns: ['Words', 'Interval', 'Whole numbers at or above zero'],
      rows: [
        ['At most four', '[0, 4]', '0, 1, 2, 3, 4'],
        ['Below four', '[0, 4)', '0, 1, 2, 3'],
        ['More than four', '(4, ∞)', '5, 6, 7, …'],
      ],
      observation:
        'The first two rows include the lower bound zero because the counts are nonnegative. An infinite end always takes a round bracket because it has no finite endpoint.',
    },
    example: {
      title: 'How many files can a device store?',
      problem:
        'A device has 96 MB free. Each file uses 7 MB. A program needs strictly more than 19 MB to remain free. Find the greatest number of whole files that can be stored.',
      steps: [
        [
          'Write the remaining space',
          'Let n count files. Each new file reduces the remaining storage by seven. The strict comparison excludes exactly 19 MB.',
          tex`96-7n>19`,
        ],
        [
          'Isolate the count',
          'Subtract 96 on both sides, then divide by −7. The negative divisor reverses the direction.',
          tex`-7n>-77\quad\Rightarrow\quad n<11`,
        ],
        [
          'Apply the whole-number restriction',
          'A count starts at zero. The largest allowed integer below eleven is ten.',
          tex`n\in\{0,1,\ldots,10\}`,
        ],
      ],
      check:
        'Ten files leave 26 MB. Eleven would leave exactly 19 MB, failing the strict condition. Checking the first rejected count guards against an off-by-one error.',
    },
    exercises: [
      [
        'Reverse the sign',
        'Find the smallest integer satisfying 5 − 3x < −4.',
        'Subtract five, then divide by a negative number.',
        [
          'The inequality becomes −3x < −9. Division by −3 gives x > 3.',
          'The first integer is 4. Substituting gives −7 < −4. At x = 3 the two sides are equal.',
        ],
        4,
      ],
      [
        'Fit two bounds',
        'A machine can pack between 40 and 70 parts inclusive. It starts with 16 parts and receives groups of six. How many different nonnegative whole group counts are possible?',
        'Solve both ends of 40 ≤ 16 + 6n ≤ 70.',
        [
          'Subtract 16 from all three expressions and divide by six to get 4 ≤ n ≤ 9.',
          'The possible counts are 4, 5, 6, 7, 8 and 9. There are six because both endpoints qualify.',
        ],
        6,
      ],
      [
        'Justify an interval',
        'A student solves −2x ≥ 8 as [−4, ∞). Give a counterexample and write the correct interval.',
        'Try a point in the proposed interval and check the original product.',
        [
          'Zero lies in the proposed interval, but −2 × 0 = 0 falls short of 8.',
          'Dividing by −2 reverses the order, giving x ≤ −4. The interval is (−∞, −4] because equality is allowed.',
        ],
      ],
    ],
    connection: [
      'objectives',
      'An optimisation problem begins by describing which choices are allowed. Intersecting bounds like these produces the feasible set over which you can search for the best choice.',
    ],
  },
  systems: {
    goal: 'Model two constraints, eliminate one unknown and decide whether a second equation provides new information.',
    recall: [
      'If two boxes together weigh 13 kg and one weighs 5 kg, how much does the other weigh?',
      'Subtract the known mass from the total. The other box weighs 8 kg. Once you know one unknown, the total determines the other.',
    ],
    concept: [
      'Why subtraction works',
      'Suppose two types of tile cover different areas. Knowing the tile count gives an equation x + y = n, where x and y count the two kinds. Many pairs satisfy that equation. A second equation can use the total area to distinguish them.',
      'If each small tile covers two units and each large one covers five, start by imagining all n tiles are small. That would give area 2n. Every replacement by a large tile adds three units. Subtracting twice the count equation from the area equation isolates precisely those extra units.',
    ],
    comparison: {
      caption: 'Pairs of constraints on two real numbers',
      columns: ['First line', 'Second line', 'What they share'],
      rows: [
        ['x + y = 8', '2x + y = 11', '(3, 5)'],
        ['x + y = 8', '2x + 2y = 16', 'Every point on the line'],
        ['x + y = 8', '2x + 2y = 17', 'No point'],
      ],
      observation:
        'Doubling the first line gives 2x + 2y = 16. If the second line has the same left side, only that total can be consistent. The third row describes parallel lines.',
    },
    example: {
      title: 'Calibrate two kinds of sensor',
      problem:
        'Two type A sensors and three type B sensors draw 19 mA in total. Four type A sensors and one type B sensor draw 23 mA. Each sensor of a given type draws the same current. Find the two individual currents.',
      steps: [
        [
          'Translate the measurements',
          'Write a and b for the current of one sensor of each type, measured in milliamps.',
          tex`2a+3b=19,\quad 4a+b=23`,
        ],
        [
          'Make the counts match',
          'Double the first measurement. Both equations now include four type A sensors. Their difference comes entirely from the five extra B sensors.',
          tex`(4a+6b)-(4a+b)=38-23`,
        ],
        [
          'Recover both currents',
          'Five B sensors draw 15 mA, so b = 3. The second equation then leaves 20 mA for four type A sensors.',
          tex`5b=15,\quad 4a=20,\quad a=5`,
        ],
      ],
      check:
        'The first group draws 2 × 5 + 3 × 3 = 19 mA. The second draws 4 × 5 + 3 = 23 mA. Both original readings are needed for the check.',
    },
    exercises: [
      [
        'Eliminate one variable',
        'Find y in the system 3x + 2y = 16 and 3x − y = 7.',
        'Subtract the second equation from the first, including its negative term.',
        [
          'The x terms cancel. The y terms give 2y − (−y) = 3y and the constants give 9.',
          'So y = 3. The second line gives 3x = 10, and inserting x = 10/3 into the first gives 16.',
        ],
        3,
      ],
      [
        'Balance a mixture',
        'A dry mix contains 14 kg of two grains. One costs £2 per kg and the other £5 per kg. The total cost is £49. How many kilograms of the dearer grain are present?',
        'Price the entire batch at £2 per kg first.',
        [
          'All 14 kg at the cheaper price would cost £28. The actual bill is £21 higher.',
          'Each kilogram of the dearer grain adds £3. There must be seven kilograms of each, giving 7 × 2 + 7 × 5 = £49.',
        ],
        7,
      ],
      [
        'Recognise dependent information',
        'A second measurement gives 6x + 9y = 30 after a first measurement of 2x + 3y = 10. Can the two measurements determine both unknowns? Give two solutions.',
        'Divide the second measurement by three.',
        [
          'The second equation simplifies to the first. Every pair satisfying the first automatically satisfies the second.',
          'For example, (5, 0) and (2, 2) both give 10 on the first left side. A new measurement needs a different ratio of coefficients.',
        ],
      ],
    ],
    connection: [
      'elimination',
      'Matching one pair of coefficients is the first step in elimination. A matrix records the coefficients and totals so that the same operations can handle several unknowns.',
    ],
  },
  powers: {
    goal: 'Use exponents to count repeated factors, interpret negative powers and distinguish a principal square root from an equation’s roots.',
    recall: [
      'What does 2 × 2 × 2 × 2 equal? How many factors of two are present?',
      'There are four factors. Pairing them gives 4 × 4 = 16. The compact notation is 2⁴, read as two to the fourth power.',
    ],
    concept: [
      'Follow a pattern through zero',
      'List 2³, 2² and 2¹. The results are 8, 4 and 2. Moving down one exponent divides the previous value by two. Continuing the pattern gives 2⁰ = 1 and 2⁻¹ = 1/2. The base must be nonzero to make these divisions possible.',
      'A square root asks for a nonnegative side length of a square with a specified area. A square of area 49 has side length seven. The equation x² = 49 also accepts −7 because two negative factors produce a positive product. Your answer depends on whether you are finding a length or solving an equation.',
    ],
    comparison: {
      caption: 'Keep the base at three',
      columns: ['Exponent', 'Factors or reciprocal', 'Value'],
      rows: [
        ['2', '3 × 3', '9'],
        ['1', '3', '3'],
        ['0', '3 ÷ 3', '1'],
        ['−1', '1 ÷ 3', '1/3'],
      ],
      observation:
        'Move up a row to multiply by three. Move down to divide by three. The same pattern explains why multiplying powers of three adds their exponents.',
    },
    example: {
      title: 'How much smaller is a model?',
      problem:
        'A scale model of a cube has edges one fifth as long as the original. The original edge is 30 cm. Find the model’s edge, one face area and volume, then compare its volume with the original.',
      steps: [
        [
          'Scale the length',
          'Each edge has one dimension. Dividing the original edge by five gives the model edge.',
          tex`30\times5^{-1}=6\ \mathrm{cm}`,
        ],
        [
          'Scale the face',
          'Each face has two edges that both shrink. Its area is the product of the two new lengths, one twenty-fifth of the original area.',
          tex`6^2=36\ \mathrm{cm}^2`,
        ],
        [
          'Scale the volume',
          'The height also shrinks by a factor of five. Multiply the new area by six, or apply the cube of the length factor.',
          tex`6^3=216\ \mathrm{cm}^3,\quad (1/5)^3=1/125`,
        ],
      ],
      check:
        'The original volume is 30³ = 27,000 cubic centimetres. Dividing by 125 gives 216. A fivefold reduction in each length makes space for 125 small cubes inside the original.',
    },
    exercises: [
      [
        'Cancel common factors',
        'Evaluate 3⁴ × 3² ÷ 3⁵.',
        'Count factors of three before and after cancellation.',
        [
          'The two products in the numerator supply six factors of three. The denominator cancels five.',
          'One factor remains, giving 3¹ = 3.',
        ],
        3,
      ],
      [
        'Recover the side',
        'A square solar panel has area 0.81 m². Find the length of a side in centimetres.',
        'Take the principal square root in metres before changing units.',
        [
          'Since 0.9 × 0.9 = 0.81, the nonnegative length is 0.9 m.',
          'Multiply by 100 centimetres per metre to get 90 cm. The area would be 90² = 8,100 square centimetres.',
        ],
        90,
      ],
      [
        'Explain a missing sign',
        'A friend writes √(x²) = x for every real x. Where does this fail, and how would you correct it?',
        'Test a negative input and recall how the square root is defined.',
        [
          'At x = −4 the square is 16 and its principal square root is 4. The proposed rule would give −4.',
          'The positive and negative inputs of the same magnitude give the same square. The correct rule is √(x²) = |x|.',
        ],
      ],
    ],
    connection: [
      'logarithms',
      'An exponent tells you how many times a factor is used. Given the base and the result, a logarithm recovers the exponent.',
    ],
  },
  quadratics: {
    goal: 'Factor a quadratic, recover the roots and use the shape of the graph to check which solutions fit a problem.',
    recall: [
      'Which two positive whole numbers multiply to 12 and add to seven?',
      'Three and four work because 3 × 4 = 12 and 3 + 4 = 7. The other positive factor pairs, 1 with 12 and 2 with 6, have sums 13 and 8.',
    ],
    concept: [
      'Read the middle term from a product',
      'Multiply (x + p)(x + q) by distributing both factors. The four products are x², qx, px and pq. The middle terms combine to (p + q)x. This is why a search for factors of the constant must also check their sum.',
      'A factored expression exposes the zeros. If the equation is (x − 2)(x − 6) = 0, either factor can be zero. The graph crosses the horizontal axis at 2 and 6. Halfway between those values, at 4, the factors have equal magnitudes and opposite signs. That midpoint is the turning point.',
    ],
    comparison: {
      caption: 'What the discriminant says about real roots',
      columns: ['Equation', 'b² − 4ac', 'Real roots'],
      rows: [
        ['x² − 8x + 12 = 0', '64 − 48 = 16', '2 and 6'],
        ['x² − 8x + 16 = 0', '64 − 64 = 0', '4 twice'],
        ['x² − 8x + 20 = 0', '64 − 80 = −16', 'None'],
      ],
      observation:
        'Adding four to the constant lifts the entire graph by four units. The first curve dips below zero, the second touches zero and the third stays above it.',
    },
    example: {
      title: 'Choose a frame width',
      problem:
        'A photograph measures 12 cm by 8 cm. A border of equal width surrounds all four sides. The framed rectangle has area 192 cm². Find the width of the border.',
      steps: [
        [
          'Write the outside dimensions',
          'Call the width x centimetres. Both dimensions grow by twice the border width because it appears at each end.',
          tex`(12+2x)(8+2x)=192`,
        ],
        [
          'Simplify before factoring',
          'Expanding gives 96 + 40x + 4x². Subtract 192 and divide by four. Look for a product of −24 and a sum of ten.',
          tex`x^2+10x-24=(x+12)(x-2)`,
        ],
        [
          'Interpret both roots',
          'The product vanishes at −12 and 2. A physical border has positive width, so choose 2 cm.',
          tex`x=-12\quad\text{or}\quad x=2`,
        ],
      ],
      check:
        'The outer dimensions are 16 cm and 12 cm, giving 192 cm². The border adds 96 cm² to the original 96 cm² photograph.',
    },
    exercises: [
      [
        'Find a negative root',
        'Find the smaller real root of x² + 3x − 28 = 0.',
        'Look for factors of −28 whose sum is three.',
        [
          'The factors 7 and −4 have product −28 and sum 3. Write (x + 7)(x − 4) = 0.',
          'The two roots are −7 and 4. The smaller root is −7.',
        ],
        -7,
      ],
      [
        'Solve a nonmonic equation',
        'Find the positive root of 2x² + x − 15 = 0.',
        'Try a product with leading terms 2x and x. The constants must multiply to −15.',
        [
          'The product (2x − 5)(x + 3) expands to 2x² + (6 − 5)x − 15.',
          'The roots are 5/2 and −3. The positive one is 2.5, and substitution gives 12.5 + 2.5 − 15 = 0.',
        ],
        2.5,
      ],
      [
        'Explain a repeated root',
        'Why does x² − 10x + 25 touch the horizontal axis without crossing it? Compare the signs on either side of the root.',
        'Find a square with middle term −10x.',
        [
          'The expression equals (x − 5)². It reaches zero at 5 and takes a positive value on both sides.',
          'At 4 and 6 the values are both one. The sign stays positive on either side because a nonzero real square is positive.',
        ],
      ],
    ],
    connection: [
      'extrema',
      'The midpoint between the roots gives the turning point of a quadratic. Differentiation lets you find a turning point even when there are no real roots.',
    ],
  },
} satisfies ChapterText
