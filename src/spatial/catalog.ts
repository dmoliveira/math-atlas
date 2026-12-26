import type { View } from './camera.tsx'

function model(
  id: string,
  title: string,
  view: View,
  values: [number, number, number],
  prompt: string,
  explanation: string,
) {
  return { id, title, view, values, prompt, explanation }
}
export const models = [
  model(
    'fractions',
    'Divide the same whole',
    [22, 35],
    [1, 2, 6],
    'Look straight down. If you cut each third into six pieces, which coloured bar reaches farther?',
    'Both bars have the same length. Each extra cut increases the counts in the numerator and denominator by the same factor. The shaded ends stay aligned.',
  ),
  model(
    'measurement',
    'Slide a triangular prism',
    [32, 32],
    [-3, 0, 3],
    'Move the top vertex from one end of the base to the other. Will the prism hold more at the centre?',
    'The top triangle keeps a base of 6 and perpendicular height of 3. Its area stays 9. The prism has depth 2, so every position gives 18 cubic units. The sloping edges change length.',
  ),
  model(
    'unit-circle',
    'Lift a turn into a helix',
    [20, 28],
    [90, 180, 360],
    'Look down from above, then turn to the front. What survives a full turn in each view?',
    'The circular projection returns to (1, 0). The vertical coordinate records elapsed turns, so it advances by one. Adding height separates angles with identical sine and cosine.',
  ),
  model(
    'riemann',
    'Build a staircase under a curve',
    [27, 23],
    [2, 6, 32],
    'Look from the front. On this increasing curve, could the left-edge stairs reach above the curve?',
    'Every step takes the lowest height on its interval. Giving the rectangles unit depth turns area into volume with the same numerical value. Finer partitions leave less empty space.',
  ),
  model(
    'determinants',
    'Turn an oriented volume inside out',
    [-28, 32],
    [1.5, 0, -1.5],
    'Compare equal and opposite heights. What does the sign change tell you about the shape?',
    'The swept base flips across the blue edge. Its unsigned area is 3 times the absolute height. Unit depth preserves this volume. At zero the two base vectors lie on one line.',
  ),
  model(
    'sample-spaces',
    'Find a sum on two dice',
    [34, 48],
    [2, 7, 12],
    'View the board from above. Why does seven have more winning squares than twelve?',
    'Each numbered column fixes the first die and each numbered row fixes the second. A fixed sum follows a diagonal. Six pairs total seven but only (6, 6) totals twelve.',
  ),
  model(
    'breadth-first',
    'Climb the search layers',
    [-27, 24],
    [0, 2, 3],
    'Follow the edges to G. Why do two different routes discover it in the same round?',
    'Both E and F are two hops from A. Either route reaches G in three hops. Each shelf groups equal distances. Height records the level, independent of the drawn edge length.',
  ),
  model(
    'cost-models',
    'Count a nested loop',
    [32, 36],
    [1, 5, 9],
    'Look at the towers from the front. If you rotate a second copy and fit it against the first, what rectangle forms?',
    'The towers have heights 1 through n. Pair the first tower with the last, then the second with the next to last. Two copies fill n columns of height n + 1.',
  ),
  model(
    'least-squares',
    'Build the loss surface',
    [32, 26],
    [-1, 1, 3],
    'Trace the orange point along the blue slice. Which slope gives the lowest loss when the line passes through the sample mean?',
    'The two ground axes represent slope and the prediction at x = 3. Height adds the five squared errors. On the blue slice the prediction at x = 3 is fixed at 4. The minimum occurs at slope 1.',
  ),
  model(
    'tangent-plane',
    'Measure a tangent error',
    [28, 20],
    [1, 0.5, 0],
    'Look at the orange gap from the front. How much does it shrink when you halve the horizontal step?',
    'The blue plane touches the bowl at (1, 0.5). With a horizontal step h the exact height exceeds the plane by h²/2. Halving h reduces the gap to one quarter.',
  ),
  model(
    'double-integrals',
    'Tile a curved volume',
    [32, 29],
    [1, 4, 9],
    'Why does one tall corner column contribute less when you refine the grid, even as its sampled height grows?',
    'Each column has a footprint of 1/n². Its height is x² + y² at the cell centre and stays below 2. The sum of the shrinking contributions approaches the exact volume 2/3.',
  ),
  model(
    'hessian',
    'Bend a bowl into a saddle',
    [33, 28],
    [1, 0, -1],
    'Compare the blue and orange cross-sections. Which direction changes from rising to falling?',
    'Along the blue x axis the function is always x². Along the orange y axis it is ay². As a passes through zero that direction flattens and then bends down, creating a saddle.',
  ),
]
export type Model = (typeof models)[number]
export const getModel = (id: string) => models.find((m) => m.id === id)

export function modelLink(id: string, value?: number, view?: View) {
  return '#/model/' + id + (value === undefined ? '' : '/v=' + [value, ...(view ?? [])].join(','))
}
