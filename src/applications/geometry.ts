import { task, type ChapterTasks } from './task.ts'

export default {
  angles: task(
    'Align the sight',
    'A surveyor points along a line 35° above level ground. What acute angle does the sight line make with the vertical?',
    '°',
    55,
    'The horizontal and vertical make a right angle.',
    'The two acute angles together fill 90°. The remaining angle is 90° − 35° = 55°. A steeper sight line would reduce this angle.',
  ),
  measurement: task(
    'Scale the survey plan',
    'On a plan, one centimetre represents five metres on the ground. A rectangular tower base measures 1.2 cm by 0.8 cm on paper. What is its actual area?',
    'm²',
    24,
    'Convert each of the two side lengths before finding area.',
    'The real sides are 1.2 × 5 = 6 m and 0.8 × 5 = 4 m. Their product is 24 m². The area scale is the square of the length scale.',
  ),
  distance: task(
    'Locate the survey station',
    'A tower sits at map coordinates (6, 8) metres. A survey station is at (−3, −4) metres. What is their straight-line separation on the map?',
    'm',
    15,
    'Find the horizontal and vertical differences. Treat them as legs of a right triangle.',
    'The changes are 6 − (−3) = 9 and 8 − (−4) = 12. The distance is √(9² + 12²) = √225 = 15 m.',
  ),
  radians: task(
    'Check the instrument dial',
    'A pointer tip travels 4.5 centimetres along the arc of a dial with radius 7.5 centimetres. Through how many radians has it turned?',
    'rad',
    0.6,
    'Arc length equals radius times angle when the angle is in radians.',
    'Divide the arc length by the radius. The centimetres cancel and 4.5/7.5 = 3/5 = 0.6 radians. A whole turn would cover 2π radii.',
  ),
  trigonometry: task(
    'Estimate the tower height',
    'A survey instrument is 1.5 m above level ground and 30 m horizontally from a tower. It sights the top at 35° above horizontal. How high is the tower?',
    'm',
    1.5 + 30 * Math.tan((35 * Math.PI) / 180),
    'Use tangent in degree mode to find the rise above the instrument. Then account for the instrument height.',
    'The rise above the instrument is 30 tan(35°) ≈ 21.0062 m. Adding 1.5 m gives a tower height of about 22.506 m.',
  ),
  'unit-circle': task(
    'Resolve a sight line',
    'A 40 m sight line makes a 60° angle with the positive horizontal axis. How far forward does it extend horizontally?',
    'm',
    20,
    'The horizontal coordinate of a unit direction is its cosine. Scale by the sight length.',
    'At 60° the unit direction has horizontal component 1/2. A 40 m sight line therefore extends 40 × 1/2 = 20 m horizontally.',
  ),
} satisfies ChapterTasks
