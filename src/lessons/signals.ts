import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  sinusoids: {
    goal: 'Read amplitude, period, offset and phase from a sinusoid, then write a formula from measured peaks and timing.',
    recall: [
      'A signal repeats every 0.25 seconds. How many complete cycles fit in two seconds?',
      'Divide two seconds by 0.25 seconds per cycle to get eight cycles. That is four cycles per second, or four hertz.',
    ],
    concept: [
      'Measure the midline before the amplitude',
      'If a periodic voltage ranges from a minimum L to a maximum H, its midline is halfway between them. The amplitude is half the difference H − L. A constant offset shifts the entire waveform up or down without changing the time between peaks.',
      'A cosine with positive amplitude reaches a peak whenever its angle is a multiple of 2π. For x(t) = M + A cos(ωt + φ), the period is 2π/ω when ω is positive. A peak at time t₀ can be represented by writing the angle as ω(t − t₀). The starting phase is then −ωt₀, up to whole turns.',
    ],
    comparison: {
      caption: 'Three waves with the same frequency of 2 Hz',
      columns: ['Voltage rule', 'Range in volts', 'First peak at or after zero'],
      rows: [
        ['3 cos(4πt)', '−3 to 3', '0 s'],
        ['2 + 3 cos(4πt)', '−1 to 5', '0 s'],
        ['2 + 3 cos(4πt − π/2)', '−1 to 5', '0.125 s'],
      ],
      observation:
        'The offset changes the range. Delaying the wave by a quarter-period shifts the first peak by 0.125 seconds while preserving the range and period.',
    },
    example: {
      title: 'Reconstruct a voltage from its peaks',
      problem:
        'A sinusoidal voltage reaches 9 V at 0.1 s and again at 0.5 s, with no intervening peak. Its minimum is 1 V. Find a cosine model and predict the value at 0.2 s.',
      steps: [
        [
          'Find the midline and amplitude',
          'Average the extreme voltages for the midline. Take half their difference for the amplitude.',
          tex`M=(9+1)/2=5,\quad A=(9-1)/2=4`,
        ],
        [
          'Measure one cycle',
          'The period is 0.4 seconds. Its reciprocal gives 2.5 Hz, or angular frequency 5π radians per second. Place a peak at 0.1 seconds.',
          tex`v(t)=5+4\cos(5\pi(t-0.1))`,
        ],
        [
          'Predict a quarter-cycle later',
          'At 0.2 seconds, the phase since the peak is π/2. The cosine is zero and the signal is at the midline.',
          tex`v(0.2)=5+4\cos(\pi/2)=5`,
        ],
      ],
      check:
        'At 0.3 seconds the angle is π, giving the minimum of one volt. At 0.5 seconds the angle is 2π, restoring the peak at nine volts.',
    },
    exercises: [
      [
        'Read the range',
        'A signal ranges from −2 V to 6 V. What is its amplitude in volts?',
        'Take half the peak-to-peak difference.',
        [
          'The difference is 6 − (−2) = 8 V. The midpoint is 2 V.',
          'The amplitude is half of eight, or 4 V.',
        ],
        4,
      ],
      [
        'Find a period',
        'The signal is 4 cos(10πt) with time in seconds. Give its period in seconds.',
        'Divide the angle of a full turn by the angular frequency.',
        [
          'The angular frequency is 10π radians per second, equivalent to five cycles per second.',
          'The period is 2π/(10π) = 0.2 seconds.',
        ],
        0.2,
      ],
      [
        'Compare a phase shift',
        'Explain why cos(2πt − π) equals −cos(2πt) and describe the time shift.',
        'A phase difference of π is half a cycle.',
        [
          'Subtracting π sends every point on the unit circle to its opposite, reversing the cosine coordinate.',
          'The period is one second, so this phase shift delays the wave by half a second. Its amplitude remains one.',
        ],
      ],
    ],
    connection: [
      'phasors',
      'A fixed complex amplitude stores a sinusoid’s magnitude and phase. Rotating that vector and taking its horizontal component gives the time signal.',
    ],
  },
  'sampling-rate': {
    goal: 'Predict an alias from the sample rate, explain why two signals can give identical samples and choose a rate with room for filtering.',
    recall: [
      'A sensor takes 50 readings every second. How much time separates consecutive readings?',
      'The sample spacing is the reciprocal of the rate. At 50 Hz, consecutive readings are 1/50 of a second apart, or 0.02 seconds.',
    ],
    concept: [
      'Inspect what happens between observations',
      'At sample number n, a cosine of frequency f has angle 2πfn/fₛ. Adding fₛ to f adds exactly 2πn to that angle, a whole number of turns. Every observed value stays the same. For a cosine with zero initial phase, changing the sign of the frequency also leaves all the samples unchanged.',
      'For a real cosine, reduce the frequency modulo the sampling rate and reflect any result above half that rate back below it. The apparent frequency lies between zero and fₛ/2. A physical instrument uses a low-pass filter before sampling to limit the frequencies present, with a margin for the filter transition.',
    ],
    comparison: {
      caption: 'Zero-phase cosines sampled at 20 Hz',
      columns: ['True frequency', 'Cycles per sample', 'Apparent frequency'],
      rows: [
        ['3 Hz', '3/20', '3 Hz'],
        ['17 Hz', '17/20', '3 Hz'],
        ['23 Hz', '23/20', '3 Hz'],
      ],
      observation:
        'The 17 Hz cosine supplies the same samples as a −3 Hz cosine, which agrees with a 3 Hz cosine. The 23 Hz wave completes one extra turn per sample.',
    },
    example: {
      title: 'Diagnose a vibration reading',
      problem:
        'A sensor samples a zero-phase cosine at 40 Hz and reports a 12 Hz vibration. Could the actual frequency be 28 Hz? Find a sampling rate that can distinguish all frequencies up to 30 Hz in the ideal model.',
      steps: [
        [
          'Compare the sampled angles',
          'A 28 Hz wave is 40 Hz minus 12 Hz. At a sample instant the larger angle is a whole number of turns minus the smaller angle.',
          tex`2\pi(28/40)n=2\pi n-2\pi(12/40)n`,
        ],
        [
          'Use cosine symmetry',
          'Cosine is unchanged by a whole turn and by negating its angle. The 28 Hz and 12 Hz samples agree for every integer n.',
          tex`\cos(2\pi n-\theta)=\cos\theta`,
        ],
        [
          'Select a higher rate',
          'For a signal limited to 30 Hz, use a rate strictly above 60 Hz. At 80 Hz the half-rate is 40 Hz, leaving room above 30 Hz for a filter transition.',
          tex`80>2(30)`,
        ],
      ],
      check:
        'At 80 Hz the two frequencies have different sample values at n = 1. Without a bound on the original frequencies, even the faster instrument can still have aliases.',
    },
    exercises: [
      [
        'Find an alias',
        'A zero-phase cosine of frequency 43 Hz is sampled at 50 Hz. What frequency in hertz between zero and 25 gives the same samples?',
        'Subtract the true frequency from the sample rate.',
        [
          'The sampled angle for 43 Hz is a full turn per sample minus the angle for 7 Hz.',
          'Cosine symmetry gives an apparent frequency of 50 − 43 = 7 Hz.',
        ],
        7,
      ],
      [
        'Check a rate choice',
        'A sensor should capture a bandlimited signal up to 18 Hz. What is the smallest whole-number sampling rate in hertz strictly above twice this bound?',
        'Double the maximum first and then apply the strict inequality.',
        [
          'Twice the highest frequency is 36 Hz.',
          'The first whole number strictly above it is 37 Hz. A practical design may use a larger margin.',
        ],
        37,
      ],
      [
        'Explain a missing waveform',
        'A sine wave of frequency 10 Hz is sampled at 20 Hz starting at a zero crossing. Why can every reading be zero?',
        'Evaluate sin(2πfn/fₛ) at integer n.',
        [
          'The sample angles are πn, so each sine value is zero. The peaks lie between samples.',
          'Exactly twice the wave frequency leaves the result sensitive to the starting phase. A different phase could produce alternating positive and negative readings.',
        ],
      ],
    ],
    connection: [
      'dft',
      'The transform acts on the samples you have. If aliasing makes two waves produce the same sequence, no choice of frequency bins can distinguish those original waves.',
    ],
  },
  orthogonality: {
    goal: 'Use an inner product to test orthogonality and recover a sinusoidal coefficient from a signal over one full period.',
    recall: [
      'What is the dot product of (1, 1) and (1, −1)?',
      'The products of the matching coordinates are one and minus one. They cancel, so the vectors are perpendicular.',
    ],
    concept: [
      'Project one waveform onto another',
      'For real signals on an interval, take their inner product by integrating the product. The squared norm is the integral of the signal’s square. A cosine of positive integer frequency on [0, 2π] has squared norm π, since its squared value averages one half over the period.',
      'Two different integer cosine harmonics have product equal to half the sum of cosines at their sum and difference frequencies. Both frequencies are nonzero integers. Each cosine completes whole cycles over the interval and integrates to zero. Dividing the inner product of a signal with one harmonic by π isolates its coefficient.',
    ],
    comparison: {
      caption: 'Project f(t) = 2 + 3 cos(t) − sin(2t) over [0, 2π]',
      columns: ['Basis wave', 'Inner product with f', 'Coefficient'],
      rows: [
        ['Constant 1', '4π', '2'],
        ['cos(t)', '3π', '3'],
        ['sin(2t)', '−π', '−1'],
      ],
      observation:
        'The constant has squared norm 2π. Each nonconstant harmonic has squared norm π. The different denominators matter when extracting coefficients.',
    },
    example: {
      title: 'Recover a weak component from a stronger one',
      problem:
        'Let f(t) = 5 cos(3t) + 2 cos(5t). Find the coefficient of cos(5t) by integrating the product over [0, 2π]. Explain why the stronger component does not affect it.',
      steps: [
        [
          'Multiply by the target wave',
          'Distribute cos(5t) over the two terms. The first product involves two distinct frequencies, and the second is a square.',
          tex`f(t)\cos5t=5\cos3t\cos5t+2\cos^2 5t`,
        ],
        [
          'Integrate both contributions',
          'The mixed product equals half the sum of cos(2t) and cos(8t). Their integrals vanish. The squared wave integrates to π.',
          tex`\langle f,\cos5t\rangle=5(0)+2\pi`,
        ],
        [
          'Divide by the squared norm',
          'The target wave has squared norm π. The projection coefficient is the inner product divided by this norm squared.',
          tex`a_5=\frac{2\pi}{\pi}=2`,
        ],
      ],
      check:
        'Subtract the recovered wave 2 cos(5t) from f. The remainder is 5 cos(3t), whose inner product with cos(5t) is zero.',
    },
    exercises: [
      [
        'Find a squared norm',
        'What is the integral of sin²(4t) over [0, 2π] divided by π?',
        'The average of the square over complete cycles is one half.',
        [
          'There are four complete cycles. The integral is one half of the interval length, giving π.',
          'Dividing by π gives one.',
        ],
        1,
      ],
      [
        'Extract a coefficient',
        'Let f(t) = 7 − 4 sin(t) + 3 cos(2t). What coefficient does projection onto sin(t) give over [0, 2π]?',
        'Only the matching sine contributes to the inner product.',
        [
          'The constant and the cosine both have zero inner product with sin(t). The remaining term contributes −4π.',
          'Divide by the squared norm π to obtain −4.',
        ],
        -4,
      ],
      [
        'Test the interval',
        'Explain why the integral of cos(t) times cos(2t) can be nonzero on [0, π/2] even though it is zero on [0, 2π].',
        'Use the product identity to obtain half the sum of cos(t) and cos(3t).',
        [
          'On the shorter interval the first cosine integrates to one and the second integrates to −1/3. The product integral is (1 − 1/3)/2 = 1/3.',
          'On the full interval both cosines complete whole cycles and both integrals vanish. Orthogonality depends on the interval.',
        ],
      ],
    ],
    connection: [
      'fourier-series',
      'A Fourier coefficient is the projection of a periodic function onto one basis wave. Orthogonality makes those projections independent of the other harmonics.',
    ],
  },
  'fourier-series': {
    goal: 'Use symmetry to decide which Fourier coefficients vanish and compute the first terms of a periodic signal from its defining interval.',
    recall: [
      'Over a symmetric interval, what happens to the integral of an odd function such as t?',
      'The contribution at −t is the negative of the contribution at t. The two halves cancel, so the integral over a symmetric interval is zero.',
    ],
    concept: [
      'Let symmetry remove work',
      'For a function of period 2π, the constant term a₀/2 is the mean over a period. The coefficient of cos(kt) is the integral of the signal times that cosine divided by π. The corresponding sine coefficient uses the same denominator. These formulas follow from orthogonality.',
      'If the signal is even, multiplying it by an odd sine gives an odd integrand, so every sine coefficient vanishes. If the signal is odd, the constant and the cosine coefficients vanish instead. A finite series can reproduce a signal exactly when it contains only finitely many harmonics. A jump requires a limiting series.',
    ],
    comparison: {
      caption: 'Symmetry of periodic signals on [−π, π]',
      columns: ['Signal', 'Parity', 'Possible nonzero terms'],
      rows: [
        ['cos(t) + 2', 'Even', 'Constant and cosine'],
        ['sin(t) − sin(3t)', 'Odd', 'Sine only'],
        ['cos(t) + sin(t)', 'Neither', 'Sine and cosine'],
      ],
      observation:
        'Symmetry gives a reason for certain coefficients to vanish. To find the remaining ones, project the signal onto each candidate wave.',
    },
    example: {
      title: 'Find the first terms of a sawtooth',
      problem:
        'Define f(t) = t for −π < t < π and repeat it every 2π, assigning zero at the jumps. Find the first two sine coefficients and write the corresponding partial sum.',
      steps: [
        [
          'Use odd symmetry',
          'The function is odd, so the mean and all cosine coefficients vanish. The product t sin(kt) is even, so integrate twice over the positive half.',
          tex`b_k=\frac2\pi\int_0^\pi t\sin(kt)\,dt`,
        ],
        [
          'Integrate by parts',
          'Take t as the factor to differentiate. The antiderivative of the sine is −cos(kt)/k. The leftover sine term vanishes at both endpoints.',
          tex`b_k=-\frac{2\cos(k\pi)}{k}`,
        ],
        [
          'Read the first two terms',
          'For k = 1 the cosine at π is −1. For k = 2 the cosine at 2π is one. The first two coefficients are two and −1.',
          tex`s_2(t)=2\sin t-\sin(2t)`,
        ],
      ],
      check:
        'At t = 0 the approximation is zero. At the jump at π both terms vanish, giving the midpoint of the one-sided values π and −π. At π/2 it gives two, a rough estimate of π/2.',
    },
    exercises: [
      [
        'Read the mean',
        'What is the mean over one period of f(t) = 4 + 3 cos(t) − 2 sin(5t)?',
        'Each nonconstant harmonic averages to zero over the full period.',
        [
          'Both sinusoidal terms have zero mean over [−π, π].',
          'The constant term supplies the entire mean, which is four.',
        ],
        4,
      ],
      [
        'Recover a coefficient',
        'A periodic function equals cos²(t). Use the double-angle identity to find the coefficient of cos(2t) in its Fourier series.',
        'Write cos²(t) as (1 + cos(2t))/2.',
        [
          'The constant term is one half. The remaining term is one half times cos(2t).',
          'The requested coefficient is 1/2.',
        ],
        0.5,
      ],
      [
        'Explain a jump value',
        'A periodic signal approaches three from the left and minus one from the right at a jump. Its value at the jump is set to seven. Where does its Fourier series converge there if the signal is piecewise smooth?',
        'Average the two one-sided limits.',
        [
          'The midpoint of the two limits is (3 − 1)/2 = 1. The Fourier series converges to one at the jump.',
          'Changing the single assigned value to seven leaves the integrals defining the coefficients unchanged. The limiting value is determined by the neighbouring values.',
        ],
      ],
    ],
    connection: [
      'dft',
      'The discrete transform replaces the integral over a period with a sum of equally spaced samples. Its coefficients depend on the sample count and the chosen normalisation.',
    ],
  },
  dft: {
    goal: 'Compute a short discrete Fourier transform, convert a bin index to frequency and check the conjugate symmetry of real inputs.',
    recall: [
      'What are the first four powers of −i, starting with power zero?',
      'They are 1, −i, −1 and i. The next power returns to one. These factors appear in the four-sample forward transform.',
    ],
    concept: [
      'Count cycles across the record',
      'A record of N samples taken at rate fₛ covers N sample intervals for the transform’s periodic interpretation. Bin k represents k cycles over that record, so adjacent bins are separated by fₛ/N hertz. The forward transform here sums without dividing by N. The inverse divides by N.',
      'For a real sequence, the coefficient at N − k is the conjugate of the one at k when 1 ≤ k < N. The two frequencies represent opposite rotation directions. A cosine aligned with a nonzero bin below half the sample rate splits equally between these two bins. Its amplitude is twice the magnitude of either coefficient divided by N.',
    ],
    comparison: {
      caption: 'Four samples at 40 Hz',
      columns: ['Bin k', 'Rotation per sample in the forward sum', 'Signal frequency'],
      rows: [
        ['0', '1', '0 Hz'],
        ['1', '−i', '10 Hz'],
        ['2', '−1', '20 Hz'],
        ['3', 'i', '−10 Hz'],
      ],
      observation:
        'The last bin represents −10 Hz because 30 Hz and −10 Hz differ by the sampling rate. Bins zero and two are their own conjugate partners.',
    },
    example: {
      title: 'Transform a four-sample record by hand',
      problem:
        'Find the unnormalised forward transform of x = [2, 1, 0, 1]. Interpret its mean and the cosine amplitude at bin one.',
      steps: [
        [
          'Add the samples',
          'At bin zero each phase factor is one. Divide the result by four to find the mean.',
          tex`X[0]=2+1+0+1=4`,
        ],
        [
          'Use the rotating weights',
          'At bin one, the weights are 1, −i, −1 and i. The imaginary terms cancel. The conjugate bin has the same real value.',
          tex`X[1]=2-i+0+i=2,\quad X[3]=2`,
        ],
        [
          'Check the alternating bin',
          'At bin two the weights are 1, −1, 1 and −1. The result is zero. The cosine amplitude at bin one is twice two divided by four.',
          tex`X[2]=2-1+0-1=0`,
        ],
      ],
      check:
        'The coefficients are [4, 2, 0, 2]. A mean of one plus a unit cosine at angle πn/2 gives the four original samples exactly.',
    },
    exercises: [
      [
        'Read the zero bin',
        'The samples are [3, −1, 2, 4]. What is the unnormalised value of X[0]?',
        'Every factor is one at zero frequency.',
        [
          'Add all four values, keeping the sign of the second sample.',
          'The sum is 3 − 1 + 2 + 4 = 8. The sample mean is two.',
        ],
        8,
      ],
      [
        'Locate a frequency',
        'A record has 32 samples at 160 Hz. What positive frequency in hertz corresponds to bin 5?',
        'Find the spacing between consecutive bins first.',
        [
          'The bin spacing is 160/32 = 5 Hz.',
          'Bin five gives 5 × 5 = 25 Hz. Its conjugate partner is bin 27 for a real signal.',
        ],
        25,
      ],
      [
        'Explain a pair',
        'A real eight-sample record has X[2] = 3 − 4i. Find X[6] and explain the relationship.',
        'The two indices add to eight.',
        [
          'For real input, the weights at the two indices are complex conjugates. The input values are unchanged by conjugation.',
          'Therefore X[6] = 3 + 4i. The two coefficients have equal magnitudes and opposite imaginary parts.',
        ],
      ],
    ],
    connection: [
      'roots-unity',
      'The weights in each transform bin are powers of one root of unity. Their full-cycle sum vanishes whenever the step is a nontrivial rotation.',
    ],
  },
  convolution: {
    goal: 'Compute the full output of a finite causal filter, account for boundary samples and predict the effect on a constant input.',
    recall: [
      'What is the average of the two readings 8 and 12?',
      'The sum is twenty. Dividing by two gives ten. This is a two-sample average with weight one half on each reading.',
    ],
    concept: [
      'Shift and scale one response at a time',
      'The impulse response h gives the output produced by one unit input at time zero. An input of size x[j] at index j contributes a copy of h shifted by j and multiplied by x[j]. Add the copies from all input indices to obtain the convolution.',
      'The same sum can be read by output position. For y[n], multiply h[0] by the current sample, h[1] by the previous one and so on. With zero padding, inputs outside a finite record contribute zero. For input length N and filter length M, the full output runs from zero through N + M − 2.',
    ],
    comparison: {
      caption: 'A constant input of six with different filters, away from the boundaries',
      columns: ['Filter weights', 'Weight sum', 'Output'],
      rows: [
        ['[1/2, 1/2]', '1', '6'],
        ['[1, −1]', '0', '0'],
        ['[1, 2, 1]', '4', '24'],
      ],
      observation:
        'The steady output equals the input times the sum of the weights. A weight sum of zero removes the constant component, while a sum of one preserves it.',
    },
    example: {
      title: 'Trace a two-tap smoothing filter',
      problem:
        'Apply h = [1/2, 1/2] to x = [2, 6, 4] with zero padding outside the input. Find all output samples, including the final one.',
      steps: [
        [
          'Set the boundary convention',
          'The causal filter uses the present and previous samples. At index zero the previous sample is zero.',
          tex`y[0]=\tfrac12(2+0)=1`,
        ],
        [
          'Compute the two interior outputs',
          'The next pairs are six with two and four with six. Each pair contributes its average.',
          tex`y[1]=4,\quad y[2]=5`,
        ],
        [
          'Keep the tail',
          'At index three the current input is zero but the preceding sample is four. The full output has four entries.',
          tex`y[3]=\tfrac12(0+4)=2`,
        ],
      ],
      check:
        'The sequence [1, 4, 5, 2] sums to twelve, the same as the input. Each input value contributes half to its own position and half to the next.',
    },
    exercises: [
      [
        'Evaluate one output',
        'For x = [1, 3, 2] and h = [2, −1], find y[1] using zero padding.',
        'Use the current sample at index one and its predecessor.',
        [
          'At index one the present value is three and the previous value is one.',
          'The output is 2 × 3 − 1 × 1 = 5.',
        ],
        5,
      ],
      [
        'Count the full output',
        'A zero-padded input has seven samples and a finite filter has four weights. How many samples are in the full linear convolution?',
        'The last possible output index is the sum of the two last indices.',
        [
          'The last input index is six and the last filter index is three. The last output index is nine.',
          'Counting from index zero gives ten output samples, or 7 + 4 − 1.',
        ],
        10,
      ],
      [
        'Choose a boundary convention',
        'A two-sample moving average acts on a constant signal of eight. Compare the first output using zero padding with the first output using a repeated starting value.',
        'Find the missing previous sample under each convention.',
        [
          'With zero padding the first average is (8 + 0)/2 = 4. With a repeated starting value it is (8 + 8)/2 = 8.',
          'Once both samples are inside the record, the output is eight under either convention. The difference is caused by the assumed earlier input.',
        ],
      ],
    ],
    connection: [
      'discrete-stability',
      'A finite filter uses a fixed number of past samples. A recursive system can also feed past outputs back into the update, creating a response that may persist or decay.',
    ],
  },
} satisfies ChapterText
