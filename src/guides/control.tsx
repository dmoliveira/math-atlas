import {
  type ChapterGuides,
  type Point,
  guide,
  frame,
  graph,
  teal,
  blue,
  orange,
  ink,
  mist,
  peach,
  box,
  arrow,
  line,
  text,
  times,
  range,
  round,
} from './paper.tsx'
export default {
  'first-order': guide(
    'See one time constant',
    ['Time constant τ (s)', 0.2, 3, 0.1, 1],
    (t) => {
      const p = graph(0, 6, 0, 1.1, 1, 0.25),
        f = (s: number) => 1 - Math.exp(-s / t)
      return frame(
        p.draw(
          <>
            {p.ray(0, 1, 6, 1, blue, true, 1.6)}
            {p.curve(f)}
            {p.ray(t, 0, t, f(t), orange, true)}
            {p.ray(0, f(t), t, f(t), orange, true)}
            {p.dot(t, f(t))}
          </>,
        ),
        'At ' + t + ' s, output ≈ 0.6321',
        'The target is one. Changing τ changes the time scale. After one τ the remaining gap is always exp(−1), about 36.8% of its starting value.',
      )
    },
    'A first-order system has one independent state in this model. After a fixed input change, the current slope is proportional to the difference between the final value and the current value. A large gap produces a fast initial response.',
    'Let the final value be K. Solving τy′ + y = K gives y(t) = K + (y(0) − K) exp(−t/τ) for positive τ. Each elapsed time constant multiplies the remaining error by the same factor. Gain controls the final size and the time constant controls the approach.',
    'The 63.2% rule applies to the change between the initial and final levels. For a response starting at five and ending at nine, apply it to the four-unit gap. Multiplying the final level alone would give the wrong reading.',
    'A first-order response rises from 2 to 10. After 3 seconds it has reached 6. Estimate the time constant and the first time it lies within 2% of the initial gap from the final value.',
    'The remaining gap has halved by 3 seconds. Solve one exponential ratio for τ and another for the desired tolerance.',
    [
      'The initial gap is 8 and the gap at three seconds is 4. Therefore exp(−3/τ) = 1/2, so τ = 3/ln 2 ≈ 4.328 s.',
      'Within 2% means a remaining gap at most 0.16. The fraction condition is exp(−t/τ) ≤ 0.02.',
      'The earliest time is τ ln 50 ≈ 16.932 s. This agrees with a little more than five half-lives.',
    ],
  ),
  laplace: guide(
    'Weight the future before integrating',
    ['Real value of s', 0, 4, 0.25, 1],
    (s) => {
      const p = graph(0, 5, 0, 1.1, 1, 0.25),
        f = (t: number) => Math.exp(-(1 + s) * t)
      return frame(
        p.draw(
          <>
            {p.area(f, 0, 5, mist)}
            {p.curve((t) => Math.exp(-t), blue, 0, 5, true, 2)}
            {p.curve(f)}
          </>,
        ),
        'Full transform = 1/(1 + ' + s + ') ≈ ' + round(1 / (1 + s), 4),
        'The original signal is exp(−t). Multiplying by exp(−st) reduces the influence of late times. Shading shows the first five seconds of an integral that continues to infinity.',
      )
    },
    'A Laplace transform turns a time function into a function of a new variable s. In this experiment s is real. Weight the signal by exp(−st) and integrate from zero to infinity. Large positive s emphasises early behaviour.',
    'Integration by parts changes the transform of a derivative into sY(s) − y(0), assuming the weighted boundary at infinity vanishes. This turns a linear differential equation into algebra while keeping the initial condition visible. Complex values of s also describe oscillatory weighting.',
    'Always state where the integral converges. For exp(at) the transform 1/(s − a) requires the real part of s to exceed a. Substitution outside that region need not represent the original integral.',
    'Solve y′ + 2y = 6 with y(0) = 1 using a one-sided Laplace transform. Verify the solution by checking its initial value and its late-time behaviour.',
    'Transform the constant as 6/s. Split the rational expression into terms with denominators s and s + 2.',
    [
      'The transformed equation is sY − 1 + 2Y = 6/s. Thus Y = (s + 6)/(s(s + 2)).',
      'Partial fractions give Y = 3/s − 2/(s + 2). Inverting term by term gives y(t) = 3 − 2 exp(−2t).',
      'At zero the value is 1. At large times it tends to 3, the equilibrium found from 2y = 6.',
    ],
  ),
  poles: guide(
    'Move a real pole across zero',
    ['Real pole p', -2, 1, 0.1, -0.5],
    (p) => {
      const g = graph(0, 3, 0, 4, 0.5, 1),
        f = (t: number) => Math.exp(p * t)
      return frame(
        g.draw(
          <>
            {g.ray(0, 1, 3, 1, blue, true, 1.5)}
            {g.curve(f)}
            {f(3) <= 4 && g.dot(3, f(3))}
          </>,
        ),
        'exp(3p) ≈ ' + round(f(3), 4),
        p === 0
          ? 'The mode stays constant. It does not decay.'
          : p < 0
            ? 'The mode decays because the pole lies to the left of zero.'
            : 'The mode grows exponentially. Large values can rise above the visible vertical range.',
      )
    },
    'A pole of a rational transfer function is a denominator zero that remains after common factors have been removed. For a simple factor 1/(s − p), the corresponding causal time response contains exp(pt).',
    'For a complex pole p = a + ib, the response combines exp(at) with a rotation at angular frequency b. Negative a shrinks the envelope. Positive a makes it grow. A repeated pole can add powers of time. These observations connect a diagram in the complex plane to the shape of a transient.',
    'Cancellation in a transfer function can hide an internal mode. Input-output stability and internal stability are separate questions. A simple pole at zero also produces a persistent mode and requires special care in stability claims.',
    'Compare the free responses associated with denominator factors (s + 2)² + 9 and (s − 1)² + 9. Find the poles, oscillation period and envelope multiplier after one period.',
    'The squared bracket must equal −9. A conjugate pair a ± 3i has envelope exp(at).',
    [
      'The first pair is −2 ± 3i and the second is 1 ± 3i. Both have angular frequency 3 rad/s.',
      'The common period is 2π/3 seconds. In one period the first envelope is multiplied by exp(−4π/3) ≈ 0.0152.',
      'The second envelope is multiplied by exp(2π/3) ≈ 8.12. Matching oscillation frequencies do not imply matching stability.',
    ],
  ),
  feedback: guide(
    'Close a negative feedback loop',
    ['Loop gain K', 0, 9, 0.25, 3],
    (k) => {
      const y = k / (1 + k),
        e = 1 - y
      return frame(
        <>
          {text(42, 38, 'Target', ink, 16)}
          {text(42, 80, '1', teal, 21)}
          {arrow(58, 80, 109, 80, ink)}
          {box(116, 58, 54, 45, mist)}
          {text(143, 82, 'Σ', teal, 21)}
          {arrow(174, 80, 274, 80, ink)}
          {text(224, 54, round(e, 3), orange, 17)}
          {box(281, 55, 93, 51, peach)}
          {text(327, 83, '× ' + k, ink, 18)}
          {arrow(377, 80, 471, 80, ink)}
          {text(442, 48, 'Output', ink, 16)}
          {line(417, 80, 417, 176, blue)}
          {line(417, 176, 143, 176, blue)}
          {arrow(143, 176, 143, 109, blue)}
          {text(118, 129, '−', blue, 21)}
          {text(277, 203, 'Return ' + round(y, 3), blue, 18)}
        </>,
        'Output ' + round(y, 4) + ' · error ' + round(e, 4),
        'In this static model, subtract output from a unit target. Multiply the difference by K to obtain the same output carried around the loop.',
      )
    },
    'Feedback compares what you want with what you have. For a target r and measured output y, the error is r − y. Proportional control turns the error into an input. The plant is the part of the model that turns the input into an output.',
    'With combined static gain K and unity feedback, y = K(r − y). Rearranging gives (1 + K)y = Kr. The ratio from target to output is K/(1 + K), and the remaining error is r/(1 + K). The equations must hold simultaneously at equilibrium.',
    'This static calculation predicts a final balance only if the dynamics reach it. Delays, saturation and additional modes can change stability. Increasing gain on the basis of steady-state error alone is insufficient.',
    'In a static model, a constant disturbance d is added at the output, giving y = K(r − y) + d. Find the response to d and compare K = 1 with K = 9 for a disturbance of 0.2.',
    'Collect all terms in y first. Compare the output with the no-disturbance value at the same target.',
    [
      'Solving gives y = Kr/(1 + K) + d/(1 + K). The disturbance contribution is d/(1 + K).',
      'At K = 1 the output shift is 0.1. At K = 9 it is 0.02, five times smaller.',
      'The target contribution also changes, from r/2 to 0.9r. This calculation concerns static gain and cannot determine the transient response.',
    ],
  ),
  pid: guide(
    'Separate the three controller terms',
    ['Time t (s)', 0, 4, 0.1, 1.5],
    (t) => {
      const p = graph(0, 4, -1, 2, 1, 0.5),
        P = (x: number) => 2 * Math.exp(-x),
        I = (x: number) => 1 - Math.exp(-x),
        D = (x: number) => -0.5 * Math.exp(-x)
      return frame(
        p.draw(
          <>
            {p.curve(P)}
            {p.curve(I, blue)}
            {p.curve(D, orange)}
            {p.ray(t, -0.8, t, 2, ink, true, 1.5)}
            {p.dot(t, P(t), teal)}
            {p.dot(t, I(t), blue)}
            {p.dot(t, D(t), orange)}
          </>,
        ),
        'P ' + round(P(t), 3) + ' · I ' + round(I(t), 3) + ' · D ' + round(D(t), 3),
        'For the prescribed error exp(−t), green follows the present error, blue accumulates its history and orange measures the falling rate. Their sum is ' +
          round(P(t) + I(t) + D(t), 3) +
          '.',
      )
    },
    'The proportional term responds to present error. The integral term keeps a running signed area of earlier errors. The derivative term responds to how quickly the error changes. The gains turn quantities with different units into contributions to a common control signal.',
    'For an error exp(−t) and gains 2, 1 and 0.5, the three contributions are 2 exp(−t), 1 − exp(−t) and −0.5 exp(−t). As the current error fades, the integral remembers a nonzero history. This illustration uses a prescribed error so each term can be studied in isolation.',
    'A derivative can amplify rapid measurement noise. An integrator can accumulate error while an actuator is already at its limit. Practical designs need filtering, limits and a way to handle integral windup.',
    'A simulated PI controller uses Kp = 2 and Ki = 0.5. The error is 3 for two seconds and then −1 for four seconds. The integral starts at zero. Compare the output just before and just after the switch, then at six seconds.',
    'The integral is continuous across a finite jump in error. The proportional term responds immediately.',
    [
      'Before the switch the integral is 6. The output is 2 × 3 + 0.5 × 6 = 9.',
      'Just after the switch the accumulated error is still 6, giving −2 + 3 = 1.',
      'After four more seconds the integral is 6 − 4 = 2. The output is −2 + 1 = −1.',
    ],
  ),
  'discrete-stability': guide(
    'Follow a sampled error',
    ['Error multiplier a', -1.3, 1.3, 0.05, -0.8],
    (a) => {
      const p = graph(0, 10, -2, 2, 2, 1),
        points: Point[] = range(11).map((i) => [i, a ** i])
      return frame(
        p.draw(
          <>
            {p.path(points, blue, 'none', 2.4, true)}
            {times(11, (i) => p.dot(...points[i], orange, 4))}
          </>,
        ),
        'After 10 steps, error ≈ ' + round(a ** 10, 5),
        Math.abs(a) < 1
          ? 'The magnitude decreases. Negative factors alternate the sign.'
          : Math.abs(a) === 1
            ? 'The magnitude stays fixed. This starting error never decays.'
            : 'The error grows and eventually leaves the plotting window.',
      )
    },
    'A repeated update xₖ₊₁ = axₖ + b has a fixed point where the next value equals the present one. For a ≠ 1 this point is b/(1 − a). Subtract the fixed point from each iterate and only the multiplier remains.',
    'The deviation follows eₖ₊₁ = aeₖ, so after k steps it equals aᵏe₀. Every starting error decays precisely when |a| < 1. A negative multiplier alternates the side of the target. The boundary cases keep their magnitude and require separate interpretation.',
    'Continuous stability uses the real parts of poles. A discrete update uses the magnitudes of its multipliers. A large negative real number can describe rapid continuous decay and an unstable discrete factor.',
    'An Euler simulation of y′ = −y + 4(1 − y) uses time step h. Find the fixed point and all positive steps giving convergence. Compare h = 0.3 and h = 0.5.',
    'Collect y in the rate law. One update is yₖ₊₁ = yₖ + h(4 − 5yₖ).',
    [
      'The equilibrium is 4/5. Subtracting it from the update gives the multiplier 1 − 5h.',
      'The condition |1 − 5h| < 1 gives 0 < h < 0.4.',
      'With h = 0.3 the multiplier is −0.5 and errors alternate while shrinking. With h = 0.5 the multiplier is −1.5 and generic errors grow.',
    ],
  ),
} satisfies ChapterGuides
