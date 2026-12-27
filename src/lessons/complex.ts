import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  'imaginary-unit': {
    goal: 'Calculate with complex numbers, locate them in the plane and interpret multiplication by i as a rotation.',
    recall: [
      'What happens to (3, 2) under a quarter-turn counterclockwise about the origin?',
      'The horizontal unit direction turns upward and the vertical one turns left. Three horizontal steps become three upward steps, and two upward steps become two leftward steps. The point becomes (−2, 3).',
    ],
    concept: [
      'Give the second coordinate a multiplication rule',
      'Write a complex number as a + bi. The real coordinate is a and the imaginary coordinate is b. Addition follows the same rule as vector addition. Multiplication uses distribution together with i² = −1, so a product can send an imaginary contribution back to the real axis.',
      'Multiply a + bi by i. The result is ai + bi² = −b + ai. Its coordinates are (−b, a), precisely a quarter-turn counterclockwise. Applying that operation twice sends the point to its opposite. This geometric action explains why multiplying by i twice has the same effect as multiplying by −1.',
    ],
    comparison: {
      caption: 'Multiply 2 + 3i repeatedly by i',
      columns: ['Number of turns', 'Complex value', 'Point'],
      rows: [
        ['0', '2 + 3i', '(2, 3)'],
        ['1', '−3 + 2i', '(−3, 2)'],
        ['2', '−2 − 3i', '(−2, −3)'],
        ['3', '3 − 2i', '(3, −2)'],
      ],
      observation:
        'The fourth turn returns to the starting point. Each squared length is 2² + 3² = 13. Multiplication by i preserves length.',
    },
    example: {
      title: 'Multiply two numbers in rectangular form',
      problem:
        'Find (3 − 2i)(2 + 5i). Keep track of the real and imaginary contributions and check the length of the product.',
      steps: [
        [
          'Distribute all four products',
          'The real-real product is six. The two mixed products give 15i and −4i. The last term contains i².',
          tex`6+15i-4i-10i^2`,
        ],
        [
          'Replace the square of i',
          'The product of the imaginary terms contributes positive ten to the real coordinate. Combine the two mixed terms.',
          tex`6+10+(15-4)i=16+11i`,
        ],
        [
          'Compare the squared lengths',
          'The input squared lengths are 13 and 29. The product should have their product as its squared length.',
          tex`16^2+11^2=377=13\cdot29`,
        ],
      ],
      check:
        'Conjugating the input factors would reverse the sign of the imaginary part of the result. The length check catches many sign errors, but a separate expansion is needed to confirm the direction.',
    },
    exercises: [
      [
        'Read a product',
        'What is the real part of (4 + 3i)(2 + i)?',
        'Only the real-real and imaginary-imaginary products contribute.',
        [
          'The real-real product is eight. The imaginary product is 3i² = −3.',
          'Their sum is five. The remaining mixed terms give 10i.',
        ],
        5,
      ],
      [
        'Use the cycle',
        'What is the imaginary coefficient of i²⁷?',
        'Divide 27 by four and keep the remainder.',
        [
          'Since i⁴ = 1, six groups of four powers contribute one. Three powers remain.',
          'The remaining factor i³ is −i, so the imaginary coefficient is −1.',
        ],
        -1,
      ],
      [
        'Explain a rotation',
        'A student claims multiplying by −i simply changes the imaginary sign. Test the claim on 2 + i and describe the actual motion.',
        'Compare (−i)(2 + i) with the conjugate 2 − i.',
        [
          'The product is −2i − i² = 1 − 2i. The coordinates have changed from (2, 1) to (1, −2).',
          'This is a quarter-turn clockwise. Changing only the imaginary sign would reflect across the real axis and give (2, −1).',
        ],
      ],
    ],
    connection: [
      'euler-form',
      'Multiplication by i is one member of a continuous family of rotations. Euler’s formula describes the multiplier for any angle.',
    ],
  },
  conjugates: {
    goal: 'Find a conjugate, compute a reciprocal and use it to divide complex numbers and check the quotient.',
    recall: [
      'What point is the reflection of (−2, 5) across the horizontal axis?',
      'Reflection preserves the horizontal coordinate and reverses the vertical one. The result is (−2, −5).',
    ],
    concept: [
      'Turn the denominator into a real number',
      'For z = a + bi, its conjugate is a − bi. The points are reflections across the real axis. Multiplying them cancels the mixed terms, leaving a² + b². This is the squared distance from the origin and is positive for every nonzero complex number.',
      'To invert z, divide its conjugate by that squared distance. The conjugate reverses the angle and has the original magnitude. Dividing by the squared magnitude gives the reciprocal magnitude as well. This is why the conjugate alone is the inverse only when the original length is one.',
    ],
    comparison: {
      caption: 'Conjugates and reciprocals',
      columns: ['Original z', 'Conjugate', 'Reciprocal'],
      rows: [
        ['i', '−i', '−i'],
        ['1 + 2i', '1 − 2i', '(1 − 2i)/5'],
        ['3 − 4i', '3 + 4i', '(3 + 4i)/25'],
      ],
      observation:
        'The denominators are the squared lengths one, five and 25. Each reciprocal multiplies the original number to give one.',
    },
    example: {
      title: 'Undo a complex gain',
      problem:
        'A signal z is multiplied by 2 − 3i, producing 8 + i. Find z in rectangular form and check by applying the gain again.',
      steps: [
        [
          'Write the division',
          'The gain is nonzero, so a unique input exists. Multiply both parts of the quotient by the conjugate 2 + 3i.',
          tex`z=\frac{(8+i)(2+3i)}{(2-3i)(2+3i)}`,
        ],
        [
          'Reduce the two products',
          'The denominator is four plus nine. In the numerator the real contributions are 16 and −3, and the imaginary ones are 24i and 2i.',
          tex`z=\frac{13+26i}{13}`,
        ],
        [
          'Read the coordinates',
          'Divide both terms by 13. The original signal has real part one and imaginary coefficient two.',
          tex`z=1+2i`,
        ],
      ],
      check:
        'Multiplying (1 + 2i)(2 − 3i) gives 2 + 6 + (4 − 3)i = 8 + i. The gain has squared length 13 and the input five, giving output squared length 65.',
    },
    exercises: [
      [
        'Read a reciprocal',
        'Find the imaginary coefficient of 1/(3 + 4i).',
        'The squared length is 25. Divide the conjugate by it.',
        [
          'The conjugate is 3 − 4i. Multiplying it by 3 + 4i gives 25.',
          'The reciprocal is (3 − 4i)/25, so the imaginary coefficient is −4/25.',
        ],
        -4 / 25,
      ],
      [
        'Divide two numbers',
        'Find the real part of (7 + i)/(2 + i).',
        'Multiply the numerator and denominator by 2 − i.',
        [
          'The numerator becomes 14 − 7i + 2i − i² = 15 − 5i. The denominator is five.',
          'The quotient is 3 − i, so its real part is three.',
        ],
        3,
      ],
      [
        'Find when a shortcut works',
        'For which nonzero complex numbers is the reciprocal equal to the conjugate? Explain using the product of a number with its conjugate.',
        'An inverse must multiply the original number to give one.',
        [
          'The product is a² + b². Equality of the conjugate and reciprocal requires this product to be one.',
          'Conversely, if a² + b² = 1, the conjugate multiplies z to one and is its reciprocal. These points make up the unit circle.',
        ],
      ],
    ],
    connection: [
      'polar',
      'In polar form, taking a reciprocal negates the angle and inverts the radius. This gives the same operation as dividing a conjugate by the squared length.',
    ],
  },
  polar: {
    goal: 'Convert between rectangular and polar descriptions, choose the correct quadrant and multiply two complex numbers geometrically.',
    recall: [
      'For a point at (−3, 4), what is its distance from the origin and which quadrant contains it?',
      'Its distance is √(9 + 16) = 5. The negative horizontal coordinate and positive vertical coordinate place it in quadrant II.',
    ],
    concept: [
      'Represent a nonzero point by length and direction',
      'The magnitude r of a + bi is √(a² + b²). Its argument θ is any angle from the positive real axis to the vector. Then a = r cos θ and b = r sin θ. Angles that differ by a full turn give the same coordinates. At the origin the magnitude is zero and the direction is undefined.',
      'The ratio b/a gives the tangent when a is nonzero. Two opposite points have the same ratio, so inspect both signs before choosing an angle. A two-argument arctangent uses both coordinates. On an axis, read the direction directly. With polar descriptions, multiplying two numbers multiplies their lengths and adds their angles.',
    ],
    comparison: {
      caption: 'Three points with magnitude two',
      columns: ['Rectangular form', 'Direction in degrees', 'Direction in radians'],
      rows: [
        ['√3 + i', '30°', 'π/6'],
        ['−√3 + i', '150°', '5π/6'],
        ['−√3 − i', '210°', '7π/6'],
      ],
      observation:
        'The first and third points have identical tangent ratios and opposite directions. Their arguments differ by 180°.',
    },
    example: {
      title: 'Compose a rotation and a stretch',
      problem:
        'A signal has value 1 + i. Multiply it by −1 + i. Use polar form to predict the magnitude and argument of the result, then convert back.',
      steps: [
        [
          'Read both directions',
          'Both factors have magnitude √2. Their reference angles are 45°. The second factor is in quadrant II.',
          tex`\theta_1=\tfrac\pi4,\quad \theta_2=\tfrac{3\pi}4`,
        ],
        [
          'Combine the factors',
          'Multiplication stretches the length by √2 and turns the first vector counterclockwise by 135°.',
          tex`r=\sqrt2\sqrt2=2,\quad \theta=\pi`,
        ],
        [
          'Convert the result',
          'An angle of π points along the negative real axis. The imaginary coordinate vanishes.',
          tex`2(\cos\pi+i\sin\pi)=-2`,
        ],
      ],
      check:
        'Direct expansion gives −1 + i − i + i² = −2. The canceling imaginary terms agree with the predicted direction.',
    },
    exercises: [
      [
        'Measure a magnitude',
        'Find the magnitude of −5 + 12i.',
        'Use the two coordinates as perpendicular legs.',
        ['The squared length is (−5)² + 12² = 25 + 144 = 169.', 'The positive square root is thirteen.'],
        13,
      ],
      [
        'Choose the quadrant',
        'Find an argument of −1 − i in degrees in the interval from 0° inclusive to 360° exclusive.',
        'Both coordinates are negative and the reference angle is 45°.',
        [
          'The point lies in quadrant III. Travel 180° to the negative real axis and then another 45°.',
          'The requested angle is 225°. The equivalent angle −135° lies outside the requested interval.',
        ],
        225,
      ],
      [
        'Explain nonuniqueness',
        'Give two different positive angles for the same nonzero complex number. Why is the argument at zero a different issue?',
        'Start at angle 90° and add a full turn.',
        [
          'The number i has magnitude one and can be described by 90° or 450°. Both angles give the same coordinates.',
          'At zero the vector has no direction. There is no argument to recover from its two zero coordinates.',
        ],
      ],
    ],
    connection: [
      'roots-unity',
      'Dividing a full turn into equal angles gives equally spaced complex points. Raising those points to the corresponding power brings each to one.',
    ],
  },
  'euler-form': {
    goal: 'Use Euler’s formula to turn an angle into a complex multiplier, compose rotations and recover sine and cosine.',
    recall: [
      'What are the coordinates of a point one unit from the origin at angle π/2?',
      'The angle is one quarter-turn counterclockwise. The coordinates are (0, 1), corresponding to the complex number i.',
    ],
    concept: [
      'Why the complex exponential traces a circle',
      'The exponential series begins 1 + z + z²/2! + z³/3! and continues with increasing powers divided by factorials. Put z = iθ. The powers of i repeat 1, i, −1, −i. The even powers collect into the cosine series and the odd ones into i times the sine series.',
      'Euler’s formula therefore gives a number of magnitude one at argument θ. Multiplying a vector by this number adds θ to its argument while preserving its length. Conjugation reverses the sign of θ. Adding the two conjugate exponentials cancels the imaginary terms and leaves twice the cosine.',
    ],
    comparison: {
      caption: 'Special unit rotations',
      columns: ['Angle θ', 'cos θ + i sin θ', 'Action'],
      rows: [
        ['π/2', 'i', 'Quarter-turn left'],
        ['π', '−1', 'Reverse direction'],
        ['−π/2', '−i', 'Quarter-turn right'],
      ],
      observation:
        'Angles add under multiplication. Two quarter-turns in the same direction produce the half-turn, and opposite rotations cancel.',
    },
    example: {
      title: 'Undo a rotation using a conjugate',
      problem:
        'A point at 2 + i is rotated counterclockwise through π/3. Find the new rectangular coordinates and show how to return to the starting point.',
      steps: [
        [
          'Write the multiplier',
          'The angle has cosine one half and sine √3/2. Its complex exponential has unit magnitude.',
          tex`w=e^{i\pi/3}=\tfrac12+i\tfrac{\sqrt3}{2}`,
        ],
        [
          'Multiply the coordinates',
          'Expand the product. The real part contains the negative contribution from i². The two mixed terms add in the imaginary part.',
          tex`w(2+i)=1-\tfrac{\sqrt3}{2}+i(\sqrt3+\tfrac12)`,
        ],
        [
          'Reverse the angle',
          'The conjugate is the exponential at the negative angle. The product of the two multipliers has angle zero.',
          tex`e^{-i\pi/3}e^{i\pi/3}=1`,
        ],
      ],
      check:
        'The new coordinates are about (0.134, 2.232). Their squared length is five, matching the original point. Applying the negative rotation returns exactly 2 + i.',
    },
    exercises: [
      [
        'Combine two angles',
        'Find the real part of the product of exp(iπ/4) and exp(iπ/4).',
        'Add the arguments before evaluating cosine.',
        ['The product is exp(iπ/2), the unit number i.', 'Its real coordinate is zero.'],
        0,
      ],
      [
        'Repeat a rotation',
        'A signal starts at one and is multiplied by exp(iπ/3) four times. What is its real part?',
        'Four steps give the angle 4π/3.',
        [
          'The total rotation is 240°, in quadrant III with a 60° reference angle.',
          'The cosine is −1/2. The real part is −0.5.',
        ],
        -0.5,
      ],
      [
        'Recover sine',
        'Explain why subtracting exp(−iθ) from exp(iθ) gives a way to express sin θ.',
        'Expand both exponentials using Euler’s formula.',
        [
          'The cosine terms match, while the imaginary terms are i sin θ and −i sin θ. Their difference is 2i sin θ.',
          'Dividing by 2i gives sin θ = (exp(iθ) − exp(−iθ))/(2i).',
        ],
      ],
    ],
    connection: [
      'orthogonality',
      'Writing sines and cosines as pairs of complex exponentials makes it easier to compare the average overlap of oscillations over a full period.',
    ],
  },
  'roots-unity': {
    goal: 'Generate roots of unity, find how many distinct points a repeated rotation visits and use the geometric sum to explain cancellation.',
    recall: [
      'How many quarter-turns restore the starting direction? What is the total angle?',
      'Four quarter-turns make one full turn. The total angle is 2π radians, or 360°.',
    ],
    concept: [
      'Divide the full turn into equal parts',
      'An nth root of unity satisfies zⁿ = 1. Its magnitude must be one because its nth power has magnitude one. Multiplying its angle by n must give an integer number of full turns. The possible angles are therefore 2πk/n for k from zero to n − 1.',
      'Powers of the first nontrivial root visit all n points. For a step of k positions, the orbit closes after the first positive number m for which mk is a multiple of n. The number of distinct positions is n divided by the greatest common divisor of n and k.',
    ],
    comparison: {
      caption: 'Repeated steps around eight roots of unity',
      columns: ['Step size', 'First indices visited', 'Distinct positions'],
      rows: [
        ['1', '0, 1, 2, 3, …', '8'],
        ['2', '0, 2, 4, 6', '4'],
        ['4', '0, 4', '2'],
      ],
      observation:
        'The step size and the number of points share a factor in the last two rows. The orbit returns early and leaves some roots unvisited.',
    },
    example: {
      title: 'Find the six roots and add them',
      problem:
        'Find all sixth roots of unity. Pair opposite points to calculate their sum and check it with a geometric series.',
      steps: [
        [
          'List the angles',
          'Split a full turn into six equal pieces. The angles in degrees are zero, 60, 120, 180, 240 and 300.',
          tex`z_k=e^{ik\pi/3},\quad k=0,\ldots,5`,
        ],
        [
          'Pair opposite points',
          'Three steps add a half-turn, multiplying the original point by −1. Pair indices 0 and 3, 1 and 4, and 2 and 5.',
          tex`z_{k+3}=-z_k`,
        ],
        [
          'Use the common ratio',
          'Let w be the root at angle π/3. Since w⁶ = 1 and w differs from one, the geometric sum is zero.',
          tex`1+w+\cdots+w^5=\frac{1-w^6}{1-w}=0`,
        ],
      ],
      check:
        'The same cancellation holds for all nth roots when n exceeds one, even when n is odd and opposite pairs are unavailable. The geometric sum covers both cases.',
    },
    exercises: [
      [
        'Count an orbit',
        'On ten equally spaced roots, start at index zero and advance two positions each time. How many distinct points occur before returning?',
        'Write the indices and reduce each one modulo ten.',
        [
          'The successive positions are 0, 2, 4, 6 and 8. The next step lands at 10, which is index zero.',
          'There are five distinct positions. The count is also 10 divided by the common factor two.',
        ],
        5,
      ],
      [
        'Sum a rotation cycle',
        'Let w = exp(2πi/5). What is the real part of 1 + w + w² + w³ + w⁴?',
        'Use the finite geometric sum with w⁵ = 1.',
        [
          'The sum is (1 − w⁵)/(1 − w). The numerator is zero and the denominator is nonzero.',
          'The complete complex sum is zero, so the real part is zero too.',
        ],
        0,
      ],
      [
        'Check the number of solutions',
        'Someone lists angles 0°, 90°, 180°, 270° and 360° as five different fourth roots of unity. Explain the duplication.',
        'Compare the coordinates at the first and last angles.',
        [
          'Both 0° and 360° describe the number one. The list repeats its first point.',
          'The four distinct roots are 1, i, −1 and −i. Each has fourth power one.',
        ],
      ],
    ],
    connection: [
      'dft',
      'A discrete Fourier transform weights samples by powers of roots of unity. The cancellation of a full cycle is what separates distinct frequency bins.',
    ],
  },
  phasors: {
    goal: 'Combine two waves of the same frequency using their complex amplitudes and verify the resulting amplitude and phase at selected times.',
    recall: [
      'What are the real and imaginary coordinates of a unit vector at angle π?',
      'The cosine is −1 and the sine is zero. The point lies on the negative real axis and represents −1.',
    ],
    concept: [
      'Separate phase from motion',
      'For a cosine A cos(ωt + φ), the complex amplitude is P = A exp(iφ). Multiplying P by exp(iωt) rotates it with time. Taking the real part gives the observed signal. The magnitude of P sets the amplitude and its argument sets the phase at time zero.',
      'With the same angular frequency, two signals share the factor exp(iωt). Add their complex amplitudes before applying this rotation. In rectangular coordinates, the real parts add and the imaginary coefficients add. Convert the sum back to a magnitude and angle to obtain one equivalent cosine.',
    ],
    comparison: {
      caption: 'Add a second phasor of length two to the phasor 3',
      columns: ['Relative phase', 'Sum', 'Amplitude'],
      rows: [
        ['0', '3 + 2 = 5', '5'],
        ['π/2', '3 + 2i', '√13'],
        ['π', '3 − 2 = 1', '1'],
      ],
      observation:
        'The same individual amplitudes can reinforce or partially cancel. The angle between their vectors determines the length of the sum.',
    },
    example: {
      title: 'Combine two equal waves with a phase gap',
      problem:
        'Find a single cosine equivalent to 4 cos(ωt) + 4 cos(ωt + π/3). Use a positive amplitude and give the phase.',
      steps: [
        [
          'Draw the fixed vectors',
          'The first phasor is four on the real axis. The second has angle π/3, giving horizontal component two and vertical component 2√3.',
          tex`P=4+4e^{i\pi/3}=6+2\sqrt3\,i`,
        ],
        [
          'Find magnitude and phase',
          'The squared length is 36 + 12. The tangent of the phase is √3/3 and both coordinates are positive.',
          tex`|P|=4\sqrt3,\quad \phi=\tfrac\pi6`,
        ],
        [
          'Restore the motion',
          'Both vectors rotate together, so their sum rotates with exactly the same angular frequency.',
          tex`4\sqrt3\cos(\omega t+\pi/6)`,
        ],
      ],
      check:
        'At zero both expressions give six. At a quarter-period the first wave is zero and the second gives −2√3. The combined cosine also gives −2√3.',
    },
    exercises: [
      [
        'Combine opposite phases',
        'Two waves of equal frequency have phasors 7 and −3. Find the amplitude of the combined wave.',
        'Add the signed real coordinates before taking the magnitude.',
        [
          'The two phasors point in opposite directions. Their sum is 7 − 3 = 4.',
          'The magnitude is four, so the combined wave has amplitude four.',
        ],
        4,
      ],
      [
        'Find the amplitude',
        'Two equal-frequency phasors are 5 and −12i. What is the amplitude of their sum?',
        'The real and imaginary contributions are perpendicular.',
        [
          'Their sum is 5 − 12i, with squared magnitude 25 + 144 = 169.',
          'The combined amplitude is thirteen. The phase is in the fourth quadrant.',
        ],
        13,
      ],
      [
        'Check the frequency condition',
        'Why can cos(t) and cos(2t) generally not be replaced by adding two constant phasors and rotating the result at frequency one?',
        'Compare the relative angle at zero and at time π.',
        [
          'At zero both vectors point along the positive real axis. At time π the first points left and the second points right.',
          'Their relative angle changes with time. Factoring out exp(it) leaves 1 + exp(it), whose length varies. A single fixed phasor cannot represent that changing envelope.',
        ],
      ],
    ],
    connection: [
      'fourier-series',
      'A Fourier series uses separate coefficients for different frequencies. Phasors combine contributions at one frequency, while the series keeps distinct frequencies separate.',
    ],
  },
} satisfies ChapterText
