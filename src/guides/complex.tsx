import {
  type ChapterGuides,
  quantity,
  guide,
  frame,
  round,
  ink,
  teal,
  blue,
  orange,
  axis,
  ivory,
  arrow,
  line,
  ball,
  arc,
  text,
  times,
  pi,
  tau,
} from './paper.tsx'
const cx = 196,
  cy = 120,
  r = 87
const plane = (
  <>
    {arrow(76, cy, 316, cy, axis, 1.6)}
    {arrow(cx, 228, cx, 10, axis, 1.6)}
    {text(331, cy, 'Re', ink, 15)}
    {text(cx + 22, 18, 'Im', ink, 15)}
  </>
)
const z = (a: number, color = teal, len = r) =>
  arrow(cx, cy, cx + len * Math.cos(a), cy - len * Math.sin(a), color, 4)
const rect = (x: number, y: number) =>
  round(x, 3) + (y < -0.0005 ? ' − ' : ' + ') + round(Math.abs(y), 3) + 'i'
export default {
  'imaginary-unit': guide(
    'Turn by powers of i',
    ['Power n', 0, 12, 1, 1],
    (n) => {
      const a = (n * pi) / 2,
        name = ['1', 'i', '−1', '−i'][n % 4]
      return frame(
        <>
          {plane}
          {ball(cx, cy, r, 'none', '#a6bdb2', 2)}
          {times(4, (j) =>
            ball(cx + r * Math.cos((j * pi) / 2), cy - r * Math.sin((j * pi) / 2), 5, blue),
          )}
          {z(a)}
          {arc(cx, cy, 36, a % tau)}
          {text(417, 97, 'i^' + n, teal, 22)}
          {text(417, 147, name, orange, 31)}
        </>,
        'i^' + n + ' = ' + name,
        'Every multiplication by i adds a quarter-turn. The rotation covers ' +
          quantity(Math.floor(n / 4), 'complete turn') +
          ' and ' +
          quantity(n % 4, 'extra quarter-turn') +
          '.',
      )
    },
    'Add a second axis to the real number line. An ordered pair (a, b) represents a + bi. Addition combines corresponding coordinates. For multiplication, distribute the terms and replace i² by −1.',
    'Multiplying a + bi by i yields −b + ai. On the plane this takes (a, b) to (−b, a), an anticlockwise quarter-turn. Doing it twice reverses both coordinates. This gives a geometric reason the square of i is −1 and its fourth power returns to 1.',
    'The equation z² = −1 has solutions i and −i. When multiplying square roots of negative numbers, the ordinary rule for nonnegative real roots can give the wrong sign. Work with i explicitly.',
    'Calculate (1 + i)⁸ without expanding eight factors. What rotation and change of length have occurred when a vector is multiplied by this number?',
    'Square twice and use the four-step cycle of powers of i.',
    [
      'Squaring once gives 1 + 2i + i² = 2i. Squaring again gives (2i)² = −4.',
      'The eighth power is (−4)² = 16. As a multiplier it stretches every vector by 16 and leaves the final direction unchanged.',
      'Each factor has length √2 and argument 45°. Eight factors give (√2)⁸ = 16 and one complete turn.',
    ],
  ),
  conjugates: guide(
    'Reflect across the real axis',
    ['Imaginary part b', -3, 3, 0.25, 2],
    (b) => {
      const x = cx + 54,
        h = b * 27
      return frame(
        <>
          {plane}
          {line(x, cy - h, x, cy + h, axis, 2, true)}
          {arrow(cx, cy, x, cy - h, teal, 4)}
          {arrow(cx, cy, x, cy + h, orange, 4)}
          {text(342, 66, 'z', teal, 21, 'start')}
          {text(342, 94, rect(2, b), teal, 18, 'start')}
          {text(342, 159, 'Conjugate', orange, 17, 'start')}
          {text(342, 187, rect(2, -b), orange, 18, 'start')}
        </>,
        'z × conjugate = ' + round(4 + b * b, 4),
        'The imaginary coordinates have opposite signs. Their product with the real terms cancels in the expansion, leaving the squared distance to zero.',
      )
    },
    'The conjugate keeps the real part and reverses the imaginary part. Draw a segment between the two points. It is vertical and its midpoint lies on the real axis. The two points have equal distance from the origin.',
    'Multiply (a + bi)(a − bi). The two mixed terms cancel. Since i² = −1, the remaining difference of squares becomes a² + b². For a nonzero complex number this is positive. Multiplying the top and bottom of a fraction by the denominator’s conjugate makes the denominator real.',
    'Negation reflects through the origin. Conjugation reflects in the horizontal axis. For 3 + 2i, the negative is −3 − 2i while the conjugate is 3 − 2i.',
    'Find (3 + 4i)/(1 − 2i) in rectangular form. Check it both by multiplication and by comparing the expected magnitude of the quotient.',
    'Use 1 + 2i as the common factor. Keep the i² term until all four products are present.',
    [
      'The transformed denominator is 1² + 2² = 5. The numerator becomes 3 + 10i + 8i² = −5 + 10i.',
      'The quotient is −1 + 2i. Multiplying it by 1 − 2i gives −1 + 4i − 4i² = 3 + 4i.',
      'Its magnitude is √5. Dividing the original magnitudes gives 5/√5 = √5 as expected.',
    ],
  ),
  polar: guide(
    'Keep the angle, change the radius',
    ['Radius r', 0, 3, 0.1, 2.5],
    (v) => {
      const a = (2 * pi) / 3
      return frame(
        <>
          {plane}
          {times(3, (i) => ball(cx, cy, 32 * (i + 1), 'none', '#b5c9bd', 1.4))}
          {v > 0 && arc(cx, cy, 16, a)}
          {z(a, teal, 32 * v)}
          {ball(cx + 32 * v * Math.cos(a), cy - 32 * v * Math.sin(a), 6, orange, ivory)}
          {text(370, 87, 'r = ' + v, ink, 22, 'start')}
          {text(370, 148, v ? '120°' : 'Origin', teal, 23, 'start')}
        </>,
        'z ≈ ' + rect(v * Math.cos(a), v * Math.sin(a)),
        v
          ? 'The angle stays in quadrant two, with a negative real coordinate and a positive imaginary coordinate.'
          : 'At zero there is no preferred angle. Every angle with radius zero describes the same point.',
      )
    },
    'Instead of moving horizontally and vertically, reach a point by choosing a direction and a distance. The distance r is the modulus. An angle θ from the positive real axis is an argument. Project the radius onto the axes to obtain r cos θ and r sin θ.',
    'Moving the other way, use Pythagoras to find the radius and the signs of both components to choose the quadrant. Adding a whole turn gives another valid argument. A computer’s atan2 function accepts both coordinates, usually in the order imaginary part then real part.',
    'The ratio b/a loses quadrant information. The points (1, 1) and (−1, −1) both give ratio one while their angles differ by half a turn. At the origin the argument is undefined.',
    'Express −√3 − i in polar form with an angle between 0° and 360°. Find a second representation with a negative angle, then predict the coordinates after a 60° anticlockwise rotation.',
    'The reference angle is 30°. Locate the correct quadrant before adding the rotation.',
    [
      'The radius is √(3 + 1) = 2. Both coordinates are negative, giving the third-quadrant angle 210°.',
      'An equivalent argument is 210° − 360° = −150°. Both use the same positive radius.',
      'The rotation gives 270°. Its coordinates are (0, −2), representing −2i.',
    ],
  ),
  'euler-form': guide(
    'Compose two rotations',
    ['Second turn (°)', -180, 180, 5, 70],
    (n) => {
      const a = pi / 4,
        b = (n * pi) / 180
      return frame(
        <>
          {plane}
          {ball(cx, cy, r, 'none', axis, 1.4)}
          {z(a, blue)}
          {z(a + b, teal)}
          {arc(cx, cy, 53, b, orange, a)}
          {text(357, 74, 'First 45°', blue, 18, 'start')}
          {text(357, 119, 'Add ' + round(n) + '°', orange, 18, 'start')}
          {text(357, 164, 'Total ' + round(n + 45) + '°', teal, 18, 'start')}
        </>,
        'Product ≈ ' + rect(Math.cos(a + b), Math.sin(a + b)),
        'Both factors have unit magnitude. Multiplication adds the signed angles while preserving distance to the origin.',
      )
    },
    'Euler’s formula writes the unit point at angle θ as exp(iθ) = cos θ + i sin θ. When θ is in radians, the real and imaginary terms follow by separating the even and odd powers in the exponential series.',
    'Multiply two unit points by distributing their real and imaginary terms. The real part is cos a cos b − sin a sin b, and the imaginary part is sin a cos b + cos a sin b. These are exactly the coordinates at a + b. Non-unit factors also multiply their radii.',
    'The exponent iθ uses a radian angle. The figure converts its labelled degrees internally. Angles that differ by 2π represent the same rotation, so a complex exponential does not identify a unique angle.',
    'Let z = 2 exp(iπ/6). Find the smallest positive integer n for which zⁿ is real and negative. What is the first n giving a positive real value?',
    'A negative real point has argument π modulo 2π. A positive real point has argument zero modulo 2π.',
    [
      'The power has radius 2ⁿ and angle nπ/6. The first positive n that reaches π is 6.',
      'Thus z⁶ is −64. Continuing the turns reaches 2π for the first time at n = 12.',
      'The corresponding value is 2¹² = 4,096. The directions repeat every twelve steps while the length doubles.',
    ],
  ),
  'roots-unity': guide(
    'Place every root on one circle',
    ['Order n', 2, 12, 1, 5],
    (n) =>
      frame(
        <>
          {plane}
          {ball(cx, cy, r, 'none', axis, 1.4)}
          {times(n, (i) =>
            line(
              cx + r * Math.cos((tau * i) / n),
              cy - r * Math.sin((tau * i) / n),
              cx + r * Math.cos((tau * (i + 1)) / n),
              cy - r * Math.sin((tau * (i + 1)) / n),
              teal,
              2,
            ),
          )}
          {times(n, (i) =>
            ball(
              cx + r * Math.cos((tau * i) / n),
              cy - r * Math.sin((tau * i) / n),
              6,
              i === 0 ? orange : blue,
              ivory,
            ),
          )}
          {arc(cx, cy, 35, tau / n)}
          {text(417, 85, n + ' roots', teal, 20)}
          {text(417, 137, round(360 / n, 2) + '°', ink, 24)}
        </>,
        'Angle step = 2π/' + n,
        'Raise any marked number to power ' +
          n +
          '. Its angle becomes a whole number of turns and its length stays one.',
      ),
    'To solve zⁿ = 1, first compare magnitudes. A nonnegative radius whose nth power is one must be one. Next compare angles. Multiplying the angle by n must land on a whole number of turns.',
    'Divide 2πk by n for k = 0 through n − 1. These angles are all different within one turn. The next k repeats the first point. Multiplying any root by the root one position ahead of 1 cycles the polygon through one step.',
    'The n roots are distinct even when one of them is 1. Repeatedly multiplying by a chosen root may visit only a subset. The step size must be relatively prime to n to visit every root.',
    'On the twelve roots of unity, start at 1 and multiply repeatedly by the root four positions anticlockwise. How many distinct points occur? What do their vectors sum to?',
    'Work with position numbers modulo 12. A shift by four returns to zero after three moves.',
    [
      'The positions are 0, 4, 8, then 12 which is equivalent to 0. Only three distinct roots appear.',
      'The angles are 0°, 120° and 240°. The imaginary components cancel. The real components sum to 1 − 1/2 − 1/2 = 0.',
      'Equivalently, if w is that step, then w³ = 1 and w ≠ 1. Dividing w³ − 1 by w − 1 yields 1 + w + w² = 0.',
    ],
  ),
  phasors: guide(
    'Combine two equal-frequency waves',
    ['Phase difference (°)', 0, 180, 5, 95],
    (n) => {
      const a = (n * pi) / 180,
        x = 244 + 89 * Math.cos(a),
        y = 160 - 89 * Math.sin(a)
      return frame(
        <>
          {arrow(155, 160, 244, 160, blue, 4)}
          {arrow(244, 160, x, y, orange, 4)}
          {arrow(155, 160, x, y, teal, 4)}
          {ball(155, 160, 5, ink)}
          {text(34, 32, 'Wave A', blue, 18, 'start')}
          {text(260, 32, 'Wave B', orange, 18)}
          {text(486, 32, 'Sum', teal, 18, 'end')}
          {text(260, 208, 'Each input has unit amplitude', ink, 17)}
        </>,
        'Resulting amplitude ≈ ' + round(2 * Math.cos(a / 2), 3),
        n === 180
          ? 'At opposite phases the arrows cancel exactly. A zero output has no defined phase.'
          : 'Add the two arrows tip to tail. The resulting phase lies halfway between them at ' +
              round(n / 2) +
              '°.',
      )
    },
    'For a cosine wave, store the amplitude as a vector length and the phase as its angle. Imagine the vector rotating at the wave frequency. Its horizontal coordinate is the instantaneous value of the wave.',
    'Two waves of the same frequency rotate together. Factor out the common rotation, add the fixed complex amplitudes and put the rotation back. The magnitude of the combined vector gives the new amplitude. Its argument gives the phase when that magnitude is nonzero.',
    'Adding magnitudes alone assumes aligned phases. Different frequencies also need separate rotating factors because their relative angle changes over time. State the frequency and your sine or cosine convention.',
    'Combine 3 cos(ωt) and 4 cos(ωt + π/2) as one cosine with positive amplitude. Verify the result at time zero and after a quarter-period.',
    'Represent the waves by 3 and 4i. Convert the sum into polar coordinates.',
    [
      'The complex amplitude is 3 + 4i, with magnitude 5 and phase φ = atan2(4, 3) ≈ 53.13°.',
      'The sum is 5 cos(ωt + φ). At zero it gives 5 × 3/5 = 3, matching the originals.',
      'After a quarter-period it gives −5 sin φ = −4. The original terms then give zero and −4.',
    ],
  ),
} satisfies ChapterGuides
