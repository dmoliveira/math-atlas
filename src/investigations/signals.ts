import type { Investigation } from './model.ts'

export default {
  introduction:
    'A sensor records the voltage x(t) = cos(6πt) + cos(26πt), with time in seconds. A slower instrument reports only one frequency. Work out which information the samples preserve, recover the amplitudes and test a filter that favours rapid changes.',
  stages: {
    sinusoids: {
      idea: 'The two components make three and thirteen cycles per second. For a cosine, one cycle advances the angle by 2π. A quarter cycle advances it by π/2. A time shift therefore moves the phase of the faster component farther than that of the slower one.',
      decision: [
        'What happens when recording starts a little later but the source stays the same?',
        [
          'The starting phases change in proportion to frequency',
          'A shift of Δt seconds advances each phase by 2πfΔt radians. The periods and amplitudes stay fixed.',
        ],
        [
          'Both phases advance by the same angle',
          'The delay is the same in seconds. The 13 Hz component completes more cycles during that time.',
        ],
        [
          'The larger frequency becomes smaller',
          'Changing the time origin adds a constant to the angle. The rate at which the angle changes is still 2πf.',
        ],
      ],
      task: [
        'Time the first zero crossing',
        'A 13 Hz cosine starts at a positive peak at time zero. How many milliseconds pass before this component first reaches zero?',
        'Take a quarter of the period in seconds, then convert to milliseconds.',
        [
          'One cycle lasts 1/13 second. Starting from a positive peak, the first zero comes after one quarter of a cycle.',
          'The delay is 1/52 second, or 1,000/52 ≈ 19.231 milliseconds.',
          'The angle at this time is 26π/52 = π/2. The 3 Hz component has reached only 3π/26 radians and is still positive.',
        ],
        1000 / 52,
      ],
    },
    'sampling-rate': {
      idea: 'At a sampling rate of 16 per second the 13 Hz cosine looks like a 3 Hz cosine. Try an intermediate rate of 24. At sample n, adding a multiple of 24 Hz to a frequency adds a whole number of turns. Reversing the sign of a zero-phase cosine also preserves its samples.',
      decision: [
        'At 24 samples per second, which statement describes the two components?',
        [
          'They remain distinct, but the higher one has an alias',
          'The 3 Hz component stays at 3 Hz. The 13 Hz component is above 12 Hz, so it has a different representative below that limit.',
        ],
        [
          'They merge into one component again',
          'At 16 Hz their frequencies add to the sampling rate. At 24 Hz the same sum no longer gives a whole turn per sample.',
        ],
        [
          'Both frequencies are recoverable without any prior information',
          'A distinct peak still has infinitely many possible source frequencies. Even the 3 Hz peak could have come from 27 Hz.',
        ],
      ],
      task: [
        'Choose the lower representative',
        'A cosine with frequency 13 Hz starts at a peak. It is sampled 24 times per second. Which frequency in Hz between zero and 12 gives identical samples when it also starts at a peak?',
        'Subtract one sampling rate, then use the symmetry of cosine.',
        [
          'Subtracting 24 gives −11 Hz. At sample n the two angles differ by 2πn, a whole number of turns.',
          'Cosine has the same value at opposite angles, so the positive representative is 11 Hz.',
          'At the first sample, 13/24 of a turn is one turn minus 11/24. At every later sample the same relation holds with a whole number of turns.',
        ],
        11,
      ],
    },
    orthogonality: {
      idea: 'A reference cosine can measure the part of a signal in phase with it. Multiply the two signals and integrate over a full second. Products of different whole-cycle frequencies average to zero. For the same frequency, a phase shift leaves the cosine of that shift times the usual squared-cosine integral.',
      decision: [
        'Why does a 3 Hz reference isolate part of a 3 Hz signal with a phase shift?',
        [
          'The shifted wave splits into cosine and sine parts',
          'Only the cosine part contributes to the product integral against a zero-phase cosine. Use the sine reference to measure the remaining part.',
        ],
        [
          'Every shifted cosine has the same projection',
          'A quarter-cycle shift turns the cosine into a signed sine. The projection onto the original cosine is then zero.',
        ],
        [
          'Any two waves with different phases are orthogonal',
          'A small phase shift leaves two waves almost aligned. Orthogonality requires the product integral to vanish.',
        ],
      ],
      task: [
        'Measure the in-phase part',
        'Let x(t) = cos(6πt + π/3) + cos(26πt). Find the integral of x(t) cos(6πt) over 0 ≤ t ≤ 1.',
        'Expand the shifted cosine. The sine term and the 13 Hz term each give a zero integral against the reference.',
        [
          'The 3 Hz cosine coefficient is cos(π/3) = 1/2. The sine coefficient is −sin(π/3).',
          'Only the cosine component survives the integration. Its coefficient multiplies the integral of cos²(6πt), which is 1/2.',
          'The result is (1/2)(1/2) = 1/4. A zero-phase component of the same amplitude would give 1/2, so the reference alone misses part of the signal.',
        ],
        0.25,
      ],
    },
    'fourier-series': {
      idea: 'For a one-second period, the harmonic index counts cycles per second. The coefficients of cos(2πkt) and sin(2πkt) at the same index can be combined into one shifted cosine. Their squares add to the square of its amplitude because cos²φ + sin²φ = 1.',
      decision: [
        'How should you combine a cosine and a sine at 13 Hz to report one amplitude?',
        [
          'Treat the coefficients as perpendicular components',
          'For A cos(26πt + φ) the coefficients are A cos φ and −A sin φ. Their squared sum is A².',
        ],
        [
          'Add the two coefficients directly',
          'A sine and a cosine reach their maxima a quarter cycle apart. Their peaks do not occur together.',
        ],
        [
          'Keep only the larger coefficient',
          'Both terms contribute to the amplitude. The smaller one can also change the phase of the combined wave.',
        ],
      ],
      task: [
        'Combine two harmonic coefficients',
        'A one-second periodic voltage has 13 Hz terms 1.5 cos(26πt) + 2 sin(26πt), in volts. What is the amplitude in volts of their combined 13 Hz component?',
        'Find the length of the vector (1.5, 2).',
        [
          'The squared coefficients sum to 1.5² + 2² = 2.25 + 4 = 6.25.',
          'The amplitude is the nonnegative square root, 2.5 V.',
          'The corresponding phase has cosine 0.6 and sine −0.8. Substituting these in 2.5 cos(26πt + φ) recovers both original coefficients.',
        ],
        2.5,
      ],
    },
    dft: {
      idea: 'In a 32-sample record spanning the one-second period, the forward transform adds contributions without dividing by 32. A unit cosine splits equally between positive and negative rotations. At a matching bin, one rotation contributes 1/2 from each sample and the other sums to zero.',
      decision: [
        'How do you read the amplitude of the 13 Hz cosine from bin 13 in this transform?',
        [
          'Double the magnitude and divide by the record length',
          'Bin 19 carries the other half. The factor of two applies here because the two bins are distinct.',
        ],
        [
          'Divide the magnitude by 32 only',
          'This gives the coefficient of one rotation. A real cosine uses both the positive and negative rotations.',
        ],
        [
          'Add the magnitudes at all four nonzero bins',
          'The bins at 3 and 29 belong to the other component. Use the pair at 13 and 19 alone and account for the record length.',
        ],
      ],
      task: [
        'Check the bin scale',
        'Take 32 equally spaced samples of cos(6πt) + cos(26πt) at t = n/32 for n = 0 through 31. What is the magnitude of bin 13 of the unnormalised DFT?',
        'Match the 13 Hz positive rotation with the negative rotation in the transform kernel.',
        [
          'The matching rotation contributes 1/2 at each of the 32 sample positions. Every other term completes a nonzero whole number of turns and sums to zero.',
          'The magnitude of bin 13 is 32/2 = 16. The matching negative-frequency bin 19 has magnitude 16 as well.',
          'The recovered amplitude is 2 × 16/32 = 1. The 3 Hz cosine contributes the same pair of magnitudes at bins 3 and 29.',
        ],
        16,
      ],
    },
    convolution: {
      idea: 'A first-difference filter outputs y[n] = x[n] − x[n−1]. For a steady cosine with angle step θ, the subtraction combines two unit rotations separated by θ. The length of the chord between them is 2|sin(θ/2)|. This is the amplitude gain of the filter at that frequency.',
      decision: [
        'Which component gets the larger gain at 32 samples per second?',
        [
          'The 13 Hz component',
          'Its angle step is closer to π. Consecutive samples can differ more, and the chord is longer.',
        ],
        [
          'The 3 Hz component',
          'A slow cosine advances by a small angle between samples. Subtracting adjacent values mostly cancels it.',
        ],
        [
          'Both get the same gain because both start at unit amplitude',
          'Equal inputs at different frequencies can produce unequal outputs. The filter uses the change between samples, which depends on frequency.',
        ],
      ],
      task: [
        'Measure the difference filter’s gain',
        'For a steady 13 Hz cosine of amplitude one sampled at 32 Hz, find the amplitude after applying y[n] = x[n] − x[n−1]. Assume a previous sample is always available.',
        'Use θ = 2π × 13/32 in 2|sin(θ/2)|.',
        [
          'The angle step is 26π/32. The difference has amplitude 2 sin(13π/32) ≈ 1.914.',
          'At 3 Hz the same filter gives only 2 sin(3π/32) ≈ 0.581. The 13 Hz component now has about 3.30 times the amplitude of the 3 Hz component.',
          'The gain lies between zero and two. A constant signal cancels and a sequence alternating between +1 and −1 reaches the upper bound.',
        ],
        2 * Math.sin((13 * Math.PI) / 32),
      ],
    },
  },
  conclusion: [
    'A silent record',
    'The second source changes sign, giving x(t) = cos(6πt) − cos(26πt). An instrument sampling at 16 Hz from time zero reports zeros. Does this prove the source is zero? Predict the unnormalised DFT coefficients for a new one-second record of 32 samples.',
    'Compare the cosines at t = n/16 first. Then track the sign of the 13 Hz component in both of its bins at the higher rate.',
    [
      'The 13 Hz component at 16 samples per second is indistinguishable from the 3 Hz component. The samples cancel exactly, even though the two continuous waves differ between samples.',
      'For example, at t = 1/32 the angles are 3π/16 and 13π/16. The cosines are opposite, so the difference is 2 cos(3π/16), which is nonzero.',
      'The 32-sample record has coefficients +16 at bins 3 and 29 and −16 at bins 13 and 19. All others vanish. The negative signs reveal the reversal, which a plot of magnitudes alone would hide.',
    ],
  ],
} satisfies Investigation
