import {
  type ChapterGuides,
  guide,
  frame,
  graph,
  teal,
  blue,
  orange,
  ink,
  mist,
  peach,
  lilac,
  box,
  text,
  times,
  range,
  tau,
  pi,
  round,
  columns,
} from './paper.tsx'
import { alias } from '../labs/systems.tsx'
export default {
  sinusoids: guide(
    'Change phase without changing frequency',
    ['Phase (°)', -180, 180, 5, 60],
    (n) => {
      const p = graph(0, 2, -1.2, 1.2, 0.5, 0.5),
        f = (t: number) => Math.cos(tau * t + (n * pi) / 180)
      return frame(
        p.draw(
          <>
            {p.curve((t) => Math.cos(tau * t), blue, 0, 2, true, 2)}
            {p.curve(f)}
            {p.dot(0, f(0))}
          </>,
        ),
        'Shift in time = ' + round(-n / 360, 4) + ' s',
        'Both waves make one cycle per second. The dashed reference peaks at time zero. The green wave begins at ' +
          round(f(0), 3) +
          '.',
      )
    },
    'Picture a point rotating uniformly around a circle. Its horizontal coordinate moves back and forth. The radius sets the amplitude, the turns per second set the frequency and the initial angle sets the phase.',
    'One turn adds 2π radians. For frequency f, each second adds 2πf to the angle. A phase added inside a cosine can be rewritten as a shift in time by factoring out 2πf. A positive phase advances the peak of a wave of positive frequency.',
    'Two waves can have the same starting height and opposite directions of motion. Compare the signs of their initial slopes. Labelling the time axis also matters. A graph in milliseconds changes the numerical frequency scale.',
    'For y(t) = 3 cos(8πt − π/3), find the period, the first positive time of a maximum and the first zero after that maximum. Time is measured in seconds.',
    'A maximum occurs when the angle reaches zero modulo a whole turn. A zero follows one quarter-period later.',
    [
      'The angular frequency is 8π rad/s, so the frequency is 4 Hz and the period is 1/4 s.',
      'The first maximum occurs at 8πt = π/3, giving t = 1/24 s.',
      'Add one quarter-period, 1/16 s. The zero is at 5/48 s, about 0.1042 s.',
    ],
  ),
  'sampling-rate': guide(
    'Make two waves share their samples',
    ['Samples per second', 3, 24, 1, 10],
    (s) => {
      const p = graph(0, 1, -1.3, 1.3, 0.2, 0.5),
        f = (t: number) => Math.cos(7 * tau * t),
        a = alias(7, s)
      return frame(
        p.draw(
          <>
            {p.curve(f, teal, 0, 1, false, 2.6)}
            {a !== 7 && p.curve((t) => Math.cos(a * tau * t), blue, 0, 1, true, 2.3)}
            {times(s + 1, (i) => p.dot(i / s, f(i / s), orange, 4.5))}
          </>,
        ),
        '7 Hz sampled at ' + s + ' Hz · apparent ' + a + ' Hz',
        s < 14
          ? 'The lower-frequency dashed cosine meets all the same orange samples. The original frequency cannot be inferred from these values alone.'
          : s === 14
            ? 'This is the boundary. A sine with zero initial phase would give all zeros here.'
            : 'The source now lies strictly below half the sample rate. Assume no higher-frequency content enters the sampler.',
      )
    },
    'A sample is a measurement at a chosen time. With s measurements per second the nth sample occurs at n/s. Substitution into a cosine turns the continuous frequency into an angle step per sample.',
    'Adding any whole multiple of s to the source frequency adds a whole number of turns at every sample. Cosine also gives equal readings for opposite angles. Reduce the frequency by a nearby multiple of s and take the magnitude to locate a representative between zero and s/2.',
    'Increasing the sampling rate after recording cannot separate waves that already produced identical data. Before recording, a band-limiting filter and an adequate rate help exclude unwanted aliases.',
    'A cosine of unknown nonnegative frequency below 20 Hz is sampled at 12 Hz and appears as 2 Hz. Sampling the same signal at 15 Hz gives an apparent 1 Hz. Find the original frequency.',
    'List frequencies of the form 12k ± 2 within the allowed range. Test each against the second observation.',
    [
      'Below 20 Hz, the first observation allows 2 Hz, 10 Hz and 14 Hz.',
      'At 15 Hz sampling these produce apparent frequencies 2 Hz, 5 Hz and 1 Hz respectively.',
      'Only 14 Hz satisfies both observations. The upper bound on the true frequency is essential to this conclusion.',
    ],
  ),
  orthogonality: guide(
    'Measure overlap with a reference wave',
    ['Test frequency k', 1, 6, 1, 3],
    (k) => {
      const p = graph(0, 1, -1.1, 1.1, 0.2, 0.5),
        f = (x: number) => Math.cos(tau * 2 * x) * Math.cos(tau * k * x)
      return frame(
        p.draw(
          <>
            {p.area((x) => Math.max(0, f(x)), 0, 1, mist)}
            {p.area((x) => Math.min(0, f(x)), 0, 1, '#ffd6bd')}
            {p.curve(f, teal, 0, 1, false, 2.4)}
          </>,
        ),
        'Average product = ' + (k === 2 ? '0.5' : '0'),
        k === 2
          ? 'Both factors are the same, so the product is a square. Its mean over the full second is one half.'
          : 'Multiply cos(4πt) by cos(2πkt). Over a whole second the positive and negative areas cancel.',
      )
    },
    'The dot product of finite vectors adds pairwise products. For continuous signals, integrate their pointwise product over a fixed interval. If the integral is zero, the signals are orthogonal on that interval.',
    'The product of two cosines is half the sum of cosines at the difference and sum frequencies. Distinct positive integer frequencies complete whole cycles over one second. Both resulting integrals vanish. With matching frequencies the difference term becomes the constant one and survives averaging.',
    'Orthogonality depends on the interval and weighting. Cropping an observation partway through a cycle can leave a nonzero overlap. This is one source of energy spreading between frequency bins.',
    'Let s(t) = 2 + 3 cos(4πt) − 5 sin(6πt). Over one second, recover the cosine coefficient by a projection and find the mean squared signal value.',
    'Multiply by the matching cosine and integrate. For the squared signal, all mixed terms integrate to zero.',
    [
      'Only the matching cosine term contributes to the projection. Its integral is 3/2. Divide by the reference energy 1/2 to recover the coefficient 3.',
      'The constant contributes 2² = 4 to the mean square. The cosine contributes 9/2 and the sine contributes 25/2.',
      'The mean square is 4 + 4.5 + 12.5 = 21. The root mean square is √21.',
    ],
  ),
  'fourier-series': guide(
    'Assemble a square wave',
    ['Odd harmonics', 1, 12, 1, 4],
    (n) => {
      const p = graph(0, 1, -1.45, 1.45, 0.25, 0.5)
      const f = (x: number) =>
        (4 / pi) * range(n).reduce((sum, i) => sum + Math.sin(tau * (2 * i + 1) * x) / (2 * i + 1), 0)
      return frame(
        p.draw(
          <>
            {p.ray(0, 1, 0.5, 1, blue, true, 2)}
            {p.ray(0.5, -1, 1, -1, blue, true, 2)}
            {p.curve(f, teal, 0, 1, false, 2.5)}
            {p.dot(0.5, 0)}
          </>,
        ),
        'Highest harmonic ' + (2 * n - 1) + ' · centre value 0',
        'The green sum uses sine terms with odd frequencies. Extra terms narrow the transition. Watch the overshoot persist near the jump.',
      )
    },
    'Start with a periodic signal and choose one complete period. A Fourier series uses a constant and sine and cosine waves at integer multiples of the fundamental frequency. Each coefficient tells you how much of a particular wave is present.',
    'The reference square wave takes value one over the first half-period and minus one over the second. Its mean is zero. The half-period sign reversal removes even harmonics, and odd symmetry leaves sine terms. Integrating against the kth sine gives 4/(πk) for odd positive k.',
    'At a jump this series converges to the midpoint of the limiting values. Nearby overshoot persists even when many terms are added. The region containing it narrows. This behaviour is called the Gibbs phenomenon.',
    'A square wave of period 1 equals +1 for 0 < t < 1/2 and −1 for 1/2 < t < 1. Keep just its first and third Fourier harmonics. Evaluate the approximation at t = 1/4. Find the fraction of the unit mean square captured by these two terms.',
    'The sine values are 1 and −1 at the chosen time. For energy use orthogonality and the mean square of a sine.',
    [
      'The value is (4/π)(1 − 1/3) = 8/(3π) ≈ 0.849.',
      'The mean squared contribution is (1/2)(4/π)² + (1/2)(4/(3π))² = 80/(9π²).',
      'This is about 90.06% of the original mean square. A good average fit can still have visible local errors.',
    ],
  ),
  dft: guide(
    'Move a tone between DFT bins',
    ['Cycles in 16 samples', 1, 7, 0.25, 3.5],
    (f) => {
      const v = range(9).map((k) => {
        let re = 0,
          im = 0
        for (let i = 0; i < 16; i++) {
          const y = Math.cos((tau * f * i) / 16)
          re += y * Math.cos((tau * k * i) / 16)
          im -= y * Math.sin((tau * k * i) / 16)
        }
        return Math.hypot(re, im) / 16
      })
      return frame(
        columns(v, range(9), v.indexOf(Math.max(...v)), 0.6, 2),
        'Largest |X[k]|/16 ≈ ' + round(Math.max(...v), 3),
        Number.isInteger(f)
          ? 'A whole number of cycles fits the window. A real cosine produces two matching peaks. Only bins 0 through 8 are shown.'
          : 'A fractional cycle count does not match one basis wave. Its projection spreads across several bins in this rectangular window.',
      )
    },
    'The discrete Fourier transform compares a list of N samples with N rotating reference sequences. Bin k makes k complete turns over the length of the record. A matching pattern adds coherently after multiplication by the conjugate rotation.',
    'At a sample rate fₛ the record lasts N/fₛ seconds in the DFT convention. Adjacent bins differ by fₛ/N Hz. For a real sequence, bins k and N − k have conjugate coefficients. A cosine that fits the window usually splits its amplitude between these two bins.',
    'Adding zeros to the end gives a more finely sampled spectrum of the same record. It does not create more measured time or automatically separate two close tones. Check the definition of amplitude scaling before comparing different plots.',
    'For 16 samples at 80 Hz, let x[n] = 2 + 3 cos(2π·3n/16). Which unnormalised DFT coefficients are nonzero? What physical frequency does the cosine represent?',
    'The constant occupies bin zero. Write cosine as two complex exponentials of equal amplitude.',
    [
      'The bin spacing is 80/16 = 5 Hz. Three cycles per record correspond to 15 Hz.',
      'The constant term sums to X[0] = 16 × 2 = 32. The two exponential terms each carry amplitude 3/2.',
      'Thus X[3] = X[13] = 16 × 3/2 = 24. The other bins vanish by orthogonality.',
    ],
  ),
  convolution: guide(
    'Slide a three-sample filter',
    ['Output index n', 0, 8, 1, 3],
    (n) => {
      const x = [1, 3, 2, 6, 4, 1, 2],
        h = [0.25, 0.5, 0.25],
        get = (i: number) => x[i] ?? 0
      const y = (i: number) => h.reduce((total, w, j) => total + w * get(i - j), 0)
      return frame(
        <>
          {text(30, 23, 'Input with zero padding', teal, 16, 'start')}
          {times(11, (i) => {
            const k = i - 2
            return (
              <>
                {box(30 + 42 * i, 41, 39, 42, k <= n && k >= n - 2 ? peach : mist)}
                {text(50 + 42 * i, 63, get(k), ink, 17)}
                {k <= n && k >= n - 2 && text(50 + 42 * i, 103, ['¼', '½', '¼'][n - k], orange, 19)}
              </>
            )
          })}
          {text(30, 143, 'Output', blue, 16, 'start')}
          {times(9, (i) => (
            <>
              {box(114 + 42 * i, 164, 39, 42, i === n ? lilac : mist)}
              {text(134 + 42 * i, 186, y(i), ink, 13)}
            </>
          ))}
        </>,
        'y[' + n + '] = ' + get(n) + ' × ¼ + ' + get(n - 1) + ' × ½ + ' + get(n - 2) + ' × ¼ = ' + y(n),
        'Each output combines the current input, the previous one with twice the weight and the one before that. Values outside the original record are zero.',
      )
    },
    'An impulse is a single unit sample surrounded by zeros. A linear time-invariant system responds to a scaled and shifted impulse with its own scaled and shifted response. Any finite sequence can be assembled from those impulses.',
    'Add all the shifted responses at one output index n. The input at n − k contributes x[n − k] multiplied by h[k]. Summing over k gives convolution. Our three weights sum to one, so a long constant segment keeps its height once all three samples lie inside the segment.',
    'The indexing matters for an asymmetric filter. Convolution uses x[n − k]. Correlation shifts a comparison in a different way. Near a record boundary, different padding rules can produce different answers even with the same weights.',
    'Convolve [2, 0, 4] with the causal filter [1, −1], assuming zeros outside the lists. Why does the complete output sum to zero? What would you miss by stopping at the final input sample?',
    'The filter takes the current input minus the previous one. Include the return to zero.',
    [
      'The first three outputs are 2 − 0 = 2, 0 − 2 = −2 and 4 − 0 = 4.',
      'At the next index the input is zero, giving 0 − 4 = −4. The full output is [2, −2, 4, −4].',
      'Adding the differences cancels every original sample. Truncating at the final input omits the last −4 and leaves a misleading total of 4.',
    ],
  ),
} satisfies ChapterGuides
