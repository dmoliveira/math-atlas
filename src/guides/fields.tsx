import {
  type ChapterGuides,
  type Point,
  guide,
  frame,
  teal,
  orange,
  blue,
  ink,
  ivory,
  axis,
  arrow,
  ball,
  line,
  poly,
  text,
  times,
  range,
  pi,
  tau,
  round,
} from './paper.tsx'
const project = (x: number, y: number, z: number): Point => [
  260 + 61 * x - 40 * y,
  157 - 16 * x - 15 * y - 18 * z,
]
const bowl = (x: number, y: number) => (x * x + y * y) / 2
const segments = range(12)
const mesh = segments
  .flatMap((i) => segments.map((j) => ({ i, j })))
  .sort((a, b) => b.i + b.j - a.i - a.j)
const surface = (
  <>
    {mesh.map(({ i, j }) => {
      const x = i / 3 - 2,
        y = j / 3 - 2,
        h = 1 / 3
      const p = (a: number, b: number) => project(a, b, bowl(a, b))
      return (
        <g key={i * 12 + j}>
          {poly(
            [p(x, y), p(x + h, y), p(x + h, y + h), p(x, y + h), p(x, y)],
            '#458574',
            'hsl(157 43% ' + (87 - 5 * bowl(x, y)) + '%)',
            0.9,
          )}
        </g>
      )
    })}
  </>
)
export default {
  'level-curves': guide(
    'Slice a bowl at one height',
    ['Height c', 0, 2, 0.05, 1],
    (c) => {
      const r = Math.sqrt(2 * c),
        ring: Point[] = range(81).map((i) =>
          project(r * Math.cos((i * tau) / 80), r * Math.sin((i * tau) / 80), c),
        )
      return frame(
        <>
          <g transform="translate(-26 27) scale(.75)">
            {surface}
            {poly(ring, orange, 'none', 5)}
            {ball(...project(r, 0, c), 6, orange, ivory)}
          </g>
          {line(340, 114, 500, 114, axis, 1.4)}
          {line(420, 34, 420, 194, axis, 1.4)}
          {ball(420, 114, 37 * r, 'none', orange, 3.5)}
          {ball(420, 114, 3.5, ink)}
          {text(147, 214, 'Surface', teal, 17)}
          {text(420, 214, 'From above', ink, 17)}
        </>,
        'Radius = √(2c) ≈ ' + round(r, 3),
        c === 0
          ? 'The bottom level consists of the origin alone.'
          : 'The orange trace collects points where (x² + y²)/2 = ' +
              round(c) +
              '. From above, that level is a circle.',
      )
    },
    'A function of two coordinates assigns a height to each point of a map. Hold the height fixed and ask which positions reach it. Those positions make up a level set. On a hill, a path following a contour stays at one elevation.',
    'For the bowl f(x, y) = (x² + y²)/2, specifying height c gives x² + y² = 2c. Positive levels form circles of radius √(2c). Equal height increments lead to smaller radial gaps as the sides steepen. This explains why closely spaced contours on a topographic map signal a steep slope.',
    'Level sets can be isolated points, intersecting branches or empty. For example x² − y² = 0 contains two crossing lines. Straight-line crossings are possible at a critical point.',
    'A bowl has f(x, y) = (x² + y²)/2. Find the area of the horizontal map region whose heights lie between 2 and 5. Does the answer change if both levels increase by 10?',
    'Compute the two squared radii directly. Subtract the areas of the disks.',
    [
      'At level 2 the squared radius is 4. At level 5 it is 10. The annulus has area π(10 − 4) = 6π.',
      'At levels 12 and 15 the squared radii are 24 and 30. The difference still gives 6π.',
      'In general the map area between nonnegative levels a and b is 2π(b − a). The curved surface area is a different measurement.',
    ],
  ),
  partials: guide(
    'Hold one coordinate fixed',
    ['Position x', -2, 2, 0.1, 1],
    (x) => {
      const y = 0.5,
        f = (u: number) => bowl(u, y)
      return frame(
        <>
          {surface}
          {poly(
            range(81).map((i) => project(i / 20 - 2, y, f(i / 20 - 2))),
            blue,
            'none',
            4,
          )}
          {poly(
            [-0.55, 0.55].map((h) => project(x + h, y, f(x) + h * x)),
            orange,
            'none',
            4,
          )}
          {ball(...project(x, y, f(x)), 6, orange, ivory)}
          {text(33, 212, 'y = 0.5', blue, 17, 'start')}
          {text(487, 212, 'fₓ = ' + round(x), orange, 17, 'end')}
        </>,
        'Height ' + round(f(x), 3) + ' · x slope ' + round(x),
        'Follow the blue cut through the bowl along y = 0.5. The orange tangent measures how fast height changes with x alone.',
      )
    },
    'In one-variable calculus you can approach a point from the left or right. On a surface there are many possible paths. A partial derivative chooses one coordinate to vary and keeps all other independent coordinates fixed.',
    'Along the slice y = 0.5, our bowl becomes x²/2 + 0.125. Differentiate this ordinary curve to obtain x. The same reasoning for a fixed x gives the other partial derivative y. These two slopes give the response to independent coordinate changes.',
    'If y actually depends on x along a path, the total change includes that motion. Only holding y fixed gives the x partial. The existence of both partials alone also does not ensure differentiability.',
    'A plate has temperature T(x, y) = x²y + 3y. At (2, 1) compare the x partial with the rate along y = x − 1 as x increases. Explain the difference.',
    'Take the partials first. The path adds one unit of y for every unit of x.',
    [
      'Holding y fixed gives Tₓ = 2xy, equal to 4 at (2, 1). The other partial is Tᵧ = x² + 3 = 7 there.',
      'Along the path, dy/dx = 1. The chain rule gives dT/dx = Tₓ + Tᵧ dy/dx = 4 + 7 = 11.',
      'Substitution gives T(x, x − 1) = x³ − x² + 3x − 3. Its derivative at 2 is also 11, confirming the extra contribution.',
    ],
  ),
  gradient: guide(
    'Choose a direction on a contour map',
    ['Direction (°)', 0, 360, 5, 30],
    (n) => {
      const a = (n * pi) / 180,
        d = 3 * Math.cos(a) + 4 * Math.sin(a)
      return frame(
        <>
          {times(6, (i) => ball(191, 144, 15 * (i + 1), 'none', '#bed8cd', 1.5))}
          {arrow(191, 144, 236, 84, teal, 4)}
          {arrow(236, 84, 236 + 67 * Math.cos(a), 84 - 67 * Math.sin(a), orange, 4)}
          {ball(236, 84, 5, ink)}
          {text(325, 65, 'Gradient (3, 4)', teal, 17, 'start')}
          {text(325, 110, 'Your direction', orange, 17, 'start')}
          {text(325, 164, round(d, 3), ink, 27, 'start')}
        </>,
        'Directional rate ≈ ' + round(d, 3),
        'The green gradient points towards steepest ascent. Turn the orange unit direction along the contour to make its dot product with the gradient nearly zero.',
      )
    },
    'The gradient arranges partial derivatives into a vector. For a differentiable surface it predicts the change for small moves. A unit direction u measures rate per unit of distance, and its dot product with the gradient gives the directional derivative.',
    'The dot product is the gradient length times the cosine of the angle between the two arrows. The largest possible value occurs when they point together. Along a smooth level curve the height stays fixed, making the gradient perpendicular to the tangent whenever the gradient is nonzero.',
    'A direction such as (3, 4) has length five. Using it directly in the dot product gives a derivative per step of that parameterisation. Divide the direction by five for a rate per unit distance.',
    'At a point where the gradient is (3, 4), find both unit directions giving an uphill rate of exactly 3. How far apart are the two directions in angular terms?',
    'One answer is (1, 0). For another solve 3u + 4v = 3 together with u² + v² = 1.',
    [
      'Substitute u = 1 − 4v/3 into the length condition. Simplification gives v(25v − 24) = 0.',
      'The possibilities are (1, 0) and (−7/25, 24/25). Both have unit length and satisfy the required dot product.',
      'Their mutual dot product is −7/25. The angle is arccos(−7/25) ≈ 106.26°. They lie symmetrically about the gradient direction.',
    ],
  ),
  'tangent-plane': guide(
    'Compare a surface with its tangent plane',
    ['Step h along x', -1, 1, 0.05, 0.8],
    (h) => {
      const x = 1 + h,
        y = 0.5,
        z = bowl(1, y)
      const plane = (a: number, b: number) => project(a, b, z + (a - 1) + 0.5 * (b - y))
      return frame(
        <>
          {surface}
          <g opacity=".78">
            {poly(
              [plane(-0.2, -0.5), plane(2, -0.5), plane(2, 1.5), plane(-0.2, 1.5), plane(-0.2, -0.5)],
              blue,
              '#cbd6ff',
              2,
            )}
          </g>
          {line(...plane(x, y), ...project(x, y, bowl(x, y)), orange, 4)}
          {ball(...plane(1, y), 5, blue, ivory)}
          {ball(...project(x, y, bowl(x, y)), 5, orange, ivory)}
        </>,
        'Plane ' + round(z + h, 4) + ' · surface ' + round(bowl(x, y), 4),
        'The blue plane touches the bowl at (1, 0.5). The actual height exceeds the linear prediction by h²/2 = ' +
          round((h * h) / 2, 5) +
          '.',
      )
    },
    'A tangent plane is the two-input version of a tangent line. It passes through a chosen point and matches both coordinate slopes there. Start with the known height and add the two predicted changes.',
    'For the bowl, expand ((x + h)² + (y + k)²)/2. The original height appears first, followed by xh + yk. These terms form the plane. The remaining error (h² + k²)/2 shrinks fourfold when the entire displacement is halved.',
    'The best local approximation can be poor over long steps. A tangent plane at one location does not update its slopes as you move. Recompute the plane when the surface bends appreciably.',
    'Approximate √(4.1² + 2.8²) by linearising distance at (4, 3). Compare with the exact value. Why does the linear estimate underestimate or equal the true distance?',
    'The gradient of distance at a nonzero point is the outward unit vector. Use its projection interpretation.',
    [
      'Distance at (4, 3) is 5 and its gradient is (4/5, 3/5). The step is (0.1, −0.2).',
      'The estimate is 5 + 0.08 − 0.12 = 4.96. The actual distance is √24.65 ≈ 4.96488.',
      'The tangent estimate equals the projection of the new position onto the original unit direction. A projection cannot exceed the full length.',
    ],
  ),
  'double-integrals': guide(
    'Stack columns over a square',
    ['Cells along each axis', 1, 9, 1, 4],
    (n) => {
      const proj = (i: number, j: number, z: number): Point => [
        260 + (186 * (i - j)) / n,
        81 + (62 * (i + j)) / n - 23 * z,
      ]
      const cells = range(n * n)
        .map((k) => [Math.floor(k / n), k % n])
        .sort(([i, j], [a, b]) => i + j - a - b)
      return frame(
        <>
          {times(cells.length, (k) => {
            const [i, j] = cells[k],
              h = ((i + 0.5) / n) ** 2 + ((j + 0.5) / n) ** 2
            const a = proj(i, j, h),
              b = proj(i + 1, j, h),
              c = proj(i + 1, j + 1, h),
              d = proj(i, j + 1, h)
            return (
              <>
                {poly([b, c, proj(i + 1, j + 1, 0), proj(i + 1, j, 0), b], teal, '#66bc9f', 1)}
                {poly([c, d, proj(i, j + 1, 0), proj(i + 1, j + 1, 0), c], teal, '#acdcca', 1)}
                {poly([a, b, c, d, a], teal, '#def1e7', 1)}
              </>
            )
          })}
        </>,
        'Midpoint sum ≈ ' + round(2 / 3 - 1 / (6 * n * n), 5) + ' · exact 2/3',
        n === 1
          ? 'One cell covers the unit square. Its centre is (½, ½), so the sample height is ½. The area is one, giving an estimated volume of ½.'
          : 'The unit square has ' +
              n * n +
              ' equal cells. Each height samples x² + y² at a cell centre. Multiply by the cell area 1/' +
              n * n +
              ' before adding.',
      )
    },
    'An ordinary integral adds thin strips. A double integral partitions a region into small patches. Multiply the sampled height on each patch by its area to form a column, then add the contributions.',
    'You can first integrate across one row and then sum those rows in the other direction. For continuous functions on a rectangle either order gives the same result. On a triangular or curved region, the inner endpoints usually depend on the outer coordinate. Sketch that region before writing bounds.',
    'An average height requires dividing the integral by the area of the domain. If the integrand is a density, multiplying by area produces mass. A signed height can also create negative contributions.',
    'A triangular sheet occupies x ≥ 0, y ≥ 0 and x + y ≤ 2. Its density is 1 + x per square unit. Find its mass and mean density. Describe the reversed order of integration.',
    'For a fixed x, y ranges from zero to 2 − x. The density is constant along that vertical strip.',
    [
      'The strip contributes (1 + x)(2 − x) dx. Integrating 2 + x − x² over [0, 2] gives 4 + 2 − 8/3 = 10/3.',
      'The triangle has area 2, so its mean density is (10/3)/2 = 5/3.',
      'For the reversed order take y from 0 to 2 and x from 0 to 2 − y. The strip contribution becomes (2 − y) + (2 − y)²/2, giving the same mass.',
    ],
  ),
  divergence: guide(
    'Add expansion to a rotating field',
    ['Radial strength a', -1.5, 1.5, 0.1, 0.5],
    (a) =>
      frame(
        <>
          {times(7, (i) =>
            times(5, (j) => {
              const x = i - 3,
                y = j - 2,
                u = 257 + 41 * x,
                v = 119 - 41 * y
              return (
                <>
                  {ball(u, v, 2.8, ink)}
                  {arrow(
                    u,
                    v,
                    u + 4.6 * (a * x - y),
                    v - 4.6 * (x + a * y),
                    a > 0 ? teal : a < 0 ? orange : blue,
                    2.4,
                  )}
                </>
              )
            }),
          )}
        </>,
        'Divergence = ' + round(2 * a),
        a === 0
          ? 'Pure rotation has zero net local outflow. The arrows can still be long.'
          : 'For F = (ax − y, x + ay) the two diagonal derivatives are both ' +
              round(a) +
              '. The field combines rotation and ' +
              (a > 0 ? 'outward expansion.' : 'inward contraction.'),
      ),
    'A vector field places an arrow at each position. To measure local outflow, put a small box around a point. Compare what leaves each face with what enters the opposite face. Sum the differences and divide by the box area in two dimensions.',
    'For a smooth planar field (P, Q), the opposing vertical faces measure the x change of P. The horizontal faces measure the y change of Q. Taking the small-box limit gives Pₓ + Qᵧ. Adding over neighbouring boxes cancels the shared boundaries and leaves the net flux through the exterior.',
    'Long arrows can transport material across a region while maintaining zero net outflow. Rotation and expansion measure different properties. A constant field has zero divergence even when its speed is high.',
    'Find the outward flux of F = (2x − y, x + 2y) through the boundary of the square [0, 3] × [0, 3]. Check it by comparing opposite edges directly.',
    'The divergence is constant. For the direct check, subtract the horizontal components at x = 3 and x = 0, then compare the vertical components.',
    [
      'The divergence is 2 + 2 = 4. Multiplication by the area 9 gives total outward flux 36.',
      'At each y the right-minus-left horizontal component is (6 − y) − (−y) = 6. Over a length of 3 this contributes 18.',
      'The top-minus-bottom vertical difference is also 6 everywhere. Its contribution is 18. Adding the two pairs gives 36.',
    ],
  ),
} satisfies ChapterGuides
