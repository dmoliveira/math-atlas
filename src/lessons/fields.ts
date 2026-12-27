import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  'level-curves': {
    goal: 'Read a contour map, find the shape of a level curve and distinguish a fixed-height contour from a vertical cross-section.',
    recall: [
      'Which points on the horizontal axis satisfy x² + y² = 9?',
      'On the horizontal axis y = 0. The equation becomes x² = 9, giving (−3, 0) and (3, 0). These are opposite points on the circle of radius three.',
    ],
    concept: [
      'Hold one quantity fixed',
      'A scalar field gives one number at each point in the plane. Think of the field as height above a map. A horizontal slice at height c meets the surface where f(x, y) = c. Project that intersection down to the map to get a level curve. Every point on it has the same height.',
      'A vertical slice fixes an input, for instance y = 1, and lets the height vary as x changes. A contour map hides these heights inside labels. Compare the spacing of contours with equal height steps. Close spacing means the height changes rapidly over a short horizontal distance across the contours.',
    ],
    comparison: {
      caption: 'Contours of the bowl f(x, y) = x² + y²',
      columns: ['Height c', 'Level set', 'Distance from centre'],
      rows: [
        ['0', 'The origin', '0'],
        ['1', 'Circle of radius one', '1'],
        ['4', 'Circle of radius two', '2'],
        ['9', 'Circle of radius three', '3'],
      ],
      observation:
        'The circles grow by one unit in radius at each row, but the heights rise by one, three and five. Equal height increments would give progressively closer circles farther out.',
    },
    example: {
      title: 'Read an elliptical temperature contour',
      problem:
        'A surface has temperature T(x, y) = 16 − x² − 4y². Find the shape of the contour T = 12 and its axis crossings. Compare it with the cross-section along y = 0.',
      steps: [
        [
          'Set the temperature',
          'Substitute twelve for T and collect the squared terms. Dividing by four makes the right side one.',
          tex`x^2+4y^2=4\quad\Rightarrow\quad \tfrac{x^2}{4}+y^2=1`,
        ],
        [
          'Find the intercepts',
          'Setting y to zero gives x = ±2. Setting x to zero gives y = ±1. The curve is an ellipse centred at the origin.',
          tex`(x,y)=(\pm2,0),\ (0,\pm1)`,
        ],
        [
          'Fix an input instead',
          'Along y = 0, the temperature varies with x. The vertical cross-section is a downward-opening parabola that meets height twelve at the two horizontal intercepts.',
          tex`T(x,0)=16-x^2`,
        ],
      ],
      check:
        'The centre has temperature 16, so it lies inside the contour. At (0, 2) the reading is zero, below twelve. The contour separates the warmer interior from the cooler exterior.',
    },
    exercises: [
      [
        'Find a level',
        'At what height does the contour of f(x, y) = 2x² + y² pass through (3, −2)?',
        'Substitute both coordinates into the field.',
        [
          'The x contribution is 2 × 9 = 18 and the y contribution is four.',
          'The height is 22. The point (−3, 2) also lies on this contour.',
        ],
        22,
      ],
      [
        'Recover a contour crossing',
        'For f(x, y) = x² + 9y², find the positive y coordinate where the contour f = 45 crosses x = 3.',
        'Substitute x = 3 before solving for y.',
        [
          'The equation becomes 9 + 9y² = 45. Hence y² = 4.',
          'The positive solution is y = 2. The negative crossing is at −2.',
        ],
        2,
      ],
      [
        'Compare contour and slice',
        'For f(x, y) = x + 2y, describe the contour of height six and the cross-section along x = 2.',
        'In one calculation fix the output and in the other fix an input.',
        [
          'The contour is the line x + 2y = 6 in the input plane. All its points have the same output.',
          'The slice has height 2 + 2y as y varies with x fixed at two. It meets the contour height at y = 2.',
        ],
      ],
    ],
    connection: [
      'gradient',
      'The gradient gives the direction in which contours are crossed most rapidly. It is perpendicular to a regular level curve at the point of contact.',
    ],
  },
  partials: {
    goal: 'Differentiate a field one coordinate at a time and explain how a mixed term changes both partial derivatives.',
    recall: [
      'If c is fixed, what is the derivative of cx² + 5 with respect to x?',
      'The coefficient c remains constant, so the power rule gives 2cx. The constant five contributes zero.',
    ],
    concept: [
      'Freeze one coordinate at a time',
      'For f(x, y), the partial derivative with respect to x measures the slope of the slice obtained by holding y fixed. Compute it as a one-variable derivative. A term such as x²y contributes 2xy because the fixed y acts as a coefficient. A term involving only y contributes zero.',
      'When you switch to the y partial, x becomes the fixed quantity. The term x²y now contributes x². Evaluate at the requested point after differentiating. Substituting both coordinates first would reduce the field to a constant and erase all information about local change.',
    ],
    comparison: {
      caption: 'Contributions to the partials of x²y + 3xy + y³',
      columns: ['Term', 'With respect to x', 'With respect to y'],
      rows: [
        ['x²y', '2xy', 'x²'],
        ['3xy', '3y', '3x'],
        ['y³', '0', '3y²'],
      ],
      observation:
        'Sum each column to get the corresponding partial derivative. The two mixed terms contribute to both slopes, even though the other coordinate is held fixed in each calculation.',
    },
    example: {
      title: 'Compare two temperature directions',
      problem:
        'A plate has T(x, y) = 30 + 2x² + xy − 3y², with coordinates in metres and temperature in degrees Celsius. Find the two partial derivatives at (1, 2) and interpret their signs.',
      steps: [
        [
          'Hold y fixed',
          'The term −3y² is constant along this slice. Differentiate the x terms and substitute the point.',
          tex`T_x=4x+y,\quad T_x(1,2)=6`,
        ],
        [
          'Hold x fixed',
          'The term 2x² is now constant. The mixed term contributes x, and the last term contributes −6y.',
          tex`T_y=x-6y,\quad T_y(1,2)=-11`,
        ],
        [
          'Interpret the units',
          'At the point, a small step of 0.01 m in the positive x direction raises the temperature by about 0.06 °C. The same step in the positive y direction lowers it by about 0.11 °C.',
        ],
      ],
      check:
        'At (1, 2) the temperature is 22 °C. At (1.01, 2) it is 22.0602 °C. At (1, 2.01) it is 21.8897 °C. These small changes agree with the two rates.',
    },
    exercises: [
      [
        'Freeze the second coordinate',
        'For f(x, y) = x³y + 4y, find the x partial at (2, 3).',
        'Treat y as a coefficient and 4y as a constant.',
        ['The x partial is 3x²y.', 'At (2, 3) this is 3 × 4 × 3 = 36.'],
        36,
      ],
      [
        'Differentiate a mixed term',
        'For f(x, y) = 2xy² − x², find the y partial at (−1, 3).',
        'The derivative of y² is 2y.',
        [
          'With x fixed, the partial is 4xy. The term −x² is constant.',
          'At (−1, 3) the derivative is 4 × (−1) × 3 = −12.',
        ],
        -12,
      ],
      [
        'Explain a zero partial',
        'For f(x, y) = xy, both partial derivatives vanish at the origin. Does that mean the field is constant near the origin?',
        'Compare the values along the two axes and the line y = x.',
        [
          'Along either axis the product is zero. Along y = x it equals x², which is positive at all nearby nonzero x.',
          'The vanishing partials describe first-order change at one point. They allow higher-order changes nearby.',
        ],
      ],
    ],
    connection: [
      'tangent-plane',
      'The two partials give slopes along the coordinate axes. Together they determine the linear part of a differentiable surface near the selected point.',
    ],
  },
  gradient: {
    goal: 'Calculate a gradient, project it onto a unit direction and find directions of greatest increase and no first-order change.',
    recall: [
      'What is the unit vector in the direction (3, 4)?',
      'The vector has length five, so divide both components by five. The result (3/5, 4/5) has squared length 9/25 + 16/25 = 1.',
    ],
    concept: [
      'Measure a rate along a direction',
      'The gradient collects the partial derivatives into a vector. For a small displacement in the unit direction u, the first-order rate is the dot product of the gradient with u. Unit length matters because this rate is measured per unit of distance travelled.',
      'The dot product equals the length of the gradient times the cosine of the angle between it and u. The maximum occurs when the two point the same way. A perpendicular direction gives zero first-order change. If the gradient itself is zero, every directional derivative of a differentiable field vanishes at that point.',
    ],
    comparison: {
      caption: 'Directional rates for a gradient of (4, 3)',
      columns: ['Direction', 'Unit vector', 'Rate'],
      rows: [
        ['Steepest ascent', '(4/5, 3/5)', '5'],
        ['Across the slope', '(−3/5, 4/5)', '0'],
        ['Steepest descent', '(−4/5, −3/5)', '−5'],
      ],
      observation:
        'The three directions all have length one. The cosine of the angle with the gradient changes from one to zero to minus one.',
    },
    example: {
      title: 'Choose a route across a hillside',
      problem:
        'A hill has height h(x, y) = 10 − x² − 2y². At (1, 1), find the fastest uphill direction and the rate of height change when walking northeast along (1, 1).',
      steps: [
        [
          'Find the gradient',
          'The partial derivatives are −2x and −4y. Evaluate them at the given point.',
          tex`\nabla h(1,1)=(-2,-4)`,
        ],
        [
          'Normalise for the uphill direction',
          'The gradient length is √20. Divide both components by that length to get the unit direction of steepest ascent.',
          tex`u_{\max}=(-1,-2)/\sqrt5`,
        ],
        [
          'Project onto the walking direction',
          'Northeast has unit vector (1, 1)/√2. Its dot product with the gradient gives a negative rate.',
          tex`D_u h=\frac{-2-4}{\sqrt2}=-3\sqrt2`,
        ],
      ],
      check:
        'Northeast increases both positive coordinates, lowering the height. The rate has magnitude about 4.24, less than the steepest rate √20 ≈ 4.47.',
    },
    exercises: [
      [
        'Find the steepest rate',
        'At a point the gradient is (−8, 6). What is the greatest rate of increase per unit distance?',
        'Find the length of the gradient.',
        [
          'The squared length is 64 + 36 = 100.',
          'The maximum rate is ten. It occurs along the unit direction (−0.8, 0.6).',
        ],
        10,
      ],
      [
        'Project a gradient',
        'For f(x, y) = 3x² + y², find the directional derivative at (1, 2) in the direction (3, 4).',
        'Evaluate the gradient, then normalise the direction.',
        [
          'The gradient is (6x, 2y), which gives (6, 4). The unit direction is (3/5, 4/5).',
          'The dot product is (18 + 16)/5 = 34/5, or 6.8.',
        ],
        6.8,
      ],
      [
        'Follow a contour',
        'At a point on a smooth level curve, the gradient is (2, −1). Give a unit tangent direction and explain why it works.',
        'Choose a perpendicular vector and divide by its length.',
        [
          'The vector (1, 2) has dot product 2 − 2 = 0 with the gradient. Its length is √5.',
          'Both (1, 2)/√5 and its opposite are unit tangent directions. A first-order step along either leaves the field unchanged to first order.',
        ],
      ],
    ],
    connection: [
      'descent',
      'Gradient descent chooses the opposite of the gradient to lower an objective. A step-size rule controls how far to move before recomputing the direction.',
    ],
  },
  'tangent-plane': {
    goal: 'Build a tangent plane from a point and two partial derivatives, estimate nearby values and check the size of the omitted terms.',
    recall: [
      'For a line of slope three passing through (2, 7), what is the height at x = 2.1?',
      'The input change is 0.1. The corresponding height change is 3 × 0.1 = 0.3. Add it to seven to get 7.3.',
    ],
    concept: [
      'Replace a surface by its local linear model',
      'At a differentiable point (a, b), the tangent plane has the same height and the same two coordinate slopes as the surface. For nearby inputs, use displacements h = x − a and k = y − b. The estimate is the known height plus the x slope times h and the y slope times k.',
      'For a quadratic surface, expansion displays the terms the plane omits. In f(x, y) = x² + y² the error is h² + k². The plane lies below the curved surface, and halving both displacements divides the error by four. Other surfaces can have errors of either sign.',
    ],
    comparison: {
      caption: 'Approximate x² + y² near (1, 1) along equal steps',
      columns: ['Steps (h, k)', 'Plane estimate', 'Exact value'],
      rows: [
        ['(0.2, 0.2)', '2.8', '2.88'],
        ['(0.1, 0.1)', '2.4', '2.42'],
        ['(0.05, 0.05)', '2.2', '2.205'],
      ],
      observation:
        'The errors are 0.08, 0.02 and 0.005. The first-order estimate improves faster than the step size shrinks.',
    },
    example: {
      title: 'Estimate a changing fluid volume',
      problem:
        'A rectangular tank has fixed width three metres, variable length x and water depth y. Its volume is V = 3xy. A reading changes from (4, 2) to (4.1, 1.95). Approximate the new volume and quantify the error.',
      steps: [
        [
          'Evaluate the starting point',
          'The starting volume is 24 cubic metres. Differentiating with respect to length and depth gives slopes of six and twelve at this point.',
          tex`V_x=3y=6,\quad V_y=3x=12`,
        ],
        [
          'Add the first-order changes',
          'The length rises by 0.1 and depth falls by 0.05. Their first-order volume changes are equal in magnitude and opposite in sign.',
          tex`L=24+6(0.1)+12(-0.05)=24`,
        ],
        [
          'Find the omitted term',
          'The product of the two displacements contributes a second-order correction. The exact volume is slightly smaller.',
          tex`3(0.1)(-0.05)=-0.015`,
        ],
      ],
      check:
        'Multiplying 3 × 4.1 × 1.95 gives 23.985 m³. The tangent plane overestimates by 0.015 m³. The first-order changes cancel, leaving the mixed term as the entire change.',
    },
    exercises: [
      [
        'Use an anchor point',
        'At (2, 1) a field has value seven and gradient (3, −2). Estimate the value at (2.1, 1.2) using the tangent plane.',
        'The coordinate changes are 0.1 and 0.2.',
        [
          'The linear change is 3 × 0.1 − 2 × 0.2 = −0.1.',
          'Add the change to the anchor value to get 6.9.',
        ],
        6.9,
      ],
      [
        'Find the omitted area',
        'For f(x, y) = x² + y², use the tangent plane at (0, 0) to estimate f(0.3, 0.4). How much does the estimate fall short?',
        'The gradient at the origin is zero.',
        [
          'The plane has constant height zero. The exact value at the new point is 0.3² + 0.4².',
          'The difference is 0.09 + 0.16 = 0.25.',
        ],
        0.25,
      ],
      [
        'Explain exactness',
        'Why does the tangent-plane approximation for f(x, y) = 2x − 3y + 5 give the exact value at every point?',
        'Expand the value at (a + h, b + k).',
        [
          'Expansion gives 2a − 3b + 5 + 2h − 3k. The first three terms form the anchor height.',
          'The remaining terms are exactly the increments from the two partial derivatives. There are no higher powers of h or k to omit.',
        ],
      ],
    ],
    connection: [
      'taylor',
      'A tangent plane is a first-degree Taylor approximation in two variables. Higher-order terms can account for the curvature that the plane omits.',
    ],
  },
  'double-integrals': {
    goal: 'Set up a double integral over a rectangle or triangle, combine slice totals and interpret the result as a volume, mass or mean.',
    recall: [
      'A rectangular sheet has area six square metres and uniform density two kilograms per square metre. How much does it weigh in kilograms?',
      'Multiply the density by the area. The square metres cancel and the mass is twelve kilograms.',
    ],
    concept: [
      'Build a total from thin slices',
      'If density varies, divide the sheet into small rectangular patches and multiply each area by a local density. Adding the products gives an approximation to mass. A double integral is the limit of these sums. For a continuous field, integrating along slices and then across them gives the same result.',
      'On a triangular region, the length of a slice changes with its position. Draw the region and choose a direction. For each fixed outer coordinate, identify where the inner coordinate enters and leaves the region. Keep the outer variable fixed during the first integral.',
    ],
    comparison: {
      caption: 'Vertical slices of the triangle x ≥ 0, y ≥ 0, x + y ≤ 4',
      columns: ['Fixed x', 'Allowed y', 'Slice length'],
      rows: [
        ['0', '0 to 4', '4'],
        ['1', '0 to 3', '3'],
        ['3', '0 to 1', '1'],
        ['4', '0 to 0', '0'],
      ],
      observation:
        'Every vertical slice starts at zero and ends at 4 − x. The outside integral must run from x = 0 to x = 4.',
    },
    example: {
      title: 'Find the mass of a triangular plate',
      problem:
        'A plate occupies x ≥ 0, y ≥ 0 and x + y ≤ 3. Its density is 2 + y kilograms per square metre, with x and y in metres. Find total mass and average density.',
      steps: [
        [
          'Choose horizontal slices',
          'For fixed y, x runs from zero to 3 − y. The density is constant along that slice. Multiply by its length to get mass per unit of slice height.',
          tex`\int_0^{3-y}(2+y)\,dx=(2+y)(3-y)`,
        ],
        [
          'Integrate in y',
          'The slice total expands to 6 + y − y². Evaluate its antiderivative between zero and three.',
          tex`\int_0^3(6+y-y^2)\,dy=18+\tfrac92-9=13.5`,
        ],
        [
          'Divide by the region’s area',
          'The triangle has base three and height three. The average density is the mass divided by its area.',
          tex`13.5/(9/2)=3\ \mathrm{kg/m^2}`,
        ],
      ],
      check:
        'The average lies between the smallest density two and the largest five. A uniform sheet of density three on this triangle would also have mass 13.5 kg.',
    },
    exercises: [
      [
        'Integrate a constant',
        'Find the integral of the constant field 5 over the rectangle 0 ≤ x ≤ 2 and 0 ≤ y ≤ 3.',
        'Multiply the constant by the rectangular area.',
        [
          'The rectangle has area 2 × 3 = 6. Each unit of area contributes five.',
          'The integral is 5 × 6 = 30.',
        ],
        30,
      ],
      [
        'Integrate a variable height',
        'Find the integral of f(x, y) = 2x over 0 ≤ x ≤ 3 and 0 ≤ y ≤ 2.',
        'The field is constant along each vertical slice.',
        [
          'The integral over y gives 2x × 2 = 4x.',
          'Integrating 4x from zero to three gives 2 × 3² = 18.',
        ],
        18,
      ],
      [
        'Reverse the order',
        'Describe both orders of integration over the triangle with vertices (0, 0), (2, 0) and (0, 4).',
        'The sloping edge has equation y = 4 − 2x. Solve it for x as well.',
        [
          'For vertical slices, integrate y from zero to 4 − 2x, then x from zero to two.',
          'For horizontal slices, integrate x from zero to 2 − y/2, then y from zero to four. Both descriptions cover the same triangle.',
        ],
      ],
    ],
    connection: [
      'riemann',
      'Each small patch plays the role of a rectangle in a one-dimensional sum. Its area replaces the width of the interval as the weight of a sampled value.',
    ],
  },
  divergence: {
    goal: 'Compute the divergence and scalar curl of a smooth planar field and relate each to a different measurement around a small region.',
    recall: [
      'For P(x, y) = 2x − y, what are its partial derivatives with respect to x and y?',
      'With y fixed, the x slope is two. With x fixed, the y slope is −1. The derivatives measure different changes in the same component.',
    ],
    concept: [
      'Look across the edges and along them',
      'Write a planar vector field as F = (P, Q), with horizontal component P and vertical component Q. Divergence adds the x derivative of P to the y derivative of Q. These are the rates at which outward flow changes across opposite sides of a small rectangle.',
      'Scalar curl compares the y derivative of P with the x derivative of Q. With counterclockwise circulation positive, the formula is Qₓ − Pᵧ. This measures tangential flow around the boundary per unit area in the small-region limit. A field can expand locally, rotate locally, do both or do neither.',
    ],
    comparison: {
      caption: 'Three fields and their local rates',
      columns: ['Field (P, Q)', 'Divergence', 'Scalar curl'],
      rows: [
        ['(x, y)', '2', '0'],
        ['(−y, x)', '0', '2'],
        ['(2x − y, x + 2y)', '4', '2'],
      ],
      observation:
        'The first field points radially outwards. The second circulates around the origin. Adding their contributions with the given coefficients produces both expansion and circulation.',
    },
    example: {
      title: 'Check flux and circulation on a rectangle',
      problem:
        'Let F(x, y) = (3x + y, 2x − y). Find its divergence and scalar curl. Use them to predict the outward flux and counterclockwise circulation around a rectangle of width two and height three.',
      steps: [
        [
          'Differentiate the components',
          'The horizontal component has x derivative three and y derivative one. The vertical component has x derivative two and y derivative −1.',
          tex`\operatorname{div}F=3-1=2,\quad \operatorname{curl}F=2-1=1`,
        ],
        [
          'Use the area',
          'The derivatives are constant. The planar flux and circulation forms of Green’s theorem multiply the respective rates by the area, six.',
          tex`\text{flux}=2(6)=12,\quad\text{circulation}=1(6)=6`,
        ],
        [
          'Compare opposite sides',
          'Across the vertical sides, the horizontal component changes by six, contributing 18 to flux. Across the horizontal sides, the vertical component changes by −3, contributing −6.',
          tex`18-6=12`,
        ],
      ],
      check:
        'For circulation, upward flow along the right side exceeds that along the left by four, contributing 12. Rightward flow along the top exceeds the bottom by three, contributing −6 because the top is traversed leftward. The total is six.',
    },
    exercises: [
      [
        'Compute divergence',
        'Find the divergence of F(x, y) = (x² + y, 3y) at (2, 1).',
        'Use the x derivative of the first component and the y derivative of the second.',
        [
          'The first derivative is 2x and the second is three.',
          'At x = 2 their sum is four plus three, giving seven.',
        ],
        7,
      ],
      [
        'Compute scalar curl',
        'For F(x, y) = (4y, −2x), find the counterclockwise scalar curl.',
        'Subtract the y derivative of P from the x derivative of Q.',
        [
          'The x derivative of Q is −2. The y derivative of P is four.',
          'The scalar curl is −2 − 4 = −6. The sign indicates clockwise circulation.',
        ],
        -6,
      ],
      [
        'Interpret a zero',
        'A student claims that zero divergence means every velocity vanishes. Give a counterexample and describe what zero divergence measures.',
        'Consider a constant horizontal flow.',
        [
          'Take F = (3, 0). Every point has the same nonzero horizontal velocity, and both derivatives in the divergence are zero.',
          'As much flow enters a small rectangle on the left as leaves on the right. The net outward flow per unit area is zero.',
        ],
      ],
    ],
    connection: [
      'double-integrals',
      'Integrating divergence over a region adds local contributions to net outward flow. For smooth planar fields, Green’s theorem relates that total to flux across the boundary.',
    ],
  },
} satisfies ChapterText
