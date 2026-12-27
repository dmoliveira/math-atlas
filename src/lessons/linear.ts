import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  vectors: {
    goal: 'Represent a displacement by its components, combine movements and turn a direction into a unit vector.',
    recall: [
      'How far is the point (3, 4) from the origin?',
      'The two perpendicular legs are three and four. The square of the distance is 9 + 16 = 25, giving length five.',
    ],
    concept: [
      'Separate direction from length',
      'A point tells you a location. A displacement tells you how to get from one location to another. Subtract the starting coordinates from the finishing coordinates to obtain the components of the displacement. You can move the same arrow anywhere on the page without changing its components.',
      'The length of a vector is the square root of the sum of the squares of its components. When the vector is nonzero, divide each component by that length. The resulting unit vector points in the same direction and has length one. Multiply it by a desired travel distance to get a new displacement.',
    ],
    comparison: {
      caption: 'Three multiples of the vector (3, 4)',
      columns: ['Scalar', 'New components', 'Length'],
      rows: [
        ['2', '(6, 8)', '10'],
        ['1/5', '(3/5, 4/5)', '1'],
        ['−1', '(−3, −4)', '5'],
      ],
      observation:
        'The length scales by the absolute value of the scalar. A negative scalar reverses direction. The zero vector has no direction to normalise.',
    },
    example: {
      title: 'Aim a drone at a waypoint',
      problem:
        'A drone is at (−1, 2, 3) metres and its next waypoint is (3, 5, 15). It flies four metres per second towards the waypoint. Find its velocity vector and the travel time.',
      steps: [
        [
          'Subtract positions',
          'Take the destination minus the start in each coordinate. The vector points along the flight path.',
          tex`d=(4,3,12)`,
        ],
        [
          'Find the length',
          'The horizontal changes produce a distance of five. Combining that with the vertical change of twelve gives thirteen metres.',
          tex`\|d\|=\sqrt{4^2+3^2+12^2}=13`,
        ],
        [
          'Set the speed',
          'Divide all components by thirteen for a unit vector, then multiply by the speed. The time is distance divided by speed.',
          tex`v=\tfrac4{13}(4,3,12),\quad T=13/4`,
        ],
      ],
      check:
        'The velocity has length four metres per second. Multiplying it by 3.25 seconds returns the displacement (4, 3, 12). Adding this to the start produces the waypoint.',
    },
    exercises: [
      [
        'Find the length',
        'What is the length of the vector (2, −6, 3)?',
        'Square the signed components individually.',
        [
          'The squares are 4, 36 and 9. Their sum is 49.',
          'The vector length is the positive square root, seven.',
        ],
        7,
      ],
      [
        'Combine two movements',
        'A robot moves by (−1, 4) metres, then by (4, 0) metres. Find its straight-line distance from the start in metres.',
        'Add components before taking the length.',
        [
          'The total displacement is (−1 + 4, 4 + 0) = (3, 4).',
          'Its length is √(9 + 16) = 5 m. The two legs of the journey have a greater combined length.',
        ],
        5,
      ],
      [
        'Explain a cancellation',
        'A robot travels halfway around a square of side three and then completes the circuit. Compare its displacement and distance travelled.',
        'Record the signed changes on each of the four sides.',
        [
          'The movements can be written (3, 0), (0, 3), (−3, 0), (0, −3). Adding gives the zero vector.',
          'The robot has travelled 12 units. The length of the displacement is zero because the start and end coincide.',
        ],
      ],
    ],
    connection: [
      'dot-product',
      'A unit vector gives you a direction to measure along. The dot product tells you how much of another displacement lies in that direction.',
    ],
  },
  'dot-product': {
    goal: 'Compute a dot product, extract the component along a direction and check that the remaining vector is perpendicular.',
    recall: [
      'What is the product of 3 and −2 added to the product of 4 and 5?',
      'The two products are −6 and 20. Their sum is 14. Matching coordinates and adding their products gives a dot product.',
    ],
    concept: [
      'A signed length along a line',
      'Imagine looking straight down onto a line with a chosen positive direction. The shadow of a vector on that line has a signed length. If e is a unit vector in the chosen direction, that signed length is v · e. It is negative when the projection points opposite to e.',
      'For a direction vector u of arbitrary nonzero length, write the projection as cu. The remainder v − cu must be perpendicular to u. Taking its dot product with u gives v · u − c(u · u) = 0. Solve for c by dividing by the squared length of u.',
    ],
    comparison: {
      caption: 'Project vectors onto the direction (3, 4)',
      columns: ['Vector v', 'Dot product with (3, 4)', 'Signed length along the line'],
      rows: [
        ['(3, 4)', '25', '5'],
        ['(4, −3)', '0', '0'],
        ['(−2, −1)', '−10', '−2'],
      ],
      observation:
        'The direction vector has length five. Divide each dot product by five for a signed length, or by 25 for the coefficient multiplying (3, 4).',
    },
    example: {
      title: 'Split a wind into two components',
      problem:
        'A wind has velocity v = (6, 2) m/s. A runway follows the direction u = (2, 1). Find the velocity along the runway and the sideways component.',
      steps: [
        [
          'Find the projection coefficient',
          'The dot product is fourteen. The squared length of the direction vector is five.',
          tex`c=\frac{v\cdot u}{u\cdot u}=\frac{14}{5}`,
        ],
        [
          'Build the along-runway vector',
          'Multiply the direction by the coefficient. This vector has the same units as the original wind velocity.',
          tex`p=\tfrac{14}{5}(2,1)=(5.6,2.8)`,
        ],
        [
          'Subtract to get the sideways component',
          'Remove the along-runway velocity. The leftover component points across the runway.',
          tex`v-p=(0.4,-0.8)`,
        ],
      ],
      check:
        'The sideways component has dot product 0.4 × 2 − 0.8 × 1 = 0 with the runway. Adding the two velocity components recovers (6, 2).',
    },
    exercises: [
      [
        'Multiply matching coordinates',
        'Compute the dot product of (2, −3, 4) and (5, 2, −1).',
        'Keep the signs of all three products.',
        [
          'The products are 10, −6 and −4.',
          'They sum to zero. Both vectors are nonzero, so they are perpendicular.',
        ],
        0,
      ],
      [
        'Measure a signed component',
        'Find the signed length of (4, 3) along the direction (−3, −4).',
        'Divide the dot product by the length of the direction vector.',
        [
          'The dot product is −12 − 12 = −24. The direction has length five.',
          'The signed length is −24/5 = −4.8. Its magnitude is below the original length of five.',
        ],
        -4.8,
      ],
      [
        'Test a projection',
        'A student projects v = (2, 3) onto u = (1, 1) and obtains (5, 5). What condition does this violate? Find the correct projection.',
        'Subtract the proposed projection and test perpendicularity.',
        [
          'The leftover vector (−3, −2) has dot product −5 with u. A correct remainder must be perpendicular to u.',
          'Divide v · u = 5 by u · u = 2 to get the coefficient 2.5. The projection (2.5, 2.5) leaves (−0.5, 0.5), which is perpendicular.',
        ],
      ],
    ],
    connection: [
      'least-squares',
      'A least-squares fit is a projection onto a set of possible predictions. The leftover errors have zero dot product with the fitted directions.',
    ],
  },
  'matrix-products': {
    goal: 'Compute a matrix action from its columns, compose two linear maps and check the order of multiplication.',
    recall: [
      'If a map sends the first coordinate direction to (2, 1) and the second to (0, 3), where should it send their sum if it is linear?',
      'A linear map preserves sums. Add (2, 1) and (0, 3) to obtain (2, 4). The input is (1, 1).',
    ],
    concept: [
      'Read each column as an image',
      'The input (x, y) is x copies of (1, 0) plus y copies of (0, 1). A linear map acts on the two coordinate directions separately and preserves the combination. The image of the first direction is column one of the matrix. Column two gives the image of the second direction.',
      'To compose maps, follow a vector through them. If A acts first and B acts second, the final vector is B(Ax). Write BA for the combined matrix. You can calculate its columns by applying B to each column of A. This also explains why the inner dimensions must agree.',
    ],
    comparison: {
      caption: 'A map with columns (1, 2) and (−1, 1)',
      columns: ['Input', 'Column combination', 'Output'],
      rows: [
        ['(1, 0)', 'First column', '(1, 2)'],
        ['(0, 1)', 'Second column', '(−1, 1)'],
        ['(3, 2)', '3(1, 2) + 2(−1, 1)', '(1, 8)'],
      ],
      observation:
        'The first output coordinate is x − y. The second is 2x + y. These expressions are exactly what you get by taking dot products with the two rows.',
    },
    example: {
      title: 'Scale an image and then shear it',
      problem:
        'A drawing is stretched vertically by three. A second operation adds the current vertical coordinate to the horizontal one. Find the combined matrix and the image of (2, 1).',
      steps: [
        [
          'Apply the stretch',
          'The input (x, y) becomes (x, 3y). The horizontal basis vector stays fixed and the vertical basis vector is tripled.',
          tex`S=\begin{pmatrix}1&0\\0&3\end{pmatrix}`,
        ],
        [
          'Apply the shear',
          'The shear maps (a, b) to (a + b, b). Applied to the stretched basis vectors, it gives (1, 0) and (3, 3).',
          tex`HS=\begin{pmatrix}1&3\\0&3\end{pmatrix}`,
        ],
        [
          'Use the combined map',
          'Multiply the first column by two and the second by one. The final coordinates are five and three.',
          tex`HS\binom21=\binom53`,
        ],
      ],
      check:
        'The two operations separately send (2, 1) to (2, 3) and then to (5, 3). In the opposite order the result is (3, 3), so the order matters.',
    },
    exercises: [
      [
        'Read one row',
        'A matrix has rows (4, −1) and (2, 3). What is the second output coordinate for input (−2, 5)?',
        'Only the second row contributes to the requested coordinate.',
        [
          'The second output is 2 times the first input plus 3 times the second input.',
          'Calculate 2(−2) + 3(5) = −4 + 15 = 11.',
        ],
        11,
      ],
      [
        'Compose two maps',
        'First map (x, y) to (x + y, y), then map (a, b) to (a, b − a). What is the second coordinate of the final image of (3, 4)?',
        'Write the intermediate pair before applying the second rule.',
        [
          'The first map sends (3, 4) to (7, 4).',
          'The second sends that pair to (7, 4 − 7) = (7, −3). The second coordinate is −3.',
        ],
        -3,
      ],
      [
        'Check dimensions',
        'A maps two coordinates to three and B maps three coordinates to four. Give the dimensions of A, B and BA, and explain why AB is impossible.',
        'Count rows by outputs and columns by inputs.',
        [
          'A has size 3 × 2 and B has size 4 × 3. BA has size 4 × 2 because it maps two inputs to four outputs.',
          'AB would feed four outputs into a map expecting two inputs. The inner dimensions of (3 × 2)(4 × 3) disagree.',
        ],
      ],
    ],
    connection: [
      'determinants',
      'The matrix columns are the two sides of the transformed unit square. Their signed area gives the determinant and tells you whether the transformation collapses the plane.',
    ],
  },
  determinants: {
    goal: 'Interpret a two-dimensional determinant as a signed area factor and identify when a transformation loses information.',
    recall: [
      'A rectangle has side lengths four and three. What happens to its area if only the first length doubles?',
      'The area grows from 12 to 24. One direction has stretched by two, while the other has kept its length.',
    ],
    concept: [
      'Measure area and orientation together',
      'A linear map sends the unit square to a parallelogram whose sides are the two columns of the matrix. For columns (a, c) and (b, d), the signed area is ad − bc. The absolute value counts area. The sign records whether the ordered sides still turn in the same sense.',
      'A shear that adds a multiple of one column to another leaves the parallelogram’s base and height unchanged. This is a useful check on the formula. If the columns lie on a common line, the shape has zero height. Different input points can then produce the same output, so an inverse cannot recover them.',
    ],
    comparison: {
      caption: 'Images of a unit square',
      columns: ['Columns in order', 'Determinant', 'Effect on area'],
      rows: [
        ['(2, 0), (1, 3)', '6', 'Sixfold expansion'],
        ['(1, 3), (2, 0)', '−6', 'Same area, reversed orientation'],
        ['(2, 0), (4, 0)', '0', 'Collapse to a line'],
      ],
      observation:
        'Swapping the order changes the sign and preserves the absolute area. Parallel columns produce a shape with no interior.',
    },
    example: {
      title: 'Recover a scale from an image',
      problem:
        'A map sends (x, y) to (3x + y, 2x − y). A triangular marker appears with area 30 square units. Find its original area and determine whether its orientation changed.',
      steps: [
        [
          'Identify the columns',
          'The first coordinate direction maps to (3, 2), the second to (1, −1). Take the signed area in that order.',
          tex`A=\begin{pmatrix}3&1\\2&-1\end{pmatrix}`,
        ],
        [
          'Calculate the determinant',
          'The diagonal products are −3 and 2. Their difference is negative, so the marker’s orientation reverses.',
          tex`\det A=3(-1)-1(2)=-5`,
        ],
        [
          'Undo the area scaling',
          'The image area is five times the original area. Divide by the magnitude of the determinant.',
          tex`A_{\mathrm{original}}=30/5=6`,
        ],
      ],
      check:
        'A triangle with legs four and three has area six. The transformed legs are (12, 8) and (3, −3). Their signed parallelogram area is −60, so the triangle has area 30.',
    },
    exercises: [
      [
        'Calculate the signed factor',
        'Find the determinant of a matrix with rows (5, 2) and (3, −1).',
        'Subtract the second diagonal product from the first.',
        [
          'The first product is 5 × (−1) = −5. The second is 2 × 3 = 6.',
          'The determinant is −11. Areas scale by eleven and orientation reverses.',
        ],
        -11,
      ],
      [
        'Find a collapse',
        'A matrix has columns (3, 2) and (k, 4). For what value of k does it collapse the plane onto a line?',
        'Set the determinant to zero.',
        [
          'The signed area is 3 × 4 − 2k = 12 − 2k.',
          'Setting it to zero gives k = 6. The second column is then twice the first.',
        ],
        6,
      ],
      [
        'Explain a shear',
        'Show why the map (x, y) ↦ (x + 4y, y) preserves area even though some lengths change.',
        'Track the unit square’s base and perpendicular height.',
        [
          'The sides become (1, 0) and (4, 1). Their parallelogram still has base one and height one.',
          'Its determinant is one, so every area is preserved. The second side now has length √17, showing that area preservation allows stretches in particular directions.',
        ],
      ],
    ],
    connection: [
      'matrix-products',
      'Composing two maps multiplies their area factors. This lets you predict the area change of a sequence before calculating the full matrix product.',
    ],
  },
  elimination: {
    goal: 'Reduce a linear system with reversible row operations, identify its pivots and describe free variables or contradictions.',
    recall: [
      'If x + y = 7 and x − y = 1, what does adding the equations reveal?',
      'The y terms cancel. The sum is 2x = 8, giving x = 4. The first equation then gives y = 3.',
    ],
    concept: [
      'Preserve the solution set',
      'Write one row per equation, with the right-hand side in an extra column. A pivot is a leading nonzero coefficient used to eliminate entries beneath it. When you subtract a multiple of a pivot row from another row, apply the operation to the right-hand side too.',
      'After elimination, read each row as an equation. A row of zeros on the left with a nonzero constant on the right contradicts itself. Otherwise count the pivots in the coefficient columns. A variable without a pivot can be chosen freely, after which the pivot equations determine the other variables.',
    ],
    comparison: {
      caption: 'Three possible reduced systems in x and y',
      columns: ['Reduced equations', 'Rank', 'Solution set'],
      rows: [
        ['x = 2 and y = 3', '2', 'One point'],
        ['x + y = 5 and 0 = 0', '1', 'One free variable'],
        ['x + y = 5 and 0 = 1', '1', 'No solution'],
      ],
      observation:
        'The last two coefficient matrices have rank one. Their right-hand sides distinguish a free choice from a contradiction.',
    },
    example: {
      title: 'Recover three unknown sensor offsets',
      problem:
        'Find x, y and z from x + y + z = 6, 2x + y + 3z = 13 and x − y + z = 2. Show which operations isolate the variables.',
      steps: [
        [
          'Eliminate x from the lower rows',
          'Subtract twice the first row from the second. Subtract the first row from the third.',
          tex`-y+z=1,\quad -2y=-4`,
        ],
        [
          'Choose the next pivot',
          'Swap the two lower rows so that −2y = −4 comes first. Divide it by −2 to obtain y = 2. Substitute this into −y + z = 1 to isolate z.',
          tex`-2+z=1\quad\Rightarrow\quad z=3`,
        ],
        [
          'Recover the first variable',
          'The pivot equations now determine y and z. Use the original first row to recover x. All three variables are determined.',
          tex`x=6-2-3=1`,
        ],
      ],
      check:
        'The second equation gives 2 + 2 + 9 = 13 and the third gives 1 − 2 + 3 = 2. The first gives six. All three observations agree with (1, 2, 3).',
    },
    exercises: [
      [
        'Eliminate a variable',
        'Find x if 2x + 3y = 13 and 4x − y = 5.',
        'Multiply the second equation by three and add the first.',
        [
          'Adding 12x − 3y = 15 to the first equation gives 14x = 28.',
          'Thus x = 2. The second equation gives y = 3, and the first yields 4 + 9 = 13.',
        ],
        2,
      ],
      [
        'Count free variables',
        'A consistent linear system has five unknowns and three pivot columns. How many variables can be chosen freely?',
        'Count the columns that lack a pivot.',
        [
          'A pivot fixes its variable once the free variables are chosen. Three pivots account for three of the five unknowns.',
          'The remaining two can be chosen freely. Consistency ensures that a solution exists for each such choice.',
        ],
        2,
      ],
      [
        'Diagnose inconsistent data',
        'The equations are x + 2y = 7 and 3x + 6y = 22. Reduce them and explain why changing the choice of pivot cannot produce a solution.',
        'Subtract three copies of the first equation from the second.',
        [
          'The left side disappears and the right side becomes 22 − 21 = 1. The reduced row says 0 = 1.',
          'Every allowed row operation can be reversed. A different pivot cannot change the solution set of the original contradictory equations.',
        ],
      ],
    ],
    connection: [
      'errors',
      'Elimination can magnify errors if a pivot is tiny. Conditioning measures how much a small change in the recorded inputs can alter the solution.',
    ],
  },
  eigenvectors: {
    goal: 'Find invariant directions of a linear map, interpret the corresponding eigenvalues and predict repeated applications.',
    recall: [
      'A map sends (2, −1) to (−6, 3). How do the two vectors compare?',
      'Both components were multiplied by −3. The new vector lies on the same line, with reversed direction and triple the length.',
    ],
    concept: [
      'Find a direction that survives the map',
      'Most vectors turn as a matrix acts on them. An eigenvector is a nonzero vector v whose image is λv for one number λ. The line through v is preserved. If λ is zero the vector collapses to the origin, and if λ is negative its direction reverses.',
      'To find λ, move λv to the left of the equation Av = λv. The resulting homogeneous system has a nonzero solution only when the matrix A − λI is singular. Set its determinant to zero. For each root, solve the corresponding system for a nonzero direction.',
    ],
    comparison: {
      caption: 'Repeated multiplication along an eigenvector',
      columns: ['Eigenvalue', 'Factor after three steps', 'Long-term behaviour'],
      rows: [
        ['2', '8', 'Growth'],
        ['−1', '−1', 'Alternating direction'],
        ['1/2', '1/8', 'Shrinkage'],
      ],
      observation:
        'The multiplier after n steps is λⁿ. Applying the map repeatedly preserves the eigenvector line, even when the sign alternates.',
    },
    example: {
      title: 'Separate two modes of a coupled system',
      problem:
        'A map sends (x, y) to (3x + y, x + 3y). Find its two eigenvector directions and predict the result of applying the map twice to (3, 1).',
      steps: [
        [
          'Find the eigenvalues',
          'The determinant of A − λI is the square of 3 − λ minus one. It vanishes at λ = 4 and λ = 2.',
          tex`(3-\lambda)^2-1=0`,
        ],
        [
          'Read the two directions',
          'For λ = 4 the coordinates agree. For λ = 2 they are opposites. The initial vector is a sum of these two directions.',
          tex`(3,1)=2(1,1)+(1,-1)`,
        ],
        [
          'Apply each multiplier twice',
          'The first part scales by sixteen and the second by four. Add the results.',
          tex`2(16)(1,1)+4(1,-1)=(36,28)`,
        ],
      ],
      check:
        'Direct multiplication first gives (10, 6) and then (36, 28). The component along (1, 1) grows faster, so the vector turns towards that line.',
    },
    exercises: [
      [
        'Recognise a direction',
        'The map (x, y) ↦ (5x − y, 5y − x) acts on (1, 1). What is the eigenvalue of this vector?',
        'Compute the two output coordinates.',
        [
          'The image is (5 − 1, 5 − 1) = (4, 4).',
          'This is four copies of (1, 1). The eigenvalue is four.',
        ],
        4,
      ],
      [
        'Predict a repeated action',
        'A vector has length eight and eigenvalue −1/2. What is its length after three applications of the map?',
        'Use the magnitude of the multiplier at each step.',
        [
          'Three applications multiply the vector by (−1/2)³ = −1/8.',
          'The length becomes 8 × 1/8 = 1. The direction has reversed after the odd number of steps.',
        ],
        1,
      ],
      [
        'Test a proposed eigenvector',
        'For the map (x, y) ↦ (x + y, y), is (0, 1) an eigenvector? Find a nonzero eigenvector and its eigenvalue.',
        'Compare the image with all scalar multiples of the original vector.',
        [
          'The image of (0, 1) is (1, 1), which has a nonzero first coordinate. No multiple of (0, 1) can give it.',
          'The vector (1, 0) maps to itself. It is a nonzero eigenvector with eigenvalue one.',
        ],
      ],
    ],
    connection: [
      'pca',
      'For a cloud of data points, the eigenvectors of a covariance matrix give directions along which the spread can be measured independently.',
    ],
  },
} satisfies ChapterText
