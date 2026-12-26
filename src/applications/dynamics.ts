import { task, type ChapterTasks } from './task.ts'

export default {
  'rate-laws': task(
    'Read the initial cooling rate',
    'A simulated temperature follows T′ = −0.07(T − 20) with time in minutes. If T starts at 80 °C, what is the signed initial rate?',
    '°C/min',
    -4.2,
    'First find the gap above room temperature. The coefficient includes a negative sign.',
    'The initial gap is 80 − 20 = 60 °C. Multiplying by −0.07 per minute gives −4.2 °C per minute. The sign means the temperature is falling.',
  ),
  separation: task(
    'Recover a decay constant',
    'The excess temperature above ambient obeys G′ = −kG. Its value halves every ten minutes. Find the positive coefficient k in inverse minutes.',
    'per min',
    Math.log(2) / 10,
    'Use the ratio G(10)/G(0) to eliminate the unknown initial gap.',
    'Separation gives G(t) = G(0) exp(−kt). The ratio exp(−10k) = 1/2 gives k = ln(2)/10 ≈ 0.069315 per minute.',
  ),
  equilibria: task(
    'Move the room setting',
    'After a room setting changes, a model follows T′ = −0.08(T − 24). To what equilibrium temperature does it settle?',
    '°C',
    24,
    'Find where the derivative vanishes and inspect the sign on either side.',
    'The rate vanishes at T = 24 °C. Above 24 the rate is negative and below 24 it is positive. Both sides move towards this stable equilibrium.',
  ),
  'euler-step': task(
    'Advance a temperature log',
    'A model follows T′ = −0.07(T − 20). Starting at 80 °C, what temperature does one explicit Euler step of five minutes predict?',
    '°C',
    59,
    'Evaluate the rate at the start of the step and multiply by the step duration.',
    'The initial rate is −0.07 × 60 = −4.2 °C/min. Five minutes at this rate change the temperature by −21 °C. Euler’s estimate is 80 − 21 = 59 °C.',
  ),
  oscillation: task(
    'Track a vibrating probe',
    'A probe mount in the experiment has displacement governed by x″ + 9x = 0 with time in seconds. What is the period of a nonzero oscillation?',
    's',
    (2 * Math.PI) / 3,
    'Match the coefficient of x with the square of the angular frequency. One period advances phase by 2π.',
    'The angular frequency is √9 = 3 radians per second. The period is 2π/3 ≈ 2.094 seconds. The coefficient nine is the square of the frequency in radians per second.',
  ),
  damping: task(
    'Tune the probe mount',
    'A probe mount has equation x″ + b x′ + 9x = 0, with b positive. Which value of b makes the mount critically damped?',
    'per s',
    6,
    'Critical damping occurs when the characteristic polynomial has a repeated real root. Set its discriminant to zero.',
    'The polynomial r² + br + 9 has discriminant b² − 36. Setting this to zero and retaining the positive b gives 6. The repeated root is −3.',
  ),
} satisfies ChapterTasks
