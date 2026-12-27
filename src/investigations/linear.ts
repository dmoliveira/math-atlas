import type { Investigation } from './model.ts'

export default {
  introduction:
    'A camera sends (x, y) to (2x + y, x + 2y). Use images of a calibration grid to measure the distortion, then recover a landmark seen at (7, 8). Finally, test what happens if the camera records the same coordinate twice.',
  stages: {
    vectors: {
      idea: 'The image of the origin is still the origin. A unit step to the right becomes (2, 1), and a unit step upwards becomes (1, 2). A displacement joins two positions. Find it by subtracting the start from the finish, coordinate by coordinate.',
      decision: [
        'The camera sees the first grid marker at (2, 1) and the landmark at (7, 8). Which vector runs from the marker to the landmark?',
        [
          '(5, 7)',
          'Subtract the marker coordinates from the landmark coordinates. Adding this vector to the marker recovers the landmark.',
        ],
        [
          '(−5, −7)',
          'This runs from the landmark back to the marker. The length is unchanged by reversal.',
        ],
        [
          '(9, 9)',
          'Adding the positions gives a new point. It does not describe the displacement between them.',
        ],
      ],
      task: [
        'Measure the image displacement',
        'How far apart are the image positions (2, 1) and (7, 8) in coordinate units?',
        'Take the Euclidean length of their displacement vector.',
        [
          'The horizontal and vertical differences are five and seven. They are the legs of a right triangle.',
          'The distance is √(5² + 7²) = √74 ≈ 8.602 units.',
          'A path following the coordinate axes would take twelve units. The straight segment is shorter and still longer than either leg.',
        ],
        Math.sqrt(74),
      ],
    },
    'dot-product': {
      idea: 'The original grid axes meet at a right angle. Their images u = (2, 1) and v = (1, 2) have dot product four. To read an angle from a dot product, divide by both lengths. This removes any effect of scaling the arrows without changing their directions.',
      decision: [
        'Which calculation gives the cosine of the angle between the two image axes?',
        [
          '(u · v)/(|u||v|)',
          'The dot product is the product of the two lengths and the cosine of the angle. Divide by the length product.',
        ],
        ['u · v', 'The raw dot product is four. A cosine must lie between −1 and 1.'],
        [
          '(u · v)/|u|',
          'This gives the signed length of the projection of v onto the direction of u. One more division is needed for the cosine.',
        ],
      ],
      task: [
        'Measure the skew',
        'Find the angle in degrees between u = (2, 1) and v = (1, 2). Use the angle between zero and 180°.',
        'Both vectors have length √5. Find the cosine first and use inverse cosine in degrees.',
        [
          'The dot product is 2 × 1 + 1 × 2 = 4. The product of the lengths is √5 × √5 = 5.',
          'The angle is arccos(4/5) ≈ 36.870°. This is acute, consistent with a positive dot product.',
          'The image of an originally square grid now has a sharp corner. The adjacent angle is about 143.130°.',
        ],
        (Math.acos(4 / 5) * 180) / Math.PI,
      ],
    },
    'matrix-products': {
      idea: 'Let A be the camera matrix with rows (2, 1) and (1, 2). A second operation compresses the horizontal scale by half, using a matrix D with diagonal entries 1/2 and 1. Matrix multiplication records the order of these operations. Scaling the input first changes which original components reach the camera.',
      decision: [
        'For a column vector p, which expression means apply the camera first and halve the image’s horizontal coordinate afterwards?',
        [
          'D(Ap)',
          'The camera acts on the original vector. D then scales only the first coordinate of the result.',
        ],
        [
          'A(Dp)',
          'This halves the original horizontal coordinate. The camera mixes that coordinate into both image coordinates.',
        ],
        [
          '(D + A)p',
          'Adding matrices adds two outputs of the same input. The compression must act on the output of the camera.',
        ],
      ],
      task: [
        'Compare the two orders',
        'Start with p = (2, 3). Find the vertical coordinate of D(Ap) minus the vertical coordinate of A(Dp).',
        'Write down both intermediate points. D halves only the horizontal coordinate.',
        [
          'The camera gives Ap = (7, 8). Halving its first coordinate gives (3.5, 8).',
          'The other order begins with Dp = (1, 3), which the camera maps to (5, 7).',
          'The vertical difference is 8 − 7 = 1. The two orders are distinguishable even in the coordinate left unchanged by D.',
        ],
        1,
      ],
    },
    determinants: {
      idea: 'The signed area of the cell spanned by u and v is u₁v₂ − u₂v₁. This is the determinant of the matrix whose columns are the two arrows. A positive result preserves their order around the origin. The absolute value gives the area multiplier even if an operation reverses the order.',
      decision: [
        'What happens to the signed area if the camera swaps its two output coordinates?',
        [
          'It reverses sign and keeps its magnitude',
          'Swapping the rows reverses the two terms in the determinant. The new cell is a reflection of the old one.',
        ],
        [
          'It stays positive because the lengths are unchanged',
          'Lengths alone do not record orientation. Swapping coordinates reflects the cell across the diagonal.',
        ],
        [
          'It becomes zero because the coordinates are swapped',
          'Swapping is reversible. A collapse would lose a direction and make the two image axes dependent.',
        ],
      ],
      task: [
        'Calibrate the area scale',
        'The camera maps the unit cell to a parallelogram with edges (2, 1) and (1, 2). An image region covers 27 square units. What area did it cover before distortion?',
        'Find the image of one unit of area, then divide the observed area by that factor.',
        [
          'The determinant is 2 × 2 − 1 × 1 = 3. Every original square unit becomes three image square units.',
          'The original area is 27/3 = 9 square units.',
          'The two image edges have length √5. Their parallelogram has area 5 sin(36.870°) ≈ 3, consistent with the determinant.',
        ],
        9,
      ],
    },
    elimination: {
      idea: 'To recover a point from (7, 8), solve 2x + y = 7 and x + 2y = 8 together. Eliminating y leaves an equation in x alone. Once you solve it, return to either original equation for y. A unique solution is possible because the two rows carry independent information.',
      decision: [
        'Which operation eliminates y without discarding the landmark’s coordinates?',
        [
          'Double the first equation and subtract the second',
          'The y terms become 2y − 2y. The resulting equation is 3x = 14 − 8.',
        ],
        [
          'Subtract the second equation from the first',
          'This produces x − y = −1. It is useful but still contains both unknowns.',
        ],
        ['Double both equations and add them', 'Adding produces 6x + 6y = 30. Both variables remain.'],
      ],
      task: [
        'Locate the original point',
        'The image coordinates are (7, 8). Find the original horizontal coordinate x for 2x + y = 7 and x + 2y = 8.',
        'The doubled first equation has right side fourteen. Subtract the entire second equation.',
        [
          'Subtracting gives 3x = 6, so x = 2.',
          'The first equation now gives y = 7 − 4 = 3. The original point is (2, 3).',
          'The second coordinate is 2 + 2 × 3 = 8. Applying the camera to the recovered point reproduces both readings.',
        ],
        2,
      ],
    },
    eigenvectors: {
      idea: 'The diagonal directions (1, 1) and (1, −1) stay on their own lines. The camera multiplies the first direction by three and leaves the second unchanged. Undoing the camera therefore divides the first component by three while preserving the second. These two directions also form a basis.',
      decision: [
        'Which decomposition of the image vector (7, 8) uses the two diagonal directions correctly?',
        ['7.5(1, 1) − 0.5(1, −1)', 'Adding the components gives (7.5 − 0.5, 7.5 + 0.5) = (7, 8).'],
        [
          '7(1, 1) + 8(1, −1)',
          'The coordinates seven and eight refer to the horizontal and vertical basis. In this basis they would give (15, −1).',
        ],
        [
          '7.5(1, 1) + 0.5(1, −1)',
          'This gives (8, 7). The sign on the second direction determines which coordinate is larger.',
        ],
      ],
      task: [
        'Reverse a diagonal stretch',
        'The image is 7.5(1, 1) − 0.5(1, −1). The camera stretches these directions by factors three and one. What was the coefficient of (1, 1) before distortion?',
        'Divide the observed coefficient by the stretch factor for its direction.',
        [
          'The first coefficient was 7.5/3 = 2.5. The second was −0.5 because its factor is one.',
          'The original point is 2.5(1, 1) − 0.5(1, −1) = (2, 3).',
          'This matches elimination. Directions that are unchanged by a map can simplify both applying the map and undoing it.',
        ],
        2.5,
      ],
    },
  },
  conclusion: [
    'Recover a point from a damaged camera',
    'Both output channels now record 2x + y. The camera reports (7, 7). Can you recover a unique point? Describe all possibilities. A second sensor gives x − y = −1. Show whether this extra measurement resolves the ambiguity.',
    'The repeated readings give only one independent equation. Use the second sensor as a new row of the system.',
    [
      'The two camera rows are identical. Their determinant is zero. All points (x, 7 − 2x) give the same readings, including (2, 3) and (3, 1).',
      'The extra sensor gives y = x + 1. Substitution in 2x + y = 7 yields 3x + 1 = 7, so x = 2 and y = 3.',
      'The rows (2, 1) and (1, −1) have determinant −3. The new information fixes a unique point and reverses orientation in the new pair of coordinates.',
    ],
  ],
} satisfies Investigation
