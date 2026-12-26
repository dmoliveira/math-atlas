import { task, type ChapterTasks } from './task.ts'

export default {
  vectors: task(
    'Measure a pixel shift',
    'A camera records a landmark at (2, 3) and then at (8, 11) in pixel coordinates. What is the length of its displacement vector?',
    'px',
    10,
    'Subtract coordinates in the same order, then use the Euclidean length.',
    'The displacement is (8 − 2, 11 − 3) = (6, 8). Its length is √(6² + 8²) = √100 = 10 pixels.',
  ),
  'dot-product': task(
    'Compare image axes',
    'A camera maps the two unit directions to (2, 1) and (1, 2). What is their dot product?',
    'dot product',
    4,
    'Pair the horizontal components, then the vertical ones. Add the two products.',
    'The dot product is 2 × 1 + 1 × 2 = 4. The unit directions began perpendicular, so this nonzero result reveals an angular distortion.',
  ),
  'matrix-products': task(
    'Predict a landmark',
    'A camera maps a point (x, y) to (2x + y, x + 2y). What is the horizontal coordinate in the image of the point (4, −1)?',
    'px',
    7,
    'The first row of the matrix gives the horizontal output. Keep the sign on y.',
    'Multiply (2, 1) by the input as a row times a column. The first coordinate is 2 × 4 + 1 × (−1) = 7. The other coordinate would be 2.',
  ),
  determinants: task(
    'Measure the image footprint',
    'A flat target has area 12 square units. The camera transforms it by a matrix with rows (2, 1) and (1, 2). What area does its image cover?',
    'square units',
    36,
    'Take the absolute determinant as the factor for area.',
    'The determinant is 2 × 2 − 1 × 1 = 3. Every patch expands by a factor of three in area, so the target covers 3 × 12 = 36 square units.',
  ),
  elimination: task(
    'Recover the original height',
    'A camera reports 2x + y = 7 and x + 2y = 8 for one landmark. What was its original vertical coordinate y?',
    'px',
    3,
    'Double the second equation so the horizontal terms match. Subtract the first equation.',
    'Doubling gives 2x + 4y = 16. Subtracting 2x + y = 7 leaves 3y = 9, so y = 3. Substitution gives x = 2 and verifies both readings.',
  ),
  eigenvectors: task(
    'Find an unchanged direction',
    'A camera map sends (x, y) to (2x + y, x + 2y). A diagonal grid line has direction vector (1, 1). By what factor does the map stretch this vector?',
    'scale factor',
    3,
    'Apply the map to the direction vector and compare the result to a scalar multiple of the input.',
    'The output is (3, 3) = 3(1, 1). The line keeps its direction and lengths along it triple. The vector is an eigenvector with eigenvalue 3.',
  ),
} satisfies ChapterTasks
