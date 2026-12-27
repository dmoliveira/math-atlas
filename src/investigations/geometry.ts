import type { Investigation } from './model.ts'

export default {
  introduction:
    'A surveyor sights the top of a tower from 30 m away on level ground. The instrument sits 1.5 m above the ground and points up at 35°. Build a scale drawing, compare it with a trigonometric estimate and decide how precise the final height can be.',
  stages: {
    angles: {
      idea: 'Draw a horizontal line through the instrument. The line of sight, this horizontal and the tower form a right triangle. A scale drawing keeps the angles fixed. The triangle measures the rise above the instrument, so the last step adds the height of the instrument itself.',
      decision: [
        'A drawing has a 10 cm base. Which lengths should be paired to find the drawing scale?',
        [
          '10 cm on paper and 30 m on the ground',
          'Both are horizontal legs that meet the same two angles. Each centimetre stands for three metres.',
        ],
        [
          '10 cm on paper and 1.5 m above ground',
          'The 1.5 m is the height below the triangle. It is not a corresponding side.',
        ],
        [
          '10 cm on paper and the sloping sight line',
          'The drawing’s base corresponds to a horizontal distance. The sloping side has a different length.',
        ],
      ],
      task: [
        'Read a scale drawing',
        'On the drawing the horizontal leg is 10 cm and the vertical leg is 7 cm. The actual horizontal leg is 30 m. Find the tower height in metres with the instrument at 1.5 m.',
        'First find the metres per centimetre, then scale the vertical leg.',
        [
          'The scale is 30 ÷ 10 = 3 metres for each centimetre. The rise above the instrument is 7 × 3 = 21 m.',
          'Add the 1.5 m instrument height. The tower is about 22.5 m tall by this method.',
          'A drawing error of just 1 mm in the vertical leg changes the height by 0.3 m. The calculation inherits the precision of the drawing.',
        ],
        22.5,
      ],
    },
    measurement: {
      idea: 'The surveyor shades the right triangle on the drawing. Lengths scale by the same factor in both directions. The area scales by its square because the horizontal and vertical dimensions both contribute. Use a square centimetre on paper as the unit to see how much land or sky it represents in this vertical plane.',
      decision: [
        'If 1 cm on the drawing represents 3 m in the cross section, what does a square of side 1 cm represent?',
        ['9 m²', 'The matching square has sides of 3 m and area 3 × 3 = 9 m².'],
        [
          '3 m²',
          'This uses the length factor only once. Scaling both dimensions multiplies the area by nine.',
        ],
        [
          '6 m²',
          'Adding the two side lengths produces six metres. Area requires multiplying perpendicular lengths.',
        ],
      ],
      task: [
        'Scale the shaded region',
        'A right triangle on the drawing has legs of 10 cm and 7 cm. Each centimetre represents 3 m. Find the corresponding area in square metres.',
        'Find the triangular area on paper and multiply by nine.',
        [
          'The paper triangle occupies half of a 10 cm by 7 cm rectangle, or 35 cm².',
          'The matching area is 35 × 9 = 315 m².',
          'Scaling the lengths first gives legs of 30 m and 21 m. Half of 30 × 21 is again 315 m².',
        ],
        315,
      ],
    },
    distance: {
      idea: 'A range finder reports distance along the sloping sight line. That measurement includes both the horizontal run and the vertical rise. The measured angle and the two legs give independent ways to check it. A triangle with legs of 30 m and 21 m must have a diagonal between 30 m and 51 m.',
      decision: [
        'Which pair of lengths should you use to predict the sloping distance from the instrument to the top?',
        [
          '30 m and 21 m',
          'The legs run from instrument level to the tower and from that level up to the top. They meet at a right angle.',
        ],
        [
          '30 m and 22.5 m',
          'The full tower height includes 1.5 m below the instrument. That extra segment is outside the sight triangle.',
        ],
        [
          '21 m and 1.5 m',
          'These two segments lie along the same vertical line. They cannot serve as perpendicular legs.',
        ],
      ],
      task: [
        'Check the range finder',
        'Use the scale drawing’s rise of 21 m and the 30 m horizontal distance. Estimate the sloping distance in metres.',
        'Square both legs, add the results and take the positive square root.',
        [
          'The square of the diagonal is 30² + 21² = 900 + 441 = 1,341 m².',
          'The diagonal is √1,341 ≈ 36.620 m. It is longer than either leg as expected.',
          'A range reading of 36.6 m agrees with this estimate to a tenth of a metre. The drawing itself has limited precision.',
        ],
        Math.hypot(30, 21),
      ],
    },
    radians: {
      idea: 'The instrument rotates from horizontal to the sight line. An encoder can measure the length traced by a point on a wheel of known radius. The ratio of this length to the radius is the angle in radians. To convert a reading in degrees, use the fact that a half-turn is π radians.',
      decision: [
        'Which angle belongs in the arc-length rule s = rθ for a turn through 35°?',
        ['35π/180', 'The turn is 35/180 of a half-turn. Multiply that fraction by π radians.'],
        [
          '35',
          'Thirty-five radians is more than five complete turns. The actual turn is less than a quarter-turn.',
        ],
        [
          '35π/360',
          'A full turn contains 360 degrees and 2π radians. This conversion uses only half of the required angle.',
        ],
      ],
      task: [
        'Calibrate the wheel',
        'A point on the encoder wheel is 18 cm from its centre. How many centimetres of arc does it trace in a turn through 35°?',
        'Multiply the radius by the angle in radians. Keep π until the last step.',
        [
          'The angle is 35π/180 = 7π/36 radians.',
          'The arc length is 18 × 7π/36 = 7π/2 cm, about 10.996 cm.',
          'A full turn would trace 36π cm. Taking 35/360 of that circumference gives the same arc.',
        ],
        (7 * Math.PI) / 2,
      ],
    },
    trigonometry: {
      idea: 'Use the angle reading directly to avoid estimating the rise from a drawing. The rise is opposite the measured angle. The horizontal leg lies next to it. In every right triangle with that angle, the ratio of rise to run is the same. This is why tangent transfers from the small drawing to the actual tower.',
      decision: [
        'Which expression gives the rise above the instrument when the horizontal distance is 30 m?',
        [
          '30 tan(35°)',
          'The tangent equals the rise divided by the horizontal run. Multiply by 30 to recover the rise.',
        ],
        [
          '30 sin(35°)',
          'Sine compares the rise with the hypotenuse. The given 30 m is the horizontal leg.',
        ],
        ['30 ÷ tan(35°)', 'Dividing by tangent would recover the horizontal leg if 30 m were the rise.'],
      ],
      task: [
        'Test an angle change',
        'At the same 30 m distance and instrument height of 1.5 m, the reading changes from 35° to 36°. How much does the height estimate increase in metres?',
        'Subtract the two estimates before rounding. The instrument height cancels.',
        [
          'At 35° the tower height is 1.5 + 30 tan(35°) ≈ 22.506 m.',
          'At 36° the height is 1.5 + 30 tan(36°) ≈ 23.296 m. The difference is about 0.790 m.',
          'The angle changes by only one degree, yet the height changes by almost eight tenths of a metre. A fine angle scale matters here.',
        ],
        30 * (Math.tan(Math.PI / 5) - Math.tan((35 * Math.PI) / 180)),
      ],
    },
    'unit-circle': {
      idea: 'Take the positive horizontal axis to point from the instrument towards the tower. The outward sight line has heading 35°. Looking back from the top reverses both the horizontal and vertical components. On a circle this is a rotation by half a turn.',
      decision: [
        'Which pair gives the signs of cosine and sine for the reverse sight line?',
        [
          'Both negative',
          'The reverse direction goes left and down. It lies in the third quadrant, where both coordinates are negative.',
        ],
        [
          'Cosine positive, sine negative',
          'This direction goes right and down. It reflects the original line across the horizontal axis.',
        ],
        [
          'Cosine negative, sine positive',
          'This direction goes left and up. It reflects the original line across the vertical axis.',
        ],
      ],
      task: [
        'Reverse the sight line',
        'Measure headings counterclockwise from the positive horizontal axis. The forward heading is 35°. Give the reverse heading in degrees between 0° and 360°.',
        'A reversal adds 180° to a heading. Remove a full turn if necessary.',
        [
          'The reverse heading is 35° + 180° = 215°.',
          'A unit vector in this direction is (−cos 35°, −sin 35°). It points towards the instrument.',
          'Adding another half-turn gives 395°. Removing 360° restores 35°, so the two reversals cancel.',
        ],
        215,
      ],
    },
  },
  conclusion: [
    'Report an interval for the height',
    'The horizontal distance may be anywhere from 29.5 m to 30.5 m. The angle may lie between 34° and 36°. The instrument height is known exactly. Bound the tower height and decide whether the measurements prove that the tower is taller than 22 m.',
    'For these acute angles, both the run and the tangent increase the estimated rise. Use the smallest and largest pairs together.',
    [
      'The smallest possible height is 1.5 + 29.5 tan(34°) ≈ 21.398 m. The largest is 1.5 + 30.5 tan(36°) ≈ 23.660 m.',
      'Round the endpoints outwards to obtain a safe interval from 21.39 m to 23.66 m. The central estimate of 22.51 m lies inside it.',
      'The interval includes values at or below 22 m as well as values above it. The measurements cannot settle the claim. Reducing the angle uncertainty would narrow the interval.',
    ],
  ],
} satisfies Investigation
