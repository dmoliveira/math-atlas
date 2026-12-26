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
  arrow,
  box,
  line,
  text,
  times,
  range,
  pi,
  round,
} from './paper.tsx'
import { spring } from '../labs/systems.tsx'
export default {
  'rate-laws': guide(
    'Follow the slopes from a starting value',
    ['Initial value', 0, 6, 0.25, 5],
    (a) => {
      const p = graph(0, 5, 0, 6, 1, 1),
        f = (t: number) => 2 + (a - 2) * Math.exp(-t)
      return frame(
        p.draw(
          <>
            {times(11, (i) =>
              times(7, (j) => {
                const x = i / 2,
                  d = (2 - j) * 0.1
                return p.ray(x - 0.1, j - d, x + 0.1, j + d, '#9bb6ad', false, 2)
              }),
            )}
            {p.ray(0, 2, 5, 2, blue, true, 1.5)}
            {p.curve(f)}
            {p.dot(0, a)}
          </>,
        ),
        'y(0) = ' + a + ' · y(5) ≈ ' + round(f(5), 4),
        'The little segments show y′ = 2 − y. Above two, slopes are negative. Below two, they are positive. At two the solution stays level.',
      )
    },
    'A differential equation specifies the rate at a state, rather than giving every future value directly. A short line segment at each point sketches the slope that any solution passing there must follow. An initial condition selects a starting point.',
    'For y′ = 2 − y, the difference z = y − 2 obeys z′ = −z. Its solution is z(0) exp(−t). Restoring the offset gives y(t) = 2 + (y(0) − 2) exp(−t). Differentiate this expression and substitute it back to verify both the law and the initial value.',
    'The horizontal coordinate usually represents time. The slope gives change per time, so check that any coefficient multiplying a state carries the correct reciprocal time unit. A rate law alone can describe many trajectories.',
    'A tank receives material at 6 kg per hour and removes 0.3 times its current mass per hour. Starting from 5 kg, find the equilibrium and the time required to reach 17 kg.',
    'Set the net rate to zero, then track the difference from equilibrium.',
    [
      'The balance is m′ = 6 − 0.3m. At equilibrium m = 20 kg. The initial gap is 15 kg.',
      'The gap follows 15 exp(−0.3t), so reaching 17 kg leaves a gap of 3 kg. Solve exp(−0.3t) = 1/5.',
      'The time is ln(5)/0.3 ≈ 5.365 hours. It takes infinitely long to reach 20 exactly in this model.',
    ],
  ),
  separation: guide(
    'Read a half-life from a curve',
    ['Half-life (time units)', 0.5, 4, 0.25, 2],
    (h) => {
      const p = graph(0, 8, 0, 100, 1, 25),
        f = (x: number) => 100 * 2 ** (-x / h)
      return frame(
        p.draw(
          <>
            {p.curve(f)}
            {p.ray(0, 50, h, 50, blue, true)}
            {p.ray(h, 0, h, 50, blue, true)}
            {p.dot(h, 50)}
            {p.dot(2 * h, 25)}
          </>,
        ),
        'Decay coefficient ≈ ' + round(Math.LN2 / h, 4),
        'At time ' +
          h +
          ' the amount is 50. At time ' +
          2 * h +
          ' it is 25. Successive halvings require equal intervals.',
      )
    },
    'In proportional decay, a larger amount loses more per unit time. Write y′ = −ky with k positive. Over any interval where y is positive, dividing by y separates the state variable from time.',
    'The left side y′/y is the derivative of ln y. Integrate to obtain ln y = −kt + C. Exponentiation and the initial condition give y(t) = y(0) exp(−kt). A half-life h satisfies exp(−kh) = 1/2, so k = ln 2/h.',
    'Dividing by a function of the state can remove constant solutions. Check the zeros of that factor separately. For proportional decay, y = 0 for all time also solves the original equation.',
    'A quantity falls from 90 to 60 in 4 hours according to proportional decay. Find its half-life. When will it first drop to 20?',
    'Use the ratio 60/90 to determine the coefficient before solving for each target time.',
    [
      'The four-hour multiplier is 2/3. Therefore k = ln(3/2)/4 per hour.',
      'The half-life is ln 2 divided by k, about 6.838 hours.',
      'For 20 the remaining fraction is 2/9. The time is ln(9/2)/k ≈ 14.838 hours. Check that two four-hour intervals followed by a half-life turn 90 into 20.',
    ],
  ),
  equilibria: guide(
    'Start above or below equilibrium',
    ['Initial population', 0, 16, 1, 3],
    (a) => {
      const p = graph(0, 6, 0, 16, 1, 4),
        f = (x: number) => (a === 0 ? 0 : 10 / (1 + (10 / a - 1) * Math.exp(-x)))
      return frame(
        p.draw(
          <>
            {p.ray(0, 10, 6, 10, blue, true)}
            {p.curve(f)}
            {p.dot(0, a)}
            {p.dot(6, f(6), blue)}
          </>,
        ),
        'Initial rate = ' + round(a * (1 - a / 10)),
        a === 0
          ? 'Exactly zero stays at zero, yet any small positive population grows away from it.'
          : 'The model y′ = y(1 − y/10) drives positive populations towards ten. At ten the rate is zero.',
      )
    },
    'An equilibrium is a state that stays unchanged. For y′ = f(y), set f(y) equal to zero to find candidates. Check the direction of motion on either side. Positive f moves a solution towards larger y and negative f towards smaller y.',
    'Near a root a with a nonzero derivative, a small perturbation e behaves approximately like e′ = f′(a)e. A negative derivative damps the change, while a positive one amplifies it. The logistic example has two constant states. Their surroundings make them behave very differently.',
    'A zero derivative at an equilibrium leaves the linear test inconclusive. The laws y′ = −y³ and y′ = y³ both have zero slope at zero, yet their nearby arrows point in opposite directions.',
    'Classify the equilibria of y′ = y(y − 2)(4 − y). Predict the long-term values from initial states 1 and 3.',
    'Mark each zero on a line. Test the sign of the product in each remaining interval.',
    [
      'The roots are 0, 2 and 4. Below zero the product is positive. Between 0 and 2 it is negative. Between 2 and 4 it is positive. Above 4 it is negative.',
      'The arrows point towards 0 and 4 and away from 2. The outer two are attracting and the middle one repelling.',
      'Starting at 1 the solution decreases to 0. Starting at 3 it increases to 4. Starting exactly at 2 would leave it there.',
    ],
  ),
  'euler-step': guide(
    'Replace a curve by short steps',
    ['Number of steps', 2, 24, 1, 5],
    (n) => {
      const p = graph(0, 4, -1.1, 1.1, 1, 0.5),
        h = 4 / n
      const steps: Point[] = range(n + 1).map((i) => [h * i, (1 - h) ** i])
      return frame(
        p.draw(
          <>
            {p.curve((x) => Math.exp(-x), teal)}
            {p.path(steps, blue, 'none', 2.4, true)}
            {times(n + 1, (i) => p.dot(...steps[i], orange, 4))}
          </>,
        ),
        'Step ' + round(h, 3) + ' · y(4) ≈ ' + round((1 - h) ** n, 5),
        'Euler multiplies the current value by ' +
          round(1 - h, 4) +
          ' each step. The exact decay ends at ' +
          round(Math.exp(-4), 5) +
          '. A large step can even reverse the sign.',
      )
    },
    'The derivative is a local direction and speed. Euler’s method takes a short straight step in that direction, then recomputes the rate at the new point. Starting with y₀, update both time and state together.',
    'For y′ = −y the step gives yₙ₊₁ = (1 − h)yₙ. The exact multiplier is exp(−h), whose first two terms are 1 − h. The omitted terms are of order h² per step. Over a fixed duration, many such steps usually leave an overall error of order h for a smooth stable problem.',
    'An accurate continuous model can produce an unstable numerical sequence. For this equation a step above two gives |1 − h| > 1. The discretised amplitude grows even though the exact solution decays.',
    'Apply Euler to y′ = −4y with y(0) = 1. Find all positive step sizes for which the approximation tends to zero. Which give decay without changing sign, allowing a step directly to zero?',
    'Express the nth value as a power of the one-step multiplier. Examine its magnitude and sign separately.',
    [
      'The multiplier is 1 − 4h. Convergence to zero requires −1 < 1 − 4h < 1, which gives 0 < h < 1/2.',
      'To avoid sign changes also impose 1 − 4h ≥ 0. This gives 0 < h ≤ 1/4.',
      'At h = 1/4 one step lands at zero. At h = 1/2 the sequence alternates forever with constant magnitude.',
    ],
  ),
  oscillation: guide(
    'Exchange motion and stored energy',
    ['Phase (°)', 0, 360, 5, 60],
    (n) => {
      const a = (n * pi) / 180,
        x = Math.cos(a),
        v = -Math.sin(a),
        u = 257 + 153 * x
      return frame(
        <>
          {line(65, 69, 449, 69, '#a4bab1', 2)}
          {line(257, 20, 257, 113, ink, 1.5, true)}
          {box(u - 18, 51, 36, 36, teal)}
          {arrow(u, 36, u + 58 * v, 36, orange, 3)}
          {text(43, 145, 'Potential', teal, 17, 'start')}
          {text(476, 145, 'Kinetic', blue, 17, 'end')}
          {box(43, 166, 433, 35, blue, 0)}
          {box(43, 166, 433 * x * x, 35, teal, 0)}
        </>,
        'Position ' + round(x, 3) + ' · velocity ' + round(v, 3),
        'With unit mass, stiffness and amplitude, the energy fractions are ' +
          round(100 * x * x, 1) +
          '% potential and ' +
          round(100 * v * v, 1) +
          '% kinetic. Their sum stays constant.',
      )
    },
    'Move a mass to one side of equilibrium. A linear spring pulls it back with force proportional to displacement. At the centre the force vanishes, yet the moving mass continues past it. The reversed force then slows it down.',
    'Newton’s law gives mx″ = −kx. A cosine with angular frequency ω has second derivative −ω² times itself. Comparing the two equations gives ω = √(k/m). At maximum displacement all the energy is stored in the spring. At zero displacement it is kinetic.',
    'Angular frequency is in radians per second. The frequency in full cycles per second is smaller by a factor of 2π. The period is 2π/ω. A frequency of one radian per second takes more than six seconds per cycle.',
    'In an ideal model a mass of 2 kg hangs on a spring of stiffness 18 N/m. It starts 0.4 m from equilibrium at rest. Find its maximum speed, total energy and first time through equilibrium.',
    'Use x(t) = A cos(ωt). Differentiate to find speed and locate the first zero of cosine.',
    [
      'The angular frequency is √(18/2) = 3 rad/s. The speed amplitude is Aω = 0.4 × 3 = 1.2 m/s.',
      'The energy is kA²/2 = 18 × 0.16/2 = 1.44 J. Kinetic energy at maximum speed gives the same result.',
      'The first crossing has 3t = π/2, hence t = π/6 ≈ 0.524 s.',
    ],
  ),
  damping: guide(
    'Change the damping ratio',
    ['Damping ratio ζ', 0, 2, 0.05, 0.3],
    (d) => {
      const p = graph(0, 5, -1, 1.1, 1, 0.5)
      return frame(
        p.draw(
          <>
            {p.curve((t) => spring(t, 1, 3), blue, 0, 5, true, 2)}
            {p.curve((t) => spring(t, d, 3))}
            {p.dot(1, spring(1, d, 3))}
          </>,
        ),
        (d === 0 ? 'Undamped' : d < 1 ? 'Underdamped' : d === 1 ? 'Critical' : 'Overdamped') +
          ' · x(1) ≈ ' +
          round(spring(1, d, 3), 4),
        'The dashed reference is critically damped. Both models start at displacement one and zero velocity. Compare crossings and the time to settle.',
      )
    },
    'Add a force opposite to velocity. It drains energy most rapidly when the mass moves quickly. The equation becomes mx″ + cx′ + kx = 0. The damping ratio compares c with the critical value 2√(mk).',
    'Trying x = exp(rt) gives a quadratic in r. Complex conjugate roots produce oscillation inside an exponential envelope. A repeated negative root gives critical damping. Two distinct negative roots give two decay rates. Heavy damping can leave a very slow mode.',
    'The damping ratio classifies the modes. An actual trajectory also depends on initial conditions. A strong initial velocity can carry an overdamped system across equilibrium once. Critical damping is a statement about repeated roots.',
    'For a damped oscillator mx″ + cx′ + kx = 0 with m = 1 and k = 16, compare c = 4, 8 and 10. Find the characteristic roots in each case and explain why the largest resistance can create a longer tail.',
    'Use r² + cr + 16 = 0. Compare the real parts nearest zero.',
    [
      'With c = 4 the roots are −2 ± 2√3 i. The oscillation envelope decays as exp(−2t).',
      'With c = 8 the root is −4 twice. The response has the form (A + Bt) exp(−4t).',
      'With c = 10 the roots are −2 and −8. Unless the slow mode has zero coefficient, exp(−2t) eventually dominates and decays more slowly than the critical response.',
    ],
  ),
} satisfies ChapterGuides
