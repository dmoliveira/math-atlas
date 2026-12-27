import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  angles: {
    goal: 'Recognise similar triangles, match the right sides and use a scale factor to find a length you cannot measure directly.',
    recall: [
      'A line turns through a right angle and then through another 35° in the same direction. How much of a half-turn remains?',
      'A right angle is 90°, so the turns total 125°. A half-turn is 180°. The remaining turn is 55°.',
    ],
    concept: [
      'Match corners before comparing sides',
      'Mark equal angles with matching arcs. If two angles in one triangle match two in another, both remaining angles equal 180° minus that same pair. The triangles are similar. A single scale factor sends each length in the first triangle to the corresponding length in the second.',
      'A side faces the corner that it does not touch. Find that corner, then find the matching corner in the other triangle. This procedure still works if a drawing is turned upside down. Use one matched pair to get a scale factor and a different pair to find the unknown.',
    ],
    comparison: {
      caption: 'Enlarge a triangle with sides 3, 4 and 5 cm',
      columns: ['Scale factor', 'Side lengths in cm', 'Short side ÷ long side'],
      rows: [
        ['1/2', '1.5, 2, 2.5', '1.5/2.5 = 0.6'],
        ['1', '3, 4, 5', '3/5 = 0.6'],
        ['3', '9, 12, 15', '9/15 = 0.6'],
      ],
      observation:
        'The ratio stays fixed because the same factor multiplies both lengths. A diagram that triples just one side would change the shape.',
    },
    example: {
      title: 'Measure the width of a stream',
      problem:
        'On one bank, mark A directly opposite a tree T. Walk 12 m along the bank to B, then 6 m farther to C. Walk inland at right angles to the bank until you reach D, where D, B and T are in a straight line. You walked 4 m inland. Find AT.',
      steps: [
        [
          'Identify the two triangles',
          'Triangles ABT and CBD both have a right angle. Their angles at B are equal because opposite angles formed by two crossing lines are equal.',
        ],
        [
          'Match the legs',
          'The lengths along the bank are AB and CB. The cross-bank legs are AT and CD. The first triangle has twice the bank length of the second.',
          tex`\frac{AB}{CB}=\frac{12}{6}=2`,
        ],
        [
          'Scale the inland measurement',
          'The inland distance CD is 4 m. Applying the same factor to that leg gives the width.',
          tex`AT=2\cdot 4=8\ \mathrm{m}`,
        ],
      ],
      check:
        'Both sight lines have the same rise per metre along the bank. The ratios 8/12 and 4/6 both reduce to 2/3. This calculation assumes the bank segment is straight.',
    },
    exercises: [
      [
        'Complete the angles',
        'A triangle has angles of 47° and 68°. What is the third angle in degrees?',
        'The three angles form a half-turn.',
        [
          'The two known angles total 115°.',
          'Subtract 115° from 180° to get 65°. The three angles add to 180°.',
        ],
        65,
      ],
      [
        'Find a corresponding side',
        'Two similar triangles have matching sides of 8 cm and 14 cm. A second side in the smaller triangle is 12 cm. Find the matching length in the larger one in centimetres.',
        'Write the scale from the smaller drawing to the larger as 14/8.',
        [
          'The scale factor is 14/8 = 7/4.',
          'Apply it to 12 cm. Each four centimetres becomes seven, so three groups become 21 cm.',
        ],
        21,
      ],
      [
        'Test a scale drawing',
        'A triangle has sides 3, 4, 5. Another has sides 6, 8, 11. A student says they are similar because two sides doubled. Is that enough?',
        'Compare all three length ratios, pairing shortest with shortest.',
        [
          'The two short sides have doubled. A similar triangle at scale two would have third side 10.',
          'The last ratio is 11/5, different from two. The triangles are valid triangles, but their shapes differ.',
        ],
      ],
    ],
    connection: [
      'trigonometry',
      'For a fixed acute angle, all right triangles are similar. The ratio of two corresponding legs then depends on the angle alone. That is the tangent ratio.',
    ],
  },
  measurement: {
    goal: 'Choose a length, area or volume calculation, count shared boundaries correctly and check the resulting units.',
    recall: [
      'How many centimetres fit in a metre? How many square centimetres fit in a square metre?',
      'One metre is 100 cm. A square metre has 100 rows with 100 square centimetres in each row, giving 10,000 square centimetres.',
    ],
    concept: [
      'Follow the boundary or fill the interior',
      'To edge a path with timber, follow its exposed boundary once. To cover it with tiles, count how many unit squares fit inside. Two rectangular sheets joined edge to edge have the sum of their areas. Their shared edge lies inside the joint and contributes nothing to the new perimeter.',
      'For a solid with a constant cross-section, imagine slicing it into thin layers of equal thickness. Each layer contributes its cross-sectional area times its thickness. Adding all thicknesses gives the length. A hollow prism has a smaller cross-section because you subtract the area of the opening first.',
    ],
    comparison: {
      caption: 'Compare rectangles with area 24 square metres',
      columns: ['Length × width', 'Area', 'Perimeter'],
      rows: [
        ['24 m × 1 m', '24 m²', '50 m'],
        ['8 m × 3 m', '24 m²', '22 m'],
        ['6 m × 4 m', '24 m²', '20 m'],
      ],
      observation:
        'Equal area can require very different amounts of edging. The closer the two dimensions are for these rectangles, the shorter the boundary becomes.',
    },
    example: {
      title: 'How much material is in a square tube?',
      problem:
        'A hollow beam is 80 cm long. Its outer cross-section is a square with side 6 cm. The wall is 1 cm thick on all four sides. Find the volume of material in the beam.',
      steps: [
        [
          'Measure the opening',
          'The wall takes one centimetre from each end of a side. The inside square therefore has side four centimetres.',
          tex`6-2(1)=4\ \mathrm{cm}`,
        ],
        [
          'Find the material in a slice',
          'Remove the inner square from the outer one. Both areas are measured in square centimetres.',
          tex`A=6^2-4^2=20\ \mathrm{cm}^2`,
        ],
        [
          'Extend the slice',
          'The cross-section stays constant along the beam. Multiply its area by the length to get cubic centimetres.',
          tex`V=20\cdot80=1600\ \mathrm{cm}^3`,
        ],
      ],
      check:
        'The two full-width walls each cover 6 cm². The two remaining strips each cover 4 cm². Together they give 20 cm². Since 1,000 cm³ is a litre, the material occupies 1.6 litres.',
    },
    exercises: [
      [
        'Trace a boundary',
        'Two 5 cm by 3 cm rectangles are joined along a 3 cm edge. What is the new perimeter in centimetres?',
        'Draw the resulting rectangle, or remove both copies of the shared edge.',
        [
          'Two original perimeters total 2 × 16 = 32 cm. Both copies of the 3 cm edge disappear from the outside.',
          'The new perimeter is 32 − 6 = 26 cm. A rectangle 10 cm by 3 cm gives the same answer.',
        ],
        26,
      ],
      [
        'Count layers',
        'A tank has a rectangular base 1.2 m by 0.5 m. The water is 0.3 m deep. How many litres of water does it hold? Use 1,000 litres per cubic metre.',
        'Compute base area first and then multiply by depth.',
        [
          'The base covers 1.2 × 0.5 = 0.6 m². The volume is 0.6 × 0.3 = 0.18 m³.',
          'Multiplying by 1,000 litres per cubic metre gives 180 litres.',
        ],
        180,
      ],
      [
        'Explain a unit conversion',
        'A room covers 12 m². Someone writes 1,200 cm² because there are 100 centimetres in one metre. Draw a rectangle to diagnose the error.',
        'Use a 3 m by 4 m room and convert both dimensions.',
        [
          'The sides become 300 cm and 400 cm. Their product is 120,000 cm².',
          'The conversion factor appears twice, once for each length. Multiplying 12 by 100² gives the same area.',
        ],
      ],
    ],
    connection: [
      'double-integrals',
      'When the depth of a tank varies from point to point, divide the base into small patches. Each patch contributes its area times a local depth. A double integral adds those contributions.',
    ],
  },
  distance: {
    goal: 'Find a straight-line separation from coordinates and use the side lengths to test whether a corner is square.',
    recall: [
      'A point moves from −5 to 7 on a number line. What distance does it cover on a direct trip?',
      'The change is 7 − (−5) = 12. It takes five units to reach zero and another seven to reach the destination.',
    ],
    concept: [
      'Build the right triangle yourself',
      'Draw a horizontal segment from the first point until it lines up vertically with the second. Complete the trip with a vertical segment. These legs meet at a right angle. The straight segment between the two points is the hypotenuse, so its square is the sum of the squared coordinate changes.',
      'The signs of the changes record direction. Squaring removes those signs, which is why swapping the two points preserves distance. You can use the theorem in reverse. In a triangle with longest side c, equality between c² and the sum of the other two squares guarantees a right angle opposite c.',
    ],
    comparison: {
      caption: 'Three trips with the same horizontal change',
      columns: ['Change (x, y)', 'Length squared', 'Straight distance'],
      rows: [
        ['(3, 0)', '9 + 0', '3'],
        ['(3, 4)', '9 + 16', '5'],
        ['(3, −4)', '9 + 16', '5'],
      ],
      observation:
        'The last two trips are mirror images. Their lengths agree. The route along the two legs has length seven, so the direct path saves two units.',
    },
    example: {
      title: 'Check a corner with a tape measure',
      problem:
        'Two marks lie 1.5 m and 2 m from the corner of a frame, one on each edge. Their separation is 2.6 m. Should the carpenter adjust the angle? Assume exact measurements.',
      steps: [
        [
          'Find the expected diagonal',
          'With a right angle, the two lengths from the corner would be perpendicular legs. Square them and add.',
          tex`1.5^2+2^2=2.25+4=6.25`,
        ],
        [
          'Compare distances',
          'The expected diagonal is the positive square root of 6.25, or 2.5 m. The actual separation is larger by 0.1 m.',
          tex`2.6^2=6.76>6.25`,
        ],
        [
          'Decide how to move',
          'Keeping each mark at its fixed distance from the corner, opening the angle increases their separation. Close the angle until the tape reads 2.5 m.',
        ],
      ],
      check:
        'The target triangle is a scaled copy of the 3, 4, 5 triangle. Halving all three sides gives 1.5, 2 and 2.5. This checks the expected diagonal independently.',
    },
    exercises: [
      [
        'Measure a diagonal',
        'How far apart are (−4, 3) and (8, −2)? Give the distance in coordinate units.',
        'Compute both coordinate differences before squaring.',
        [
          'The changes are 12 and −5. Their squares sum to 144 + 25 = 169.',
          'The positive square root is 13. Reversing the endpoints gives the same two squares.',
        ],
        13,
      ],
      [
        'Recover a missing side',
        'A ladder 10 m long rests against a vertical wall. Its foot is 6 m from the wall on level ground. How high up the wall does it reach in metres?',
        'The ladder is the hypotenuse. Subtract the square of the ground distance.',
        [
          'Let h be the height. Then h² + 6² = 10², so h² = 64.',
          'A length is nonnegative, giving h = 8 m. The 6, 8, 10 triangle is twice a 3, 4, 5 triangle.',
        ],
        8,
      ],
      [
        'Compare routes',
        'Two streets meet at right angles. A walk of 9 blocks along one and 12 along the other reaches a station. How much shorter is the direct route if every block has the same length?',
        'Compare the sum of the legs with the hypotenuse.',
        [
          'The street route is 21 block lengths. The straight length is √(9² + 12²) = √225 = 15.',
          'The direct route saves six block lengths, provided a straight crossing is possible.',
        ],
      ],
    ],
    connection: [
      'vectors',
      'The two coordinate changes form a vector. Its length measures straight-line distance, and its signs tell you how to travel from one point to the other.',
    ],
  },
  radians: {
    goal: 'Convert turns, degrees and radians, then use an angle to calculate an arc length or a sector area.',
    recall: [
      'How many degrees are in a quarter-turn? How many in a third of a turn?',
      'A whole turn is 360°. Divide by four to get 90° and by three to get 120°. Each angle describes a fraction of a full circle.',
    ],
    concept: [
      'Use the radius as a measuring stick',
      'Wrap a string around part of a circle. If the string’s length equals the radius, it spans one radian at the centre. For a longer arc, count how many radii fit along it. Dividing arc length by radius gives the angle in radians, even when the string goes around more than once.',
      'A sector is the slice between the two radii and the arc. It occupies the same fraction of the disk as the arc occupies of the circumference. With angle θ in radians, the fraction is θ/(2π). Multiply by πr² to get area r²θ/2 for a sector up to one turn.',
    ],
    comparison: {
      caption: 'Angles and arcs for a circle of radius 6 cm',
      columns: ['Degrees', 'Radians', 'Arc length'],
      rows: [
        ['30°', 'π/6', 'π cm'],
        ['90°', 'π/2', '3π cm'],
        ['180°', 'π', '6π cm'],
      ],
      observation:
        'The radius stays at six. Tripling the angle triples the arc length. A full turn would give 12π cm, exactly the circumference.',
    },
    example: {
      title: 'Cut a circular panel',
      problem:
        'A designer cuts a sector of angle 135° from a disk of radius 8 cm. How much material does the sector contain, and how much trim is needed around its entire boundary?',
      steps: [
        [
          'Convert the angle',
          'A half-turn is 180° or π radians. The given angle is three quarters of a half-turn.',
          tex`\theta=\frac{135}{180}\pi=\frac{3\pi}{4}`,
        ],
        [
          'Find the area',
          'The sector occupies three eighths of the disk. Multiplying this fraction by the area of the whole disk gives the material required.',
          tex`A=\frac38\pi(8)^2=24\pi\ \mathrm{cm}^2`,
        ],
        [
          'Trace all three edges',
          'The arc has length eight times the angle in radians. Add the two straight edges, each of length eight.',
          tex`P=8\cdot\frac{3\pi}{4}+16=6\pi+16`,
        ],
      ],
      check:
        'The perimeter is about 34.85 cm. The area is about 75.4 cm². A half-disk would cover 32π cm², so the area of this smaller slice is plausible.',
    },
    exercises: [
      [
        'Convert a turn',
        'Express 150° in radians as a multiple of π. Enter just the coefficient of π.',
        'Compare with 180°, which is π radians.',
        [
          'The angle is 150/180 of a half-turn. Reduce the fraction by 30.',
          'The result is 5π/6 radians, so enter 5/6.',
        ],
        5 / 6,
      ],
      [
        'Measure a moving tip',
        'A 12 cm pointer turns through 2.5 radians. What length in centimetres does its tip trace?',
        'Use the radius and the angle in radians.',
        [
          'A one-radian turn traces 12 cm. The tip moves through two and a half such arcs.',
          'The arc length is 12 × 2.5 = 30 cm. This is less than one full circumference of 24π cm.',
        ],
        30,
      ],
      [
        'Compare two wheels',
        'Two wheels with radii 5 cm and 10 cm each rotate by π/3 radians. Compare the arc lengths and the areas swept by their radii.',
        'The angle is the same. Count how many factors of radius occur in each formula.',
        [
          'The arcs are 5π/3 cm and 10π/3 cm. Doubling the radius doubles the arc length.',
          'The sector areas are 25π/6 cm² and 100π/6 cm². The area grows by a factor of four because the radius is squared.',
        ],
      ],
    ],
    connection: [
      'sinusoids',
      'A rotating pointer traces a repeating height. Angular speed in radians per second tells you how rapidly that height completes a cycle.',
    ],
  },
  trigonometry: {
    goal: 'Select sine, cosine or tangent from the known lengths and use the chosen ratio to find an inaccessible measurement.',
    recall: [
      'In a right triangle with sides 5, 12 and 13 cm, which side is the hypotenuse?',
      'The hypotenuse is the longest side, opposite the right angle. Its length is 13 cm. The squares of the two legs add to 25 + 144 = 169.',
    ],
    concept: [
      'Choose a reference angle first',
      'Stand at the acute angle you know. The leg across from you is opposite. The leg that touches your angle is adjacent. The sloping hypotenuse stays the same whichever acute angle you choose. Changing your viewpoint swaps the names of the two legs.',
      'Write down the length you have and the length you need. Sine relates opposite to hypotenuse, cosine relates adjacent to hypotenuse, and tangent relates the two legs. If the missing length is in the denominator, multiply both sides by it before dividing by the ratio.',
    ],
    comparison: {
      caption: 'A right triangle with a 5 m rise and a 12 m run',
      columns: ['Ratio', 'Angle at the base', 'Other acute angle'],
      rows: [
        ['Sine', '5/13', '12/13'],
        ['Cosine', '12/13', '5/13'],
        ['Tangent', '5/12', '12/5'],
      ],
      observation:
        'The acute angles add to 90°. The sine of one equals the cosine of the other. Their tangents are reciprocals because the two legs exchange roles.',
    },
    example: {
      title: 'Plan a ramp with a fixed rise',
      problem:
        'A ramp must rise 1.2 m above level ground. Its slope makes an angle of 10° with the ground. How much horizontal space does the ramp require, and how long is its surface?',
      steps: [
        [
          'Label the triangle',
          'The rise is opposite the 10° angle. The horizontal run d is adjacent and the surface length L is the hypotenuse.',
          tex`\tan(10^\circ)=\frac{1.2}{d}`,
        ],
        [
          'Solve for the run',
          'Multiply both sides by d and divide by the tangent. With the calculator in degree mode, the tangent is about 0.1763.',
          tex`d=\frac{1.2}{\tan(10^\circ)}\approx6.806\ \mathrm m`,
        ],
        [
          'Use the rise again',
          'The known rise and the surface length are linked by sine. Keep the unrounded value until the final step.',
          tex`L=\frac{1.2}{\sin(10^\circ)}\approx6.911\ \mathrm m`,
        ],
      ],
      check:
        'The surface is slightly longer than the horizontal run. Squaring the run and adding 1.2² gives about 47.75 m², close to the square of 6.911 m.',
    },
    exercises: [
      [
        'Choose the correct ratio',
        'A right triangle has a 60° angle beside a 7 m leg. How long is the hypotenuse in metres?',
        'The known leg is adjacent. Use cosine.',
        [
          'Cosine of 60° is 1/2, so 7 divided by the hypotenuse equals 1/2.',
          'The hypotenuse is 14 m. The known length is exactly half of it.',
        ],
        14,
      ],
      [
        'Recover an angle',
        'A roof rises 3 m over a horizontal distance of 4 m. What angle in degrees does it make with the horizontal?',
        'Use inverse tangent on the ratio of rise to run.',
        [
          'The tangent of the slope angle is 3/4 = 0.75.',
          'The inverse tangent in degree mode gives about 36.870°. As a check, the 3, 4, 5 triangle has sine 3/5.',
        ],
        (Math.atan(3 / 4) * 180) / Math.PI,
      ],
      [
        'Choose a measurement',
        'A surveyor knows the angle above horizontal and the horizontal distance to a tower. A student divides the distance by the sine of the angle to estimate the height above the instrument. Explain how to correct the method.',
        'Mark the known distance on the leg next to the angle.',
        [
          'The horizontal distance is adjacent to the sight angle and the desired height is opposite. Tangent equals the height divided by the horizontal distance.',
          'Multiply the horizontal distance by the tangent. At 45°, the two legs must be equal. Tangent gives that result, while dividing by sine would greatly overestimate it.',
        ],
      ],
    ],
    connection: [
      'gradient',
      'A slope can be measured along any direction on a surface. The directional derivative gives its local rate of rise per unit of horizontal travel.',
    ],
  },
  'unit-circle': {
    goal: 'Read signed coordinates from an angle, use symmetry to find a second angle and recover a direction from a point.',
    recall: [
      'Which quadrant contains (−3, 4), and how far is it from the origin?',
      'The horizontal coordinate is negative and the vertical one is positive, placing the point in quadrant II. Its distance is √(9 + 16) = 5.',
    ],
    concept: [
      'Use a reference triangle and signs',
      'The unit circle has radius one. A point at angle θ has coordinates (cos θ, sin θ). For an angle away from an axis, draw the triangle between the point and the horizontal axis. Its side lengths are the magnitudes of the two coordinates. The quadrant supplies the signs.',
      'A reference angle is the acute angle between the radius and the horizontal axis. For 210° the reference angle is 30°. The point lies below and to the left, so both coordinates are negative. Moving by half a turn reverses both signs. Adding a full turn returns to the same point.',
    ],
    comparison: {
      caption: 'Four directions with reference angle 30°',
      columns: ['Angle', 'Horizontal coordinate', 'Vertical coordinate'],
      rows: [
        ['30°', '√3/2', '1/2'],
        ['150°', '−√3/2', '1/2'],
        ['210°', '−√3/2', '−1/2'],
        ['330°', '√3/2', '−1/2'],
      ],
      observation:
        'The lengths stay fixed. Reflection across the vertical axis changes the first sign, and reflection across the horizontal axis changes the second.',
    },
    example: {
      title: 'Find a heading from a position',
      problem:
        'A point on a circle centred at the origin is at (−3, −4). Find the radius and the counterclockwise heading in degrees between 0° and 360°.',
      steps: [
        [
          'Recover the radius',
          'Use the distance from the origin. The signs tell us the direction, and the squares give the length.',
          tex`r=\sqrt{(-3)^2+(-4)^2}=5`,
        ],
        [
          'Find the reference angle',
          'Divide the magnitude of the vertical leg by that of the horizontal leg. In degree mode the inverse tangent gives the acute angle.',
          tex`\alpha=\arctan(4/3)\approx53.130^\circ`,
        ],
        [
          'Locate the quadrant',
          'Both coordinates are negative. Start on the negative horizontal axis and turn a further 53.130° counterclockwise.',
          tex`\theta=180^\circ+\alpha\approx233.130^\circ`,
        ],
      ],
      check:
        'The cosine and sine at this heading are about −0.6 and −0.8. Multiplying both by five recovers (−3, −4). The angle 53.130° alone would give (3, 4).',
    },
    exercises: [
      [
        'Read a coordinate',
        'A point on a circle of radius 10 centred at the origin is at 150°. What is its vertical coordinate?',
        'The reference angle is 30° and the point lies above the horizontal axis.',
        [
          'The sine of 150° equals the sine of 30°, which is 1/2.',
          'Multiply by the radius. The vertical coordinate is 10 × 1/2 = 5.',
        ],
        5,
      ],
      [
        'Find the second heading',
        'A point on the unit circle has cosine −1/2. One heading is 120°. Give the other heading in degrees between 0° and 360°.',
        'Reflect the point across the horizontal axis.',
        [
          'The horizontal coordinate remains −1/2. The reflected point has the opposite vertical sign.',
          'The second angle is 360° − 120° = 240°. Both points are on the left of the circle.',
        ],
        240,
      ],
      [
        'Recover a sign',
        'A point on the unit circle has vertical coordinate −3/5. Can you determine its horizontal coordinate uniquely? Give all possibilities.',
        'Use the unit-circle identity and check both sides of the vertical axis.',
        [
          'The horizontal square is 1 − 9/25 = 16/25, so its magnitude is 4/5.',
          'The points (4/5, −3/5) and (−4/5, −3/5) both satisfy the information. You need the quadrant or another sign to choose one.',
        ],
      ],
    ],
    connection: [
      'polar',
      'A complex number can also be described by a length and an angle. Its real and imaginary parts are precisely the two scaled unit-circle coordinates.',
    ],
  },
} satisfies ChapterText
