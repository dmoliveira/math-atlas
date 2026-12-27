import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  mapping: {
    goal: 'Describe a function’s allowed inputs and possible outputs, and decide whether a rule gives exactly one output per input.',
    recall: [
      'Can you divide 12 by zero? Can you take the real square root of zero?',
      'There is no number which, multiplied by zero, gives 12. Division by zero is undefined. Zero squared is zero, so its square root is defined and equals zero.',
    ],
    concept: [
      'Start with the allowed inputs',
      'The rule f(x) = √x assigns each nonnegative real input a unique nonnegative output. Its domain is the set of allowed inputs. Its range contains exactly the outputs the rule produces there. If you use f to turn a square’s area into a side length, both quantities are nonnegative for a physical reason.',
      'A restriction on the input can shrink the range. With 1 ≤ x ≤ 9, every output of √x lies between 1 and 3, and every number in that interval occurs. To see the last point, square any proposed output in the interval. It gives an allowed input.',
    ],
    comparison: {
      caption: 'The same squaring rule on three domains',
      columns: ['Domain of x', 'What happens at zero?', 'Range of x²'],
      rows: [
        ['[−2, 3]', 'Zero is included', '[0, 9]'],
        ['[1, 3]', 'Zero is excluded', '[1, 9]'],
        ['(−2, 0)', 'Zero is excluded', '(0, 4)'],
      ],
      observation:
        'For an interval crossing zero, check the interior as well as the endpoints. The smallest square can occur at zero, even if both endpoints have larger squares.',
    },
    example: {
      title: 'Find the operating range of a sensor',
      problem:
        'A sensor uses the rule y = √(12 − 3x), where x is a nonnegative input. Which real inputs are valid? What outputs occur, and which input gives y = 3?',
      steps: [
        [
          'Check the square root',
          'The expression under the root must be at least zero. Combine that condition with the nonnegative input requirement.',
          tex`12-3x\geq0\quad\Rightarrow\quad0\leq x\leq4`,
        ],
        [
          'Find the extreme readings',
          'As x rises from zero to four, the quantity under the root decreases continuously from 12 to zero. The readings cover the whole interval between their endpoints.',
          tex`0\leq y\leq\sqrt{12}=2\sqrt3`,
        ],
        [
          'Work back from a reading',
          'A reading of three means the quantity under the root equals nine. Solve the resulting linear equation.',
          tex`12-3x=9\quad\Rightarrow\quad x=1`,
        ],
      ],
      check:
        'At x = 1, the sensor reads √9 = 3. The input lies in the allowed interval. A reading of −3 would fail because the square root always gives a nonnegative output.',
    },
    exercises: [
      [
        'Find the endpoint',
        'For f(x) = √(2x − 6), what is the smallest real input in the domain?',
        'Allow the quantity inside the square root to equal zero.',
        [
          'The condition is 2x − 6 ≥ 0. Adding six and dividing by two gives x ≥ 3.',
          'At x = 3 the square root is zero. The endpoint is included.',
        ],
        3,
      ],
      [
        'Test a possible output',
        'For g(x) = 5/(x + 2), what input produces the output 1/2?',
        'Solve for the denominator, then check the excluded input.',
        [
          'To divide five and obtain a half, the denominator must equal ten.',
          'Thus x + 2 = 10 and x = 8. The excluded value is −2, so this input is valid.',
        ],
        8,
      ],
      [
        'Inspect a relation',
        'A relation contains the pairs (1, 4), (2, 4), (3, 5) and (3, 6). Which pair or pairs can you remove to make it a function while keeping all three inputs?',
        'Group the pairs by the first coordinate.',
        [
          'The input 3 has two possible outputs. Remove either (3, 5) or (3, 6) to give it just one.',
          'Inputs 1 and 2 can both have output 4. A function allows different inputs to share an output.',
        ],
      ],
    ],
    connection: [
      'composition',
      'A rule with several inputs giving the same output needs a restriction before you can reverse it. Domain choices determine whether an inverse exists.',
    ],
  },
  slope: {
    goal: 'Recover a linear model from two observations, interpret its slope and intercept in units and identify its useful interval.',
    recall: [
      'A machine makes 24 parts in six minutes at a constant rate. What is its output per minute?',
      'Divide the change in count by the elapsed time. The rate is 24/6 = 4 parts per minute. In three minutes it makes twelve.',
    ],
    concept: [
      'Measure change between two readings',
      'Use a pair of observations to find how much the output changes per unit of input. If a reading falls from 50 to 38 as time rises from two to five minutes, the changes are −12 and +3. The slope is −4 units per minute. Reversing both differences preserves the quotient.',
      'The intercept answers a different question. It gives the modelled output at input zero. A sloping line with a nonzero intercept can represent a fixed fee plus a rate. Dividing the total charge by the hours would mix the fixed fee with the hourly cost. Use differences to recover the rate.',
    ],
    comparison: {
      caption: 'A service with a standing charge and a usage fee',
      columns: ['Hours', 'Total charge', 'Charge per hour so far'],
      rows: [
        ['1', '£9', '£9'],
        ['2', '£13', '£6.50'],
        ['4', '£21', '£5.25'],
      ],
      observation:
        'Each additional hour costs £4. The average cost per hour falls because the same £5 starting charge is spread over more hours.',
    },
    example: {
      title: 'Calibrate a temperature probe',
      problem:
        'A probe gives a reading of 0.4 V at 10 °C and 1.6 V at 40 °C. Assume a straight-line relationship over this interval. Find the voltage at 25 °C and interpret the intercept.',
      steps: [
        [
          'Compute the slope',
          'Voltage is the output, so its change goes in the numerator. The units are volts per degree Celsius.',
          tex`m=\frac{1.6-0.4}{40-10}=0.04`,
        ],
        [
          'Find the intercept',
          'Use the first reading in V = mT + b. Subtract the temperature contribution to find the intercept.',
          tex`b=0.4-0.04(10)=0`,
        ],
        [
          'Predict inside the interval',
          'The model is V = 0.04T. Substituting the requested temperature gives the voltage.',
          tex`V(25)=0.04(25)=1.0\ \mathrm V`,
        ],
      ],
      check:
        'The temperature 25 °C lies halfway between the observed temperatures. Its reading should be halfway between 0.4 and 1.6 V. The intercept predicts zero volts at 0 °C, outside the tested interval.',
    },
    exercises: [
      [
        'Find a signed rate',
        'A cart is at 17 m after two seconds and at 5 m after six seconds. Find its average velocity in metres per second.',
        'Place the position change over the positive time change.',
        [
          'The position change is 5 − 17 = −12 m. Elapsed time is 6 − 2 = 4 s.',
          'The ratio is −12/4 = −3 m/s. The negative sign indicates movement towards smaller coordinates.',
        ],
        -3,
      ],
      [
        'Recover a fixed fee',
        'A service charges £22 for four hours and £37 for nine hours. Find the fixed fee in pounds if the hourly rate is constant.',
        'First find the cost of one extra hour.',
        [
          'The extra five hours cost £15, giving £3 per hour. Four hours account for £12.',
          'Subtract £12 from £22 to get the £10 fee. At nine hours the total is 10 + 9 × 3 = 37.',
        ],
        10,
      ],
      [
        'Diagnose a vertical line',
        'The points (3, 2) and (3, 8) lie on a vertical line. Why can it have no finite slope and no equation y = mx + b?',
        'Look at the difference in the horizontal coordinates.',
        [
          'The vertical change is six and the horizontal change is zero. The slope quotient would require division by zero.',
          'At x = 3 the proposed rule assigns a single value 3m + b. It cannot equal both 2 and 8. The line has equation x = 3.',
        ],
      ],
    ],
    connection: [
      'difference-quotient',
      'A curve has a different average rate over different intervals. Shrinking the interval around a point leads to the instantaneous slope.',
    ],
  },
  transformations: {
    goal: 'Read shifts, reflections and scale changes from a formula and track where a point moves on the transformed graph.',
    recall: [
      'What are the outputs of f(x) = x² at inputs −2, 0 and 2?',
      'The outputs are 4, 0 and 4. The graph is symmetric about the vertical axis because a number and its opposite have the same square.',
    ],
    concept: [
      'Track one point through the changes',
      'Suppose the graph of f contains (u, v), meaning f(u) = v. In g(x) = f(x − h), choose x = u + h. The input going into f is then u again, so the new point is (u + h, v). This explains why a minus sign inside the rule shifts the graph right for positive h.',
      'An outer operation acts on the output. In g(x) = a f(x − h) + k, the new point is (u + h, av + k). A negative a reverses the vertical direction, and its magnitude changes the vertical scale. The final addition moves every point by the same vertical amount.',
    ],
    comparison: {
      caption: 'Where the point (2, 4) on y = x² moves',
      columns: ['New function', 'Change', 'New point'],
      rows: [
        ['(x − 3)²', 'Right by three', '(5, 4)'],
        ['−2x²', 'Reflect and double', '(2, −8)'],
        ['−2(x − 3)² + 1', 'Both, then up one', '(5, −7)'],
      ],
      observation:
        'Substitute the new horizontal coordinate into each rule. The input to the square remains two in all three rows. The outer operations then determine the height.',
    },
    example: {
      title: 'Reposition a curved track',
      problem:
        'A track follows y = x². Move its lowest point to (4, 2) and compress vertical distances from that point by half. Write the new rule and find the height three units to either side of the lowest point.',
      steps: [
        [
          'Move the centre',
          'The new centre is at x = 4, so the horizontal distance with sign is x − 4. Squaring it gives the old relative height.',
          tex`(x-4)^2`,
        ],
        [
          'Scale and lift',
          'Halve the height above the low point. Add two to set the low point at height two.',
          tex`g(x)=\tfrac12(x-4)^2+2`,
        ],
        [
          'Evaluate both sides',
          'The requested positions are 1 and 7. Their signed offsets are −3 and 3, which have the same square.',
          tex`g(1)=g(7)=\tfrac12(9)+2=6.5`,
        ],
      ],
      check:
        'At x = 4, the square vanishes and the height is two. Everywhere else the square is positive, so the height exceeds two. The two computed points are equally far from the centre.',
    },
    exercises: [
      [
        'Track a point',
        'A function satisfies f(3) = 7. Find g(5) if g(x) = −f(x − 2) + 4.',
        'Work from the inside. First compute 5 − 2.',
        [
          'The input to f is 3, so f(5 − 2) is 7.',
          'Negating gives −7. Adding four places the new point at (5, −3).',
        ],
        -3,
      ],
      [
        'Find a maximum',
        'What is the maximum value of y = 9 − 3(x + 1)² over all real x?',
        'A square is nonnegative. Where does it vanish?',
        [
          'The largest output occurs when the subtracted term is zero. This happens at x = −1.',
          'The maximum value is 9. Every other input makes the subtracted term positive.',
        ],
        9,
      ],
      [
        'Compare the order',
        'Compare doubling all heights and then shifting up three with shifting up three and then doubling. Use a point with height four.',
        'Write the two operations as expressions in the original height y.',
        [
          'Doubling then shifting gives 2y + 3, so the new height is 11. Shifting then doubling gives 2(y + 3), producing 14.',
          'In the second order, the shift is doubled along with the original height. The two rules differ by three for every y.',
        ],
      ],
    ],
    connection: [
      'composition',
      'A sequence of transformations is a composition of functions. The order matters because the second rule acts on the first rule’s output.',
    ],
  },
  composition: {
    goal: 'Evaluate nested functions, find a valid input interval and reverse a sequence of operations in the correct order.',
    recall: [
      'Start with five, multiply by two and add three. What operations return you to five?',
      'The forward result is 13. Subtract three to get ten, then divide by two to get five. The undoing operations run in reverse order.',
    ],
    concept: [
      'Follow the intermediate value',
      'In g(f(x)), the function f acts first. Its output is the input to g. A valid x must pass the first domain test and produce an intermediate value that passes the second. For example, applying a reciprocal after subtracting four excludes x = 4 because the intermediate value would be zero.',
      'An inverse assigns each output its original input. If two inputs share an output, an inverse cannot choose between them. On nonnegative inputs, squaring has the square root as its inverse. On nonpositive inputs the inverse is the negative square root. Both branches recover their own starting points.',
    ],
    comparison: {
      caption: 'Two orders for f(x) = x + 3 and g(x) = 2x',
      columns: ['Input', 'g(f(x))', 'f(g(x))'],
      rows: [
        ['0', '2(0 + 3) = 6', '0 + 3 = 3'],
        ['2', '2(2 + 3) = 10', '4 + 3 = 7'],
        ['−3', '2(−3 + 3) = 0', '−6 + 3 = −3'],
      ],
      observation:
        'In the first order, the added three is doubled. In the second it is added after the doubling. The output difference is always three.',
    },
    example: {
      title: 'Decode a stored measurement',
      problem:
        'A measurement x is doubled, increased by six and then square-rooted. Only real outputs are allowed. What inputs are valid, and which measurement produced the stored value five?',
      steps: [
        [
          'Form the composite rule',
          'The first transformation produces 2x + 6. The square root requires this to be nonnegative, so x can be any real number from −3 upwards.',
          tex`y=\sqrt{2x+6},\quad x\geq-3`,
        ],
        [
          'Reverse the steps',
          'The stored result is nonnegative. Square it to undo the root, subtract six to undo the addition and divide by two.',
          tex`x=\frac{y^2-6}{2},\quad y\geq0`,
        ],
        [
          'Recover the input',
          'Use the stored value five. The recovered input satisfies the domain condition.',
          tex`x=\frac{25-6}{2}=9.5`,
        ],
      ],
      check:
        'Doubling 9.5 and adding six gives 25. Its principal square root is five. Restricting the inverse to nonnegative stored values prevents a negative reading from being accepted.',
    },
    exercises: [
      [
        'Compose two rules',
        'Let f(x) = 3x − 1 and g(x) = x². Find f(g(−2)).',
        'Square the input before applying the linear rule.',
        ['The inner rule gives g(−2) = 4.', 'The outer rule gives f(4) = 3 × 4 − 1 = 11.'],
        11,
      ],
      [
        'Reverse a calibration',
        'A display shows y = (x + 8)/4. What input gives a reading of 12?',
        'Undo the division before undoing the addition.',
        [
          'Multiplying by four gives x + 8 = 48. Subtracting eight gives x = 40.',
          'The forward calculation is (40 + 8)/4 = 12.',
        ],
        40,
      ],
      [
        'Find the lost information',
        'Squaring followed by taking a square root maps −7 to 7. Explain why this fails as an inverse on all real inputs and give a domain where it works.',
        'Compare the outputs produced by 7 and −7.',
        [
          'Both inputs produce the square 49. Taking its principal square root picks 7 in both cases.',
          'Restrict the original input to x ≥ 0. Now every output has a unique nonnegative square root, so the composition returns x.',
        ],
      ],
    ],
    connection: [
      'chain-rule',
      'The output of the inner function controls how quickly the outer function changes. The chain rule combines those two rates to differentiate a composition.',
    ],
  },
  exponentials: {
    goal: 'Identify the multiplier and time unit of an exponential model, compare it with additive growth and make a prediction.',
    recall: [
      'An amount of 50 rises by 20%. What multiplier takes you to the new amount?',
      'Keep the original amount and add one fifth of it. The multiplier is 1.20, and 50 × 1.20 = 60.',
    ],
    concept: [
      'Look at ratios between equally spaced readings',
      'A constant increase gives equal differences between successive readings. A constant percentage change gives equal ratios. Starting at 50 and adding ten each time gives 50, 60, 70. Starting at 50 and multiplying by 1.2 gives 50, 60, 72. The first change alone cannot distinguish the two models.',
      'If a sample keeps three quarters of its mass every two hours, the multiplier is 0.75 for a two-hour interval. Six hours contain three such intervals. Multiply the initial mass by 0.75³. For fractional intervals, using a real exponent assumes a continuous exponential model between observations.',
    ],
    comparison: {
      caption: 'Two forecasts from the same first reading',
      columns: ['Time step', 'Add ten', 'Grow by 20%'],
      rows: [
        ['0', '50', '50'],
        ['1', '60', '60'],
        ['2', '70', '72'],
        ['3', '80', '86.4'],
      ],
      observation:
        'In the last column, each increase is one fifth of the previous value. The increments grow from ten to twelve to 14.4 while the ratio remains 1.2.',
    },
    example: {
      title: 'Model a filter that removes a fixed fraction',
      problem:
        'A filter removes 40% of the particles in a tank on each pass. There are initially 2,500 particles. Predict the expected count after three passes and decide when it first falls below 400.',
      steps: [
        [
          'Find the retention factor',
          'Each pass leaves 60% of the current number. Write the model for n complete passes.',
          tex`N(n)=2500(0.6)^n`,
        ],
        [
          'Calculate successive counts',
          'The first pass leaves 1,500 and the second leaves 900. Multiply by 0.6 once more for the third.',
          tex`N(3)=2500(0.6)^3=540`,
        ],
        [
          'Check the threshold',
          'Three passes leave too many particles. The fourth pass reduces the predicted count to 324, below the limit.',
          tex`N(4)=540(0.6)=324<400`,
        ],
      ],
      check:
        'The sequence decreases because the multiplier lies between zero and one. The first three values exceed 400, so four is the first qualifying pass. Actual particle counts may vary around the prediction.',
    },
    exercises: [
      [
        'Count time intervals',
        'A 320 g sample loses half its mass every four hours. How many grams remain after 12 hours?',
        'Count four-hour intervals.',
        [
          'Twelve hours contains three intervals. Each halves the previous result.',
          'The mass follows 320 → 160 → 80 → 40 g. The multiplier over all three intervals is 1/8.',
        ],
        40,
      ],
      [
        'Recover the initial value',
        'A population grows by 10% each year. Its modelled size after two years is 605. What was its starting size?',
        'Divide by the combined multiplier over two years.',
        [
          'Two annual factors give 1.1² = 1.21. Divide 605 by 1.21.',
          'The starting size is 500. The forward predictions are 550 and 605.',
        ],
        500,
      ],
      [
        'Test a model',
        'A counter reads 120, 150, 180 and 210 at equally spaced times. Which model, a constant increase or a constant multiplier, fits all the values?',
        'Compare the first two successive ratios and differences.',
        [
          'The differences are all 30, so the additive model fits. It predicts 240 at the next time.',
          'The first ratio is 150/120 = 1.25. The second is 180/150 = 1.2. A constant multiplier cannot produce both.',
        ],
      ],
    ],
    connection: [
      'separation',
      'A changing quantity whose rate of change is proportional to its present value follows a continuous exponential law. Separating variables explains the origin of that law.',
    ],
  },
  logarithms: {
    goal: 'Recover an unknown exponent, solve a threshold problem and use logarithm rules with their domain restrictions.',
    recall: [
      'Which power of two gives 32? Which power gives one quarter?',
      'Five factors of two give 32, so the first exponent is five. The reciprocal of 2² is 1/4, so the second is −2.',
    ],
    concept: [
      'Read a logarithm as a question about powers',
      'The expression log₂(32) asks how many powers of two are needed to reach 32 from one. Its value is five. The definition also accepts fractions. Since 2 raised to −2 is 1/4, the logarithm of 1/4 to base two is −2.',
      'A logarithm converts a multiplicative change into an additive one. Multiplying the input by eight adds three to its base-two logarithm. For a calculator that only has natural logarithms, write bˣ = y and take the natural log of both sides. Then x ln b = ln y, so x = ln y / ln b.',
    ],
    comparison: {
      caption: 'Equal steps along a logarithmic scale',
      columns: ['Input y', 'As a power of ten', 'Base-ten logarithm'],
      rows: [
        ['0.01', '10⁻²', '−2'],
        ['1', '10⁰', '0'],
        ['100', '10²', '2'],
      ],
      observation:
        'Each jump in the input multiplies it by 100. Each jump in the logarithm adds two. Multiplicative distances become equal spacings on a logarithmic axis.',
    },
    example: {
      title: 'Plan a sequence of upgrades',
      problem:
        'A storage array starts at 6 TB. Every upgrade multiplies capacity by 1.5. How many complete upgrades are needed to reach at least 50 TB?',
      steps: [
        [
          'Set the target',
          'For n upgrades, divide the desired capacity by the starting capacity to find the multiplier needed.',
          tex`6(1.5)^n\geq50\quad\Rightarrow\quad(1.5)^n\geq25/3`,
        ],
        [
          'Find the crossing',
          'A logarithm to base 1.5 increases with its input. The real exponent at equality is a little above five.',
          tex`n=\frac{\ln(25/3)}{\ln(1.5)}\approx5.229`,
        ],
        [
          'Round in the required direction',
          'Five upgrades fall short. The first integer at or above the crossing is six.',
          tex`6(1.5)^5=45.5625,\quad 6(1.5)^6\approx68.34`,
        ],
      ],
      check:
        'One more multiplication takes 45.5625 TB above the target. The result requires rounding up even though 5.229 is closer to five.',
    },
    exercises: [
      [
        'Solve for an exponent',
        'Evaluate log₂(1/32).',
        'Write 1/32 as a power of two.',
        ['The number 32 is 2⁵, so its reciprocal is 2⁻⁵.', 'The logarithm returns that exponent, −5.'],
        -5,
      ],
      [
        'Solve an exponential equation',
        'Find x if 3 raised to the power 2x − 1 equals 81.',
        'Rewrite 81 as a power of the same base.',
        [
          'Since 81 = 3⁴, equality of the powers gives 2x − 1 = 4.',
          'Add one and divide by two to get x = 2.5. Substitution recovers exponent four.',
        ],
        2.5,
      ],
      [
        'Reject a false law',
        'A student says log₂(a + b) = log₂(a) + log₂(b) for positive inputs. Test a = 1 and b = 1, then state the related valid rule.',
        'Recall the logarithms of one and two.',
        [
          'The left side is log₂(2) = 1. The right side is zero plus zero. The equality fails.',
          'The sum of logarithms equals the logarithm of the product ab. This follows from adding the exponents when multiplying powers of the same base.',
        ],
      ],
    ],
    connection: [
      'binary-search',
      'A search that halves the remaining possibilities at each comparison needs a number of steps governed by a base-two logarithm.',
    ],
  },
} satisfies ChapterText
