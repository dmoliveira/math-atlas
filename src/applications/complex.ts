import { task, type ChapterTasks } from './task.ts'

export default {
  'imaginary-unit': task(
    'Rotate the first stage',
    'A signal starts at 2 + i. A stage multiplies it by i. What is the real part of the new signal?',
    'real part',
    -1,
    'Distribute the factor i and replace i² by −1.',
    'Multiplication gives 2i + i² = −1 + 2i. The real part is −1. Geometrically, the input (2, 1) turned a quarter turn anticlockwise.',
  ),
  conjugates: task(
    'Design an inverse gain',
    'A combined stage multiplies a signal by 1 + i. The inverse stage must multiply by 1/(1 + i). What is the imaginary coefficient of this inverse?',
    'coefficient',
    -0.5,
    'Multiply both numerator and denominator by the conjugate 1 − i.',
    'The denominator becomes (1 + i)(1 − i) = 2. The inverse is (1 − i)/2, so the imaginary coefficient is −1/2. Multiplying the two stages gives one.',
  ),
  polar: task(
    'Read the output magnitude',
    'Two rotating stages produce the output 1 + 3i. What is its magnitude?',
    'amplitude',
    Math.sqrt(10),
    'View the real and imaginary parts as perpendicular components.',
    'The squared magnitude is 1² + 3² = 10. The magnitude is the positive square root, √10 ≈ 3.162. A pure rotation leaves this length unchanged.',
  ),
  'euler-form': task(
    'Combine two phase shifts',
    'A unit signal begins at 1. Two stages multiply it by exp(iπ/6) and exp(iπ/3). What is the imaginary coefficient of the final output?',
    'coefficient',
    1,
    'Add the phase angles and use the sine in Euler’s formula.',
    'The total phase is π/6 + π/3 = π/2. Euler’s formula gives cos(π/2) + i sin(π/2) = i. Its imaginary coefficient is 1.',
  ),
  'roots-unity': task(
    'Return a rotor to its start',
    'One step multiplies a nonzero signal by exp(2πi/8). What is the smallest positive number of identical steps that restores the original signal?',
    'steps',
    8,
    'Ask when the accumulated angle first reaches a positive whole multiple of a full turn.',
    'Each step adds one eighth of a turn. After eight steps the factor is exp(2πi) = 1. Fewer positive steps produce a nonzero angle strictly below 2π.',
  ),
  phasors: task(
    'Add synchronous signals',
    'Two cosine signals at the same frequency have phasors 3 and 4i. What is the amplitude of their sum?',
    'amplitude',
    5,
    'Add the phasors as vectors before finding their length.',
    'The combined phasor is 3 + 4i. Its magnitude is √(3² + 4²) = 5. The relative phase is a quarter turn, so scalar addition of amplitudes would overstate the result.',
  ),
} satisfies ChapterTasks
