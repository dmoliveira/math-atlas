// Each sentence is paired with the target state of the live lab at that cue.
export type Cue = [text: string, values: number[]]
export const films: Record<string, Cue[]> = {
  numbers: [
    [
      'Here is one whole strip, divided into four equal pieces. Three of those pieces are shaded.',
      [3, 4, 1],
    ],
    [
      'Now split each piece in two. Six of the eight smaller pieces are shaded. The length is unchanged.',
      [3, 4, 2],
    ],
    [
      'Try three subdivisions instead. Nine twelfths still covers exactly three quarters of the strip.',
      [3, 4, 3],
    ],
    [
      'What if only the denominator doubles? The pieces shrink and the original shaded amount is cut in half.',
      [3, 8, 3],
    ],
  ],
  algebra: [
    [
      'The green line climbs one unit for every step right. The orange line drops one unit.',
      [1, 1, -1, 5],
    ],
    [
      'Lower the orange intercept. At one, both lines cross the vertical axis at the same point.',
      [1, 1, -1, 1],
    ],
    [
      'Keep that common starting point and match the slopes. Now every point on one line belongs to both.',
      [1, 1, 1, 1],
    ],
    [
      'Raise just one intercept. The two lines stay the same distance apart. No input solves both equations now.',
      [1, 1, 1, 4],
    ],
  ],
  geometry: [
    [
      'Start on the far right of the unit circle. The horizontal coordinate is one and the vertical coordinate is zero.',
      [0],
    ],
    [
      'Rotate a quarter turn. Cosine falls to zero while sine rises to one. Follow the dots on the graph.',
      [90],
    ],
    ['At half a turn the dot is on the left. Cosine is negative one. Sine returns to zero.', [180]],
    [
      'One full turn brings us home. The two traces repeat, with their peaks a quarter turn apart.',
      [360],
    ],
  ],
  functions: [
    [
      'The dashed reference is the square function. Our new curve begins exactly on top of it.',
      [1, 0, 0, 0],
    ],
    [
      'Shift the input by subtracting two. The new square vanishes at two, so the vertex travels right.',
      [1, 2, 0, 0],
    ],
    ['Subtract one from every output. Every point moves down by the same amount.', [1, 2, -1, 0]],
    [
      'Change the outer multiplier from positive to negative. The curve flips about the line through its vertex. That vertex stays fixed.',
      [-1, 2, -1, 0],
    ],
  ],
  derivatives: [
    [
      'Look at the green parabola. The first point has horizontal coordinate one. The second point is two units to its right.',
      [1, 2],
    ],
    [
      'The orange secant gives the average slope between these points. As the gap shrinks, watch it swing towards the dashed tangent.',
      [1, 0.2],
    ],
    [
      'With a gap of one hundredth, the slope is two point zero one. The tangent slope is exactly two.',
      [1, 0.01],
    ],
    [
      'Approach from the left. The slopes are just below two. Both directions lead to the same derivative.',
      [1, -0.05],
    ],
  ],
  integrals: [
    [
      'Estimate the area under the curve with four rectangles. A left endpoint sample misses a wedge in every slice.',
      [4, 0, 3],
    ],
    [
      'Double the number of rectangles. The estimate is still too small, but the missing wedges are thinner.',
      [8, 0, 3],
    ],
    [
      'Switch to right endpoints. Now the rectangles reach above the curve and the estimate overshoots.',
      [8, 2, 3],
    ],
    [
      'Sample the middle instead and add more slices. The totals approach the exact area of nine.',
      [36, 1, 3],
    ],
  ],
  linear: [
    [
      'The two coloured arrows start as the unit axes. Together they frame a square of area one.',
      [1, 0, 0, 1],
    ],
    ['Double the first horizontal component. The new rectangle covers twice as much area.', [2, 0, 0, 1]],
    [
      'Shear the top edge sideways. Its height and base stay fixed, so the area remains two.',
      [2, 1, 0, 1],
    ],
    [
      'Push the top below the axis. The area passes through zero, and the negative determinant records the reversed orientation.',
      [2, 1, 0, -1],
    ],
  ],
  probability: [
    [
      'Take ten independent trials with equal chances of success and failure. The tallest bar marks five successes.',
      [10, 0.5, 5],
    ],
    ['Lower the probability of success to one fifth. The mean moves left to two.', [10, 0.2, 2]],
    [
      'Double the number of trials. The mean doubles as well. The bars spread across more possible counts.',
      [20, 0.2, 4],
    ],
    [
      'Now increase the chance of success. The highlighted count stays at four, but most of the probability moves to larger counts.',
      [20, 0.7, 4],
    ],
  ],
  logic: [
    [
      'The first switch is on and the second is off. The promise that the first implies the second is broken.',
      [1, 0, 3],
    ],
    ['Turn the second switch on. The promise holds because its conclusion is true.', [1, 1, 3]],
    ['Turn both off. With a false premise, there is no counterexample to the promise.', [0, 0, 3]],
    [
      'Switch to the expression, not P, or Q. Compare all four outputs. They match the implication in every row.',
      [0, 0, 4],
    ],
  ],
  graphs: [
    [
      'A direct edge connects A to D in one hop, but the cheapest path uses three edges. Their costs add to five.',
      [6, 2, 1, 9],
    ],
    ['Increase the middle edge cost. The best route now visits C without going through B.', [6, 2, 7, 9]],
    ['Make the upper edge cheaper. The winning route switches to A, B, then D.', [2, 2, 7, 9]],
    [
      'Lower the direct cost below four. Now the fewest hops and the lowest cost agree. They measure different things.',
      [2, 2, 7, 3],
    ],
  ],
  algorithms: [
    [
      'The orange count is the input size squared. The green count multiplies size by its base two logarithm and a constant.',
      [8, 8],
    ],
    [
      'At size sixteen the quadratic algorithm still performs fewer operations. Constants matter on small inputs.',
      [16, 8],
    ],
    ['Increase the input size to sixty four. The orange curve has passed the green one.', [64, 8]],
    [
      'Double once more. The quadratic cost quadruples. The log linear cost grows a little more than twofold.',
      [128, 8],
    ],
  ],
  numerical: [
    [
      'We want a positive number whose square is two. Begin at three and replace the curve locally by its orange tangent.',
      [3, 2, 1],
    ],
    [
      'The intercept gives our next guess. A new tangent already lands much closer to the root.',
      [3, 2, 2],
    ],
    [
      'Repeat the step. Notice how quickly the difference between the squared guess and two gets small.',
      [3, 2, 4],
    ],
    [
      'Move the starting point close to zero. The first tangent is nearly flat and sends us far away. Starting values matter.',
      [0.25, 2, 1],
    ],
  ],
  data: [
    [
      'Each blue point is an observation. The dashed orange lines are the vertical errors between predictions and observations.',
      [0.5, 1, 8],
    ],
    [
      'Increase the slope. The largest errors near the right side shrink, reducing the sum of their squares.',
      [1.1, 1, 8],
    ],
    [
      'Move the intercept. Too high a line creates errors in the opposite direction. Squaring still counts them.',
      [1.1, 3, 8],
    ],
    [
      'Move just the final observation. The best slope and intercept change. A distant observation can have substantial influence.',
      [1.1, 3, 1],
    ],
  ],
  complex: [
    [
      'A complex number is a point with horizontal and vertical components. The dashed unit circle helps us read rotations.',
      [30, 0, 1.5, 1],
    ],
    [
      'Give the blue factor an angle of sixty degrees. The product rotates from thirty degrees to ninety degrees.',
      [30, 60, 1.5, 1],
    ],
    [
      'Double the blue radius. The product radius doubles, but its angle stays fixed. The view expands to fit.',
      [30, 60, 1.5, 2],
    ],
    [
      'Turn the blue factor backwards by ninety degrees. The product follows through exactly the same angle.',
      [30, -30, 1.5, 2],
    ],
  ],
  fields: [
    [
      'This saddle curves upward in one direction. At the centre both partial derivatives vanish.',
      [0, 0, 0, 0, 26],
    ],
    [
      'Rotate a quarter turn. The same surface curves down in the perpendicular direction. Zero gradient alone cannot identify a minimum.',
      [0, 0, 0, 90, 26],
    ],
    [
      'Switch to a bowl. Its centre also has zero gradient. This time every direction away from it leads uphill.',
      [1, 0, 0, 90, 26],
    ],
    [
      'Move the orange point outward. Watch the steepest rate increase as the sides of the bowl rise.',
      [1, 1, 1, 40, 48],
    ],
  ],
  dynamics: [
    [
      'This ideal spring is released from rest. Without damping it oscillates indefinitely and keeps the same amplitude.',
      [0, 3, 0],
    ],
    [
      'Introduce light damping. Energy is lost, so the peaks shrink. The curve still crosses the equilibrium line.',
      [0.2, 3, 2],
    ],
    [
      'At critical damping the response meets our dashed reference. It returns to equilibrium without crossing it for this starting condition.',
      [1, 3, 3],
    ],
    [
      'Add still more damping. The response now approaches equilibrium more slowly, despite the greater resistance.',
      [2, 3, 3],
    ],
  ],
  signals: [
    [
      'The green curve makes three cycles in a second. We sample it ten times per second, shown by orange points.',
      [3, 10, 1],
    ],
    [
      'Raise the source to seven cycles per second. The orange samples now agree exactly with a slower, dashed three cycle curve.',
      [7, 10, 1],
    ],
    [
      'Hide that slower curve. The samples alone cannot tell which of the two waves created them. This is aliasing.',
      [7, 10, 0],
    ],
    [
      'Increase the sampling rate to twenty. Seven cycles now lie below the new limit of ten. We can separate the two tones.',
      [7, 20, 1],
    ],
  ],
  control: [
    [
      'A feedback loop aims for one. With gain one, this ideal system settles at one half, leaving a steady error.',
      [1, 0.1, 1],
    ],
    [
      'Increase the gain to four. The response gets faster and the final value rises to four fifths.',
      [4, 0.1, 1],
    ],
    [
      'Keep the same system but take larger steps in the orange numerical approximation. The estimates begin to alternate.',
      [4, 0.35, 1],
    ],
    [
      'With steps of half a second, the estimates diverge. The exact green response is still stable. The numerical method caused the problem.',
      [4, 0.5, 1],
    ],
  ],
  optimization: [
    [
      'Our starting point lies on the side of a bowl. The bowl is steeper along one axis than the other.',
      [0.2, 0, -30, 42],
    ],
    [
      'Take several small steps opposite the gradient. Notice that one coordinate shrinks more quickly.',
      [0.2, 6, -30, 42],
    ],
    [
      'Increase the step size. The path now zigzags across the valley, yet the jumps still become smaller.',
      [0.6, 6, -30, 42],
    ],
    [
      'Move past two thirds. The steep coordinate now grows in magnitude. Even this simple bowl can defeat a poor step size.',
      [0.72, 6, -30, 42],
    ],
  ],
  stochastic: [
    [
      'All the probability starts in state A. Thirty percent leaves A each step, while twenty percent of B returns.',
      [0.3, 0.2, 1, 12],
    ],
    [
      'Start entirely in B instead. The green curve approaches the same forty percent stationary share from below.',
      [0.3, 0.2, 0, 12],
    ],
    [
      'Make both switching probabilities one half. In just one step the distribution forgets where it began.',
      [0.5, 0.5, 0, 12],
    ],
    [
      'Set both probabilities to one. The state switches with certainty. A balanced stationary distribution exists, but our chosen start alternates forever.',
      [1, 1, 0, 12],
    ],
  ],
}
