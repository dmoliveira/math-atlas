import type { Investigation } from './model.ts'

export default {
  introduction:
    'In a simulation the output follows y′ = −y + u, with time in seconds. The target is one and the starting output is zero. Compare two gains, work out why the output can settle below the target and choose a time step that keeps the numerical response stable.',
  stages: {
    'first-order': {
      idea: 'With proportional feedback u = 4(1 − y), the equation becomes y′ = 4 − 5y. The output approaches 0.8. The distance from that value shrinks by the factor exp(−5t), so the response from zero is y(t) = 0.8(1 − exp(−5t)).',
      decision: [
        'Which gap shrinks exponentially to zero for this controller?',
        [
          'The gap between the output and 0.8',
          'At 0.8 the input is 4 × 0.2 = 0.8 and the rate is zero. Subtract this equilibrium before looking for the exponential.',
        ],
        [
          'The gap between the output and one',
          'At one the input would be zero and the rate would be −1. The controller needs a positive error to supply a steady input.',
        ],
        [
          'The gap between the output and four',
          'Four is the initial input. The input falls as the output rises, so the output has no reason to settle at four.',
        ],
      ],
      task: [
        'Time a threshold crossing',
        'The response is y(t) = 0.8(1 − exp(−5t)), with t in seconds. At what time in seconds does the output first reach 0.6?',
        'At 0.6 the remaining gap is one quarter of its starting value.',
        [
          'The gap starts at 0.8. It must fall to 0.8 − 0.6 = 0.2, so exp(−5t) = 1/4.',
          'Taking logarithms gives t = ln(4)/5 ≈ 0.277 seconds.',
          'The initial slope is four, which would predict 0.15 seconds if it stayed constant. The actual slope decreases, so the longer time is reasonable.',
        ],
        Math.log(4) / 5,
      ],
    },
    laplace: {
      idea: 'Restart the simulation from a nonzero output. For y′ + 5y = 4 and y(0) = 1/4, the one-sided Laplace transform gives (s + 5)Y(s) = 4/s + 1/4. The constant input contributes 4/s, and the initial output enters through the derivative.',
      decision: [
        'Which expression includes both the input and the starting value?',
        [
          'Y(s) = (4/s + 1/4)/(s + 5)',
          'The derivative contributes sY(s) − 1/4. Moving the initial term across the equation adds 1/4 to the transformed input.',
        ],
        ['Y(s) = 4/[s(s + 5)]', 'This is the response from zero. It discards the initial output of 1/4.'],
        [
          'Y(s) = (4 + 1/4)/(s + 5)',
          'The transform of the constant input is 4/s. Replacing it by four would turn the input into a single impulse.',
        ],
      ],
      task: [
        'Account for the starting state',
        'For y′ + 5y = 4 with y(0) = 1/4, let Y(s) be the one-sided Laplace transform of y. Find Y(2).',
        'Use (s + 5)Y(s) = 4/s + y(0). The number two is the transform variable.',
        [
          'Substituting s = 2 gives 7Y(2) = 2 + 1/4 = 9/4. Hence Y(2) = 9/28 ≈ 0.321.',
          'A direct check uses y(t) = 0.8 − 0.55 exp(−5t). This starts at 0.25 and settles at 0.8.',
          'Integrating that expression against exp(−2t) gives 0.8/2 − 0.55/7 = 9/28. Evaluating the time response at two seconds would give a different quantity.',
        ],
        9 / 28,
      ],
    },
    poles: {
      idea: 'For feedback u = K(r − y) the equation is y′ + (1 + K)y = Kr. With zero initial state, the transfer function from target to output is K/(s + 1 + K). Its pole sets the decay rate. For positive K, the time constant is 1/(1 + K).',
      decision: [
        'Which change makes the time constant shorter in this family of models?',
        [
          'Increase the positive gain K',
          'The pole moves farther left from −1. The deviation from equilibrium then decays more rapidly.',
        ],
        [
          'Raise the target from one to two',
          'This doubles the response from zero. The denominator of the transfer function and its pole stay the same.',
        ],
        [
          'Start the output closer to equilibrium',
          'The starting deviation gets smaller. Its fractional decay per second is unchanged.',
        ],
      ],
      task: [
        'Choose a response speed',
        'In y′ = −y + K(r − y), choose a positive gain K that gives a time constant of 0.125 seconds.',
        'The pole must be at minus the reciprocal of the time constant.',
        [
          'A time constant of 1/8 second requires a decay rate of eight per second. The pole is −8.',
          'Set 1 + K = 8 to get K = 7. The transfer function becomes 7/(s + 8).',
          'For a unit target the output settles at 7/8. After 0.125 seconds the remaining gap to this value is 1/e of its initial size.',
        ],
        7,
      ],
    },
    feedback: {
      idea: 'At a constant target of one, equilibrium requires 0 = K − (1 + K)y. The output is K/(1 + K) and the error is 1/(1 + K). Doubling the gain reduces the error, but the added one in the denominator matters when setting a precise tolerance.',
      decision: [
        'How can you guarantee a steady error of at most five percent for a unit target?',
        [
          'Solve 1/(1 + K) ≤ 0.05 for positive K',
          'The inequality includes equality. The smallest acceptable gain puts the steady output exactly at 0.95.',
        ],
        [
          'Set K equal to 0.95',
          'That is the desired output. With K = 0.95 the output settles at 0.95/1.95, less than half the target.',
        ],
        [
          'Use the gain that gives a time constant of 0.5 seconds',
          'This requires K = 1. It gives a steady error of 0.5, ten times the allowed size.',
        ],
      ],
      task: [
        'Meet an accuracy target',
        'For y′ = −y + K(1 − y), what is the smallest positive gain K that makes the steady error at most 0.05?',
        'Multiply both sides of the error inequality by the positive quantity 1 + K.',
        [
          'The steady error is 1/(1 + K). Requiring this to be at most 0.05 gives 1 + K ≥ 20.',
          'The smallest gain is 19. It gives a final output of 19/20 = 0.95 and a time constant of 0.05 seconds.',
          'A gain of 18 gives an error of 1/19, just above the limit. The gain of 19 also makes the initial input 19 when the output starts at zero.',
        ],
        19,
      ],
    },
    pid: {
      idea: 'Keep the proportional gain of four and add an integral term. Let e = 1 − y, I′ = e and u = 4e + 4I. If the system settles with a constant I, then e must vanish. The stored integral can supply the steady input even after the proportional contribution disappears.',
      decision: [
        'Which controller term can supply a sustained input when the error and its rate are both zero?',
        [
          'The integral of earlier error',
          'At zero error the stored value stops changing. A positive value can maintain the required input.',
        ],
        [
          'The proportional term alone',
          'Four times zero gives zero. The plant needs an input of one to hold the output at one.',
        ],
        [
          'A derivative term responding to the original step',
          'The initial change in the target is over. A constant error of zero has derivative zero.',
        ],
      ],
      task: [
        'Find the stored correction',
        'The simulation has y′ = −y + u, e = 1 − y, I′ = e and u = 4e + 4I. At an equilibrium of both y and I, what is the value of I?',
        'Set I′ and y′ to zero in turn. Use the first equation to find the error.',
        [
          'At equilibrium I′ = 0 gives e = 0 and y = 1. The plant needs u = 1, so 4I = 1 and I = 0.25.',
          'For the start y(0) = I(0) = 0, the functions y = 1 − exp(−4t) and I = (1 − exp(−4t))/4 satisfy both equations.',
          'Differentiate I to get exp(−4t) = e. Substituting both functions into the plant gives y′ = 4 exp(−4t). The trajectory therefore reaches the proposed equilibrium in the limit.',
        ],
        0.25,
      ],
    },
    'discrete-stability': {
      idea: 'Return to proportional feedback with K = 4. An explicit Euler step of length h gives yₙ₊₁ = yₙ + h(4 − 5yₙ). The deviation from 0.8 is multiplied by 1 − 5h. A negative factor changes the side of the equilibrium on each step. Its magnitude determines whether those deviations shrink.',
      decision: [
        'A simulation uses h = 0.3 seconds. What should you expect?',
        [
          'Alternating deviations that shrink towards zero',
          'The multiplier is −0.5. Each step changes the sign and halves the size of the deviation.',
        ],
        [
          'A steady approach from below',
          'The starting deviation is negative. Multiplying by −0.5 makes the first deviation positive, so the first step overshoots.',
        ],
        [
          'Growing oscillations because the multiplier is negative',
          'Growth requires a magnitude above one. The sign alone describes which side of the equilibrium comes next.',
        ],
      ],
      task: [
        'Follow three sampled updates',
        'Start at y₀ = 0. Apply yₙ₊₁ = yₙ + 0.3(4 − 5yₙ) three times. What is y₃?',
        'Track the deviation from 0.8 and multiply it by −0.5 at each step.',
        [
          'The initial deviation is −0.8. After three multiplications by −0.5 it becomes +0.1.',
          'Adding the equilibrium gives y₃ = 0.8 + 0.1 = 0.9.',
          'Direct substitution gives 1.2, then 0.6, then 0.9. The continuous trajectory from zero always stays below 0.8, so the overshoot here comes from the numerical method.',
        ],
        0.9,
      ],
    },
  },
  conclusion: [
    'One gain, two requirements',
    'Choose a positive proportional gain K for y′ = −y + K(1 − y). The steady error must be at most 0.1 and the explicit Euler simulation must converge from any initial state. Can both requirements hold at h = 0.25 seconds? If needed, propose a gain and a smaller step that work.',
    'Turn the accuracy requirement into a lower bound on K. Use |1 − h(1 + K)| < 1 for the upper bound.',
    [
      'The error 1/(1 + K) is at most 0.1 when K ≥ 9. At h = 0.25 the condition for convergence is 0 < 0.25(1 + K) < 2, so K must be below seven.',
      'These intervals have no common gain. At K = 9 the multiplier would be −1.5, which makes the simulated error from equilibrium grow.',
      'Choose K = 9 and h = 0.1. The steady output is 0.9, and the multiplier is zero. An Euler step lands on that value immediately. The continuous response still takes time, so convergence alone does not establish accuracy during the transient.',
    ],
  ],
} satisfies Investigation
