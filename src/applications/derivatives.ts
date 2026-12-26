import { task, type ChapterTasks } from './task.ts'

export default {
  limits: task(
    'Approach a narrow change',
    'An enclosure beside a wall has area A(x) = x(60 − 2x) in square metres for width x in metres. Its average change from width 10 to 10 + h is 20 − 2h for h ≠ 0. What value does this approach as h tends to zero?',
    'm²/m',
    20,
    'Compare the values at h = 0.1 and h = −0.1. Which part of the expression vanishes?',
    'The term −2h tends to zero, so the rate tends to 20 m² per metre. The two trial rates are 19.8 and 20.2, on opposite sides of the limit.',
  ),
  continuity: task(
    'Avoid a pricing jump',
    'A fence supplier charges 3x tokens for lengths x up to 20 m. For longer orders the charge is 2x + b. Which value of b makes the price continuous at 20 m?',
    'tokens',
    20,
    'Evaluate the first rule at the boundary and match it to the limiting price from the second.',
    'The first price reaches 3 × 20 = 60 tokens. The second approaches 40 + b. Matching them gives b = 20, so crossing the boundary causes no jump.',
  ),
  'difference-quotient': task(
    'Compare two layouts',
    'The area in square metres is A(x) = x(60 − 2x). Estimate the rate of change of area over the interval from width 10 m to width 12 m by the slope between the endpoints.',
    'm²/m',
    16,
    'The change in width is two metres. Find both areas before dividing.',
    'At 10 m the area is 400 m². At 12 m it is 432 m². The average rate is (432 − 400)/(12 − 10) = 16 m² per metre.',
  ),
  'power-rule': task(
    'Evaluate one more metre',
    'For a layout with area A(x) = 60x − 2x², what is the instantaneous rate of change of area at width x = 14 metres?',
    'm²/m',
    4,
    'Differentiate each term before inserting the chosen width.',
    'The derivative is 60 − 4x. At 14 it equals 60 − 56 = 4 m² per metre. This local prediction applies to small width changes.',
  ),
  'chain-rule': task(
    'Move a boundary',
    'A moving fence gives area A(x) = 60x − 2x². The width x grows at 0.5 metres per minute. How fast is area changing when x = 10 metres?',
    'm²/min',
    10,
    'Convert change per metre into change per minute by multiplying by the rate of width change.',
    'The area derivative at x = 10 is 60 − 4 × 10 = 20 m² per metre. The chain rule gives 20 × 0.5 = 10 m² per minute.',
  ),
  extrema: task(
    'Allow for a gateway',
    'A wall supplies the fourth side of a rectangle. After setting aside some fencing, 48 metres remain for the other three sides. What width perpendicular to the wall maximises the area?',
    'm',
    12,
    'With two sides of width x, the third length is 48 − 2x. Look for a stationary point of the area.',
    'The area derivative is 48 − 4x, which vanishes at 12 m. The second derivative is −4 and the endpoint areas are zero, so this is the maximum.',
  ),
} satisfies ChapterTasks
