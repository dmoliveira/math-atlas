import {
  type ChapterGuides,
  guide,
  frame,
  teal,
  orange,
  ink,
  blue,
  mist,
  axis,
  ivory,
  line,
  text,
  times,
  ball,
  poly,
  arc,
  round,
  pi,
} from './paper.tsx'
export default {
  angles: guide(
    'Enlarge a triangle without changing its angles',
    ['Scale factor', 1, 4, 0.5, 2.5],
    (n) =>
      frame(
        <>
          {times(2, (i) => {
            const x = i ? 207 : 32,
              s = i ? n : 1
            return (
              <>
                {poly(
                  [
                    [x, 187],
                    [x + 63 * s, 187],
                    [x + 63 * s, 145 - 42 * (s - 1)],
                    [x, 187],
                  ],
                  teal,
                  mist,
                )}
                {arc(x, 187, 27, Math.atan(2 / 3))}
                {text(x + 31 * s, 211, 3 * s, ink)}
                {text(x + 63 * s + 14, 187 - 21 * s, 2 * s, blue, 17, 'start')}
              </>
            )
          })}
          {text(30, 30, 'Same slope, same angle', teal, 19, 'start')}
        </>,
        'Rise ÷ run = ' + 2 * n + ' / ' + 3 * n + ' = 2/3',
        'Both sides grow by the same factor. The marked angle stays fixed even as the far corner moves.',
      ),
    'An angle measures a turn. Extend the two arms without turning either of them and the opening stays the same. A complete turn is 360°, a straight line is half a turn and a right angle is a quarter turn.',
    'Draw a line through the top vertex of a triangle parallel to its base. The two base angles appear beside the top angle along that line. Together they make a straight angle of 180°. Two matching angles therefore fix the third. Triangles with these angles have the same shape, so all corresponding lengths share one scale factor.',
    'Match sides by the angles they face. A rotated or mirrored triangle can put the matching side in an unexpected position. Equal angles alone tell you nothing about absolute lengths.',
    'A 1.6 m staff casts a 2 m shadow on flat ground. A tree casts a 12.5 m shadow at the same time. Estimate the tree height. If the shadow tip is uncertain by 0.25 m, what range follows?',
    'Both upright objects form right triangles with the ground. Keep the height-to-shadow ratio fixed.',
    [
      'Parallel sunlight gives equal angles to the ground. The height per metre of shadow is 1.6/2 = 0.8.',
      'The estimate is 12.5 × 0.8 = 10 m. A shadow between 12.25 and 12.75 m gives heights from 9.8 to 10.2 m.',
      'This range accounts for the tip alone. Uneven ground, a leaning staff or a later measurement could break the shared-angle assumption.',
    ],
  ),
  measurement: guide(
    'Slide the top of a triangle',
    ['Horizontal offset', -3, 3, 0.25, 1],
    (n) => {
      const x = 260 + 50 * n
      return frame(
        <>
          {poly(
            [
              [110, 193],
              [410, 193],
              [410, 43],
              [110, 43],
              [110, 193],
            ],
            axis,
            'none',
            1.8,
            true,
          )}
          {poly(
            [
              [110, 193],
              [410, 193],
              [x, 43],
              [110, 193],
            ],
            teal,
            mist,
          )}
          {line(x, 43, x, 193, orange, 2.5, true)}
          {ball(x, 43, 6, orange, ivory)}
          {text(260, 216, 'Base 6', teal)}
          {text(97, 111, '3', orange)}
          {text(260, 21, 'Fixed height', ink, 17)}
        </>,
        'Area = ½ × 6 × 3 = 9 · Perimeter ≈ ' + round(6 + Math.hypot(3 + n, 3) + Math.hypot(3 - n, 3)),
        'Slide the vertex parallel to the base. The sloping edges change length, but the perpendicular distance stays three units.',
      )
    },
    'Area counts unit squares that cover a region. Perimeter measures the distance around its edge. Six rows of three squares enclose 18 square units. A diagonal divides that rectangle into two matching triangles.',
    'For an oblique triangle, place a rotated copy beside it. Together they form a parallelogram with the original base and height. Cut a wedge from one end and translate it to the other. You get a rectangle of the same area. Each triangle contributes exactly half of base times perpendicular height.',
    'Doubling every length makes twice as many rows with twice as many squares in each row. Area scales by four. A conversion from metres to centimetres multiplies square metres by 10,000.',
    'A model bridge deck is a trapezoid with parallel sides 8 cm and 14 cm, separated by 5 cm. The model scale is 1 to 200. Find the actual area in square metres.',
    'Put two copies together to make a parallelogram. Convert one model centimetre into real metres before scaling the area.',
    [
      'Two copies make a parallelogram with base 22 cm and height 5 cm. One copy has area 55 cm².',
      'Each model centimetre represents 2 real metres. A model square centimetre therefore represents 4 m².',
      'The real area is 55 × 4 = 220 m². Checking with lengths gives (16 + 28) × 10 / 2 = 220.',
    ],
  ),
  distance: guide(
    'Take the direct route',
    ['Vertical change', 0, 6, 0.5, 3],
    (n) => {
      const d = Math.hypot(6, n),
        y = 204 - 29 * n
      return frame(
        <>
          {line(153, 204, 327, 204, blue, 5)}
          {line(327, 204, 327, y, orange, 5)}
          {line(153, 204, 327, y, teal, 3)}
          {ball(153, 204, 6, ink)}
          {ball(327, y, 6, ink)}
          {text(240, 223, '6', blue)}
          {text(349, (204 + y) / 2, n, orange)}
          {text(222, 82 + y / 2, '≈ ' + round(d), teal, 21)}
        </>,
        'Straight ≈ ' + round(d) + ' · along sides ' + (6 + n),
        'The two legs meet at a right angle. Their squared lengths add to ' +
          (36 + n * n) +
          ', the square of the direct distance.',
      )
    },
    'Locate two points on squared paper and draw a horizontal move followed by a vertical one. The lengths are the magnitudes of the coordinate differences. These perpendicular moves form the short sides of a right triangle.',
    'Place four copies of a right triangle, with legs a and b, inside a square of side a + b. Arrange their hypotenuses around a central square. The leftover area is (a + b)² − 4ab/2 = a² + b². This equals the square built on the hypotenuse. The same reasoning works in any perpendicular pair of directions.',
    'A path restricted to city blocks can have length |Δx| + |Δy|. A direct distance is a geometric lower bound. Decide which motion the problem allows.',
    'A box is 3 m long, 4 m wide and 12 m high. Find the straight distance between opposite corners. A cable must run on the surfaces. Find the shortest surface distance.',
    'Use the floor diagonal first. For the cable, unfold adjacent faces and compare the three distinct rectangular nets for a corner-to-corner path.',
    [
      'The floor diagonal is √(9 + 16) = 5. Combining this with 12 gives a space diagonal of 13 m.',
      'Unfolding the faces gives rectangles with sides 7 and 12, 15 and 4, or 16 and 3. A straight segment is shortest in each net.',
      'Their squared diagonals are 193, 241 and 265. The shortest cable length is √193 ≈ 13.89 m, longer than the internal diagonal.',
    ],
  ),
  radians: guide(
    'Measure a turn in radii',
    ['Angle in radians', 0, 6.25, 0.25, 2],
    (a) =>
      frame(
        <>
          {ball(172, 120, 93, 'none', axis, 1.4)}
          {line(172, 120, 265, 120, blue, 2.5)}
          {line(172, 120, 172 + 93 * Math.cos(a), 120 - 93 * Math.sin(a), teal)}
          {arc(172, 120, 93, a)}
          {ball(172, 120, 4, ink)}
          {text(322, 74, 'Radius 1', teal, 20, 'start')}
          {text(322, 117, 'Arc ' + a, orange, 20, 'start')}
          {text(322, 160, round((a * 180) / pi, 1) + '°', ink, 24, 'start')}
        </>,
        'Arc length ÷ radius = ' + a,
        (a === 1
          ? 'The orange arc is exactly as long as the radius. That makes one radian.'
          : a === 0
            ? 'There is no turn yet, so the arc has zero length.'
            : 'The orange arc is ' + a + ' times as long as the radius.') +
          ' A full circle spans 2π radians.',
      ),
    'A radian is the angle made when a curved piece of the rim is as long as the radius. Imagine wrapping a length of string equal to the radius along the rim. Join its ends to the centre. The opening is one radian.',
    'Enlarge a wheel and both arc and radius grow in proportion. Their ratio stays the same, so it measures an angle independently of wheel size. Circumference divided by radius is 2π. A half-turn is π radians, which gives the conversion between degrees and radians.',
    'In the formula s = rθ the angle must be in radians. Substituting 90 directly for a quarter-turn would give an arc more than fourteen full circumferences long.',
    'A wheel of radius 30 cm rolls 12 m without slipping. How many radians does it turn? How many full revolutions does it complete, and how far past the last full turn does a point on the rim rotate?',
    'Convert the radius to metres. Divide by 2π only after finding the angle.',
    [
      'The distance rolled equals the unwrapped arc. The angle is 12/0.30 = 40 radians.',
      'The number of turns is 40/(2π) ≈ 6.366. Six turns are complete.',
      'The remaining angle is 40 − 12π ≈ 2.301 radians, or about 131.8°.',
    ],
  ),
  trigonometry: guide(
    'Tilt a fixed ladder',
    ['Angle above ground (°)', 10, 80, 1, 55],
    (n) => {
      const a = (n * pi) / 180,
        x = 140 + 184 * Math.cos(a),
        y = 211 - 184 * Math.sin(a)
      return frame(
        <>
          {poly(
            [
              [140, 211],
              [x, 211],
              [x, y],
              [140, 211],
            ],
            teal,
            mist,
          )}
          {line(140, 211, x, 211, blue, 4)}
          {line(x, 211, x, y, orange, 4)}
          {arc(140, 211, 37, a)}
          {text(x + 16, (211 + y) / 2, round(5 * Math.sin(a)) + ' m', orange, 18, 'start')}
          {text((140 + x) / 2, 229, round(5 * Math.cos(a)) + ' m', blue, 17)}
          {text(93, 47, '5 m ladder', teal, 19)}
        </>,
        'Height ≈ ' + round(5 * Math.sin(a)) + ' m · tan θ ≈ ' + round(Math.tan(a)),
        'The sloping length stays at five metres. Raising the angle increases the opposite side and shortens the adjacent side.',
      )
    },
    'Choose one acute angle of a right triangle. The side across from it is the opposite side. The other leg is adjacent. The longest side, facing the right angle, is the hypotenuse. A different choice of acute angle swaps the roles of the legs.',
    'All right triangles with the chosen angle are similar. Dividing by the hypotenuse removes the overall scale. The opposite fraction is sine and the adjacent fraction is cosine. Dividing sine by cosine cancels the common hypotenuse and gives tangent, the slope of the sloping edge.',
    'Use the correct angle mode on a calculator. A 30° angle has sine 0.5. A calculator interpreting 30 as radians gives a very different answer.',
    'From a level path you see a beacon at 30° above horizontal. Walk 20 m straight towards it and the angle becomes 60°. Find the height above eye level. Assume your eye height stays fixed.',
    'Let x be the remaining horizontal distance. Write the same vertical height in terms of each tangent.',
    [
      'At the nearer point h = x tan 60° = x√3. At the first point h = (x + 20) tan 30° = (x + 20)/√3.',
      'Equate these expressions and multiply by √3. Then 3x = x + 20, so x = 10 m.',
      'The height above eye level is 10√3 ≈ 17.32 m. Add the observer’s eye height to obtain the height above ground.',
    ],
  ),
  'unit-circle': guide(
    'Read the coordinates of a turn',
    ['Angle (°)', 0, 360, 5, 120],
    (n) => {
      const a = (n * pi) / 180,
        c = Math.cos(a),
        s = Math.sin(a),
        x = 158 + 92 * c,
        y = 120 - 92 * s
      return frame(
        <>
          {ball(158, 120, 92, 'none', axis, 2)}
          {line(48, 120, 268, 120, axis, 1.3)}
          {line(158, 11, 158, 229, axis, 1.3)}
          {line(158, 120, x, y, teal)}
          {line(158, 120, x, 120, blue, 5)}
          {line(x, 120, x, y, orange, 5)}
          {ball(x, y, 6, ink, ivory)}
          {text(300, 81, 'cos θ = ' + round(c, 3), blue, 20, 'start')}
          {text(300, 122, 'sin θ = ' + round(s, 3), orange, 20, 'start')}
          {text(300, 164, 'Radius = 1', teal, 18, 'start')}
        </>,
        '(' + round(c, 3) + ', ' + round(s, 3) + ')',
        'The horizontal coordinate is cosine. The vertical coordinate is sine. Their squares add to one throughout a full turn.',
      )
    },
    'Start at (1, 0) and turn anticlockwise about the origin. A quarter-turn reaches (0, 1). A half-turn reaches (−1, 0). This gives sine and cosine meaning even when the angle no longer fits inside a right triangle.',
    'Drop a perpendicular from the point to the horizontal axis. The resulting triangle has hypotenuse one. Pythagoras gives cos²θ + sin²θ = 1. Reflection across the vertical axis changes the sign of cosine while leaving sine unchanged. These symmetries let you reconstruct many angles from a few familiar ones.',
    'The square root of 1 − sin²θ gives the magnitude of cosine. Choose its sign from the quadrant. At 120° the horizontal coordinate is negative.',
    'During one full turn on a unit circle centred at the origin, which points have vertical coordinate √3/2? Find both angles and the straight distance between those points. How long is the shorter arc between them?',
    'Use the horizontal line y = √3/2. Find its two intersections with the circle.',
    [
      'The equation x² + 3/4 = 1 gives x = ±1/2. The points lie in the first and second quadrants.',
      'The angles are 60° and 120°. The vertical coordinates match, so the chord has length 1/2 − (−1/2) = 1.',
      'The angle between them is 60° = π/3 radians. On the unit circle the shorter arc measures π/3, slightly longer than the chord.',
    ],
  ),
} satisfies ChapterGuides
