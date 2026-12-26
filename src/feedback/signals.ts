export default {
  sinusoids: {
    '3': 'Three measures the distance from the midline to a crest. Continue from the midline down to the trough as well.',
    '1.5':
      'Halving converts a peak-to-peak distance into an amplitude. Here the amplitude is already given. Locate both +3 and −3.',
  },
  'sampling-rate': {
    'The amplitudes always double':
      'Sampling reads off existing values. Try a unit sine sampled at 0, π and 2π. What does each reading show?',
    'The period disappears from the source':
      'The source keeps oscillating between measurements. Draw two samples per cycle starting at an upward zero crossing.',
  },
  orthogonality: {
    'Multiplying a wave by 2':
      'Doubling one wave doubles the inner product. What happens to twice a zero integral? Think about whether the positive and negative areas still balance.',
    'Reversing both signs':
      'The two negative signs cancel in the product. Look for a change that could omit part of the interval over which cancellation occurs.',
  },
  'fourier-series': {
    '1': 'The unit cosine starts at 1, but the mean uses the entire cycle. Pair the value there with the value half a period later.',
    'Its amplitude':
      'Amplitude is the distance of a peak from the midline. The negative half of the cycle also contributes to the signed average.',
  },
  dft: {
    'The final bin':
      'The last bin still turns around the unit circle. For constant input its phased terms cancel. Find the bin whose weights never rotate.',
    'All bins equally':
      'Equal magnitudes across all bins occur for an isolated impulse. For a constant signal, add equal contributions with every weight set to one.',
  },
  convolution: {
    'Doubles it':
      'Consecutive terms have opposite signs. Write a two-term window and add the signed entries before dividing by two.',
    'Preserves it':
      'Averaging preserves a constant signal. Check instead what a window sees when exactly one entry is positive and the other is negative.',
  },
}
