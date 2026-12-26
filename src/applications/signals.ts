import { task, type ChapterTasks } from './task.ts'

export default {
  sinusoids: task(
    'Locate a peak',
    'A hidden component in a test recording is cos(6πt), with t in seconds. After a peak at time zero, how long is it until the next peak?',
    's',
    1 / 3,
    'A cosine repeats when its phase increases by 2π. Divide that angle by the angular frequency.',
    'The angular frequency is 6π radians per second. The period is 2π/(6π) = 1/3 second. The component therefore makes three full cycles per second.',
  ),
  'sampling-rate': task(
    'Identify a disguised tone',
    'Sample a 13 Hz cosine at 16 samples per second, starting at a peak. Which frequency between 0 and 8 Hz gives identical samples as a cosine starting at a peak?',
    'Hz',
    3,
    'Reflect the tone around the halfway frequency of 8 Hz. Cosine gives the same value at opposite phases.',
    'At sample n the phase 2π × 13n/16 differs from −2π × 3n/16 by 2πn. Cosine ignores full turns and is even, so the apparent frequency is 3 Hz.',
  ),
  orthogonality: task(
    'Isolate one component',
    'A recording is x(t) = cos(6πt) + cos(26πt). What is the integral of x(t) cos(6πt) over the interval from 0 to 1 second?',
    'integral',
    0.5,
    'Split the product into a squared cosine and a product of two distinct whole-cycle cosines.',
    'The 3 Hz and 13 Hz cosines have zero cross integral over this second. The squared 3 Hz cosine averages 1/2. Multiplying by the one-second interval gives 1/2.',
  ),
  'fourier-series': task(
    'Locate an odd harmonic',
    'A symmetric square wave alternates between −1 and 1 at a fundamental frequency of 3 Hz. Its sine series starts with odd harmonics 1, 3, 5 and so on. At what frequency is the fourth nonzero term?',
    'Hz',
    21,
    'Count four odd harmonic indices starting with the fundamental, then scale by 3 Hz.',
    'The first four odd indices are 1, 3, 5 and 7. The fourth term has frequency 7 × 3 = 21 Hz. Counting harmonic indices and counting nonzero terms give different numbers.',
  ),
  dft: task(
    'Find the mirror bin',
    'A one-second record contains 32 evenly spaced samples of a real 13 Hz cosine. The DFT uses bins 0 through 31. One peak is at bin 13. At which other bin is its conjugate peak?',
    'bin',
    19,
    'Express the negative frequency index −13 as a nonnegative index modulo the record length.',
    'Conjugate symmetry pairs k with N − k for this tone. The partner of bin 13 is 32 − 13 = 19. The two bins represent the same real cosine.',
  ),
  convolution: task(
    'Predict a filter output',
    'A filter gives the current sample weight 1/4, the previous sample weight 1/2 and the one before that weight 1/4. The last three samples, oldest first, are 2, −2 and 2. What is the output?',
    'amplitude',
    0,
    'Align the centre weight with the negative sample. Keep both endpoint contributions.',
    'The sum is 2/4 + (−2)/2 + 2/4 = 0. The endpoint terms cancel the central term. This filter suppresses a perfectly alternating sequence away from its boundaries.',
  ),
} satisfies ChapterTasks
