import type { Investigation } from './model.ts'

export default {
  introduction:
    'A signal starts at 2 + i. The first stage multiplies it by i and the second by 1 − i. Work out the result in two coordinate systems, undo the transformation and test what repeated passes would do to the signal.',
  stages: {
    'imaginary-unit': {
      idea: 'Represent a complex value a + bi as the point (a, b). Multiplying by i gives ai + bi² = −b + ai. In the plane this is a quarter-turn anticlockwise. Tracking the two coordinates separately helps catch a sign error when multiplying the next pair of factors.',
      decision: [
        'Which point represents the signal after the first stage multiplies 2 + i by i?',
        [
          '(−1, 2)',
          'The real part becomes −1 from i². The original real part becomes the imaginary coefficient.',
        ],
        [
          '(1, 2)',
          'The term i² has value −1. Treating it as positive would reverse the horizontal sign.',
        ],
        [
          '(2, −1)',
          'This changes the sign of the imaginary part only. That is a reflection across the real axis.',
        ],
      ],
      task: [
        'Expand the second stage',
        'The input to the second stage is −1 + 2i. It is multiplied by 1 − i. What is the imaginary coefficient of the result?',
        'Expand all four products and replace i² by −1.',
        [
          'The product is −1 + i + 2i − 2i². The last term contributes +2 to the real part.',
          'Combining terms gives 1 + 3i. The imaginary coefficient is three.',
          'The combined multiplier is i(1 − i) = 1 + i. Multiplying 2 + i by that single factor also gives 1 + 3i.',
        ],
        3,
      ],
    },
    conjugates: {
      idea: 'To undo multiplication by 1 + i, find a factor whose product with it is one. The conjugate 1 − i cancels the rotation, but the two magnitude factors multiply to two. Dividing the conjugate by the squared magnitude corrects the scale as well.',
      decision: [
        'Which factor exactly reverses the two stages?',
        [
          '(1 − i)/2',
          'The product (1 + i)(1 − i) is two. Division by two gives the identity multiplier.',
        ],
        [
          '1 − i',
          'This removes the rotation but doubles the starting signal. Its product with 1 + i is two.',
        ],
        ['(1 + i)/2', 'This continues the original rotation. The combined factor would be i.'],
      ],
      task: [
        'Restore the horizontal coordinate',
        'Multiply the measured output 1 + 3i by the inverse factor (1 − i)/2. Find the real part of the recovered input.',
        'Expand the numerator before dividing both coordinates by two.',
        [
          'The numerator is 1 − i + 3i − 3i² = 4 + 2i.',
          'Dividing by two gives 2 + i. Its real part is two.',
          'Reapplying 1 + i gives 1 + 3i, confirming that both recovered coordinates are consistent with the observation.',
        ],
        2,
      ],
    },
    polar: {
      idea: 'The original signal has length √5 and the final signal has length √10. To express the output in polar form, identify its quadrant before using inverse tangent. For a nonzero value in the first quadrant, the argument is the angle whose tangent is imaginary part divided by real part.',
      decision: [
        'Which angle describes 1 + 3i in the first quadrant?',
        [
          'arctan(3/1)',
          'The imaginary part gives the vertical leg and the real part gives the horizontal leg.',
        ],
        [
          'arctan(1/3)',
          'This measures the complementary angle from the vertical. The output lies closer to the vertical than the horizontal.',
        ],
        [
          'arctan(3/1) + 180°',
          'A half-turn sends the point into the third quadrant, reversing both signs.',
        ],
      ],
      task: [
        'Measure the output direction',
        'Find the argument of 1 + 3i in degrees between zero and 360°.',
        'Use degree mode. Compare with a 45° direction, where both coordinates would be equal.',
        [
          'Both coordinates are positive, so the angle is between zero and 90°. Its tangent is three.',
          'The argument is arctan(3) ≈ 71.565°. The length is √(1² + 3²) = √10.',
          'The starting argument arctan(1/2) is about 26.565°. Adding the 45° rotation of 1 + i gives the same direction.',
        ],
        (Math.atan(3) * 180) / Math.PI,
      ],
    },
    'euler-form': {
      idea: 'Euler’s formula writes a unit rotation as exp(iθ). Angles add when multiplying these factors. The first stage contributes π/2 and the second contributes −π/4. The second stage also multiplies the length by √2, so the total gain is √2 exp(iπ/4).',
      decision: [
        'Which exponential expression reverses the combined gain and rotation?',
        [
          '(1/√2) exp(−iπ/4)',
          'The magnitudes multiply to one and the angles sum to zero. Both corrections are needed.',
        ],
        ['√2 exp(−iπ/4)', 'The angle cancels, but the two length factors multiply to two.'],
        ['(1/√2) exp(iπ/4)', 'The lengths cancel but the two rotations add to a quarter-turn.'],
      ],
      task: [
        'Read the gain after two passes',
        'Apply the combined multiplier √2 exp(iπ/4) twice to a unit signal. Find the imaginary coefficient of the result.',
        'Square the magnitude and double the angle.',
        [
          'Two passes multiply the magnitude by two and give a total angle of π/2.',
          'The resulting value is 2 exp(iπ/2) = 2i. The imaginary coefficient is two.',
          'The rectangular calculation (1 + i)² = 1 + 2i + i² also gives 2i.',
        ],
        2,
      ],
    },
    'roots-unity': {
      idea: 'Ignore the length change for a moment. Each pass rotates through one eighth of a full turn. The unit factor w = exp(iπ/4) satisfies w⁸ = 1. With the real gain included, the signal returns to its original direction after eight passes but its magnitude has changed.',
      decision: [
        'What is the result of eight passes with the full multiplier 1 + i applied to a nonzero signal z?',
        ['16z', 'The rotation makes a complete turn and the length factor becomes (√2)⁸ = 16.'],
        [
          'z',
          'This would be correct for eight passes with the unit rotation alone. The original multiplier also changes length.',
        ],
        [
          '256z',
          'Two is the factor for the squared magnitude. Applying it eight times gives the change in squared magnitude, not in length.',
        ],
      ],
      task: [
        'Distinguish direction from magnitude',
        'A unit signal begins at one and passes through the combined multiplier 1 + i eight times. Find its final magnitude.',
        'Group the factors into pairs using (1 + i)² = 2i.',
        [
          'The multiplier after eight passes is (2i)⁴ = 16i⁴. Since i⁴ = 1, this equals 16.',
          'The final magnitude is sixteen. The argument has advanced by 2π, which represents the starting direction.',
          'With the normalised multiplier (1 + i)/√2, the same number of passes would return exactly to one.',
        ],
        16,
      ],
    },
    phasors: {
      idea: 'Interpret 1 + 3i as the complex amplitude of a cosine at angular frequency ω. A second phasor at the same frequency can cancel the imaginary component. Add coordinates first, then take the magnitude of the sum. Adding the two magnitudes would assume the waves point in the same direction.',
      decision: [
        'Which reference phasor cancels only the imaginary component of 1 + 3i?',
        [
          '−3i',
          'Adding this leaves the real value one. Both the original and reference rotate at the same frequency.',
        ],
        ['1 − 3i', 'The imaginary components cancel, but the real components add to two.'],
        ['−1 − 3i', 'This cancels both components, leaving zero amplitude.'],
      ],
      task: [
        'Combine two signals',
        'Two equal-frequency phasors are 1 + 3i and 2 − 3i. What is the amplitude of their sum?',
        'Add the real parts and the imaginary coefficients before measuring the length.',
        [
          'The real parts add to three and the imaginary parts cancel. The sum is 3 + 0i.',
          'Its magnitude is three. With the cosine convention the combined signal is 3 cos(ωt).',
          'At a quarter-period the first signal is −3 and the second is +3. Their sum is zero, exactly as the combined cosine predicts.',
        ],
        3,
      ],
    },
  },
  conclusion: [
    'Diagnose an incorrect inverse',
    'A new test signal is 3 − i. The instrument applies both original stages and then a technician’s proposed correction 1 − i. Find the recorded output. Explain which part of the calibration succeeded, and give a corrected multiplier that works on every input.',
    'Multiply the two stages first. Compare the technician’s factor with the inverse of 1 + i.',
    [
      'The stages give (3 − i)(1 + i) = 4 + 2i. Multiplying this by 1 − i gives 6 − 2i.',
      'The result is twice the input. The direction has been restored, but the amplitude is too large by a factor of two.',
      'Use (1 − i)/2. For any input z the product z(1 + i)(1 − i)/2 equals z. This identity proves the calibration for all inputs.',
    ],
  ],
} satisfies Investigation
