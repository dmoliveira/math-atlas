import type { Investigation } from './model.ts'

export default {
  introduction:
    'A hot object cools from 80 °C in a 20 °C room. The excess above room temperature halves every ten minutes. Use the readings to predict when a threshold is reached, test a simulation and diagnose vibrations in the probe mount. The thermal model uses minutes and the mechanical model uses seconds.',
  stages: {
    'rate-laws': {
      idea: 'The object starts 60 °C above the room. Write the gap as G = T − 20. With the room temperature fixed, G′ = T′. The proportional cooling law T′ = −k(T − 20) uses k = ln(2)/10 per minute, since multiplying the gap by exp(−10k) halves it.',
      decision: [
        'Which quantity determines the instantaneous cooling rate in this model?',
        [
          'The signed gap between the object and the room',
          'The gap is positive above room temperature and negative below it. Multiplying it by −k always gives a rate pointing towards the room temperature.',
        ],
        [
          'The object’s reading in degrees Celsius',
          'This would predict cooling even when the object and room both read 20 °C. Subtract the surrounding temperature first.',
        ],
        [
          'The total drop since the start',
          'The total drop is initially zero, precisely when the cooling is fastest. Use the remaining gap.',
        ],
      ],
      task: [
        'Find the initial rate',
        'An object starts at 80 °C in a 20 °C room and follows T′ = −(ln(2)/10)(T − 20), with time in minutes. Find its signed initial rate in °C per minute.',
        'Evaluate the rate at the starting temperature. Keep the minus sign.',
        [
          'At time zero the gap is 80 − 20 = 60 °C. Multiply by −ln(2)/10 per minute.',
          'The initial slope is −6 ln(2) ≈ −4.159 °C per minute.',
          'The gap is 30 °C at minute ten, so the rate there is half as steep. This explains why extending the initial slope over the whole ten minutes would predict too much cooling.',
        ],
        -6 * Math.log(2),
      ],
    },
    separation: {
      idea: 'For a positive gap, divide G′ = −kG by G. The left side is the derivative of ln G. Integrating the change in this logarithm gives ln(G(t)/G(0)) = −kt. The ratio inside the logarithm compares two gaps in the same units.',
      decision: [
        'Which ratio belongs inside the logarithm when the object first reaches 32 °C?',
        [
          '(32 − 20)/(80 − 20)',
          'The remaining fraction of the initial excess is 12/60. The model acts on this fraction.',
        ],
        [
          '32/80',
          'This ratio describes the temperature readings themselves. It would predict a limit of zero degrees if the process continued.',
        ],
        [
          '(80 − 32)/(80 − 20)',
          'This gives the fraction of the gap already lost. Subtract it from one to find the remaining fraction.',
        ],
      ],
      task: [
        'Set a temperature alarm',
        'An object cools from 80 °C in a steady 20 °C room. Its excess temperature halves every ten minutes. After how many minutes will it first reach 32 °C?',
        'Solve 12 = 60 × 2^(−t/10). Take logarithms to isolate t.',
        [
          'The gap must shrink from 60 to 12. Dividing the initial gap by the required gap gives a factor of five.',
          'The elapsed time solves 2^(t/10) = 5, so t = 10 ln(5)/ln(2) ≈ 23.219 minutes.',
          'At 20 minutes the reading is 35 °C. At 30 minutes it is 27.5 °C. The continuous, decreasing curve crosses 32 °C exactly once between these readings.',
        ],
        10 * Math.log2(5),
      ],
    },
    equilibria: {
      idea: 'A second object begins below room temperature. The same equation has a single equilibrium at 20 °C. For every nonzero gap the solution multiplies that gap by a positive factor smaller than one as time passes. Its sign stays fixed, and its size shrinks.',
      decision: [
        'What does this model predict for an object starting at 12 °C in the 20 °C room?',
        [
          'It warms towards 20 °C from below',
          'The initial gap is −8 °C and the rate is positive. Multiplying the gap by a decaying positive factor keeps it below zero at every finite time.',
        ],
        [
          'It cools away from the room temperature',
          'The negative sign in the rate law multiplies a negative gap. The two signs make the rate positive.',
        ],
        [
          'It eventually crosses 20 °C and starts cooling',
          'At equilibrium the rate is zero. The exponential factor can approach zero but stays positive at every finite time.',
        ],
      ],
      task: [
        'Test the model from below',
        'The initial temperature is 12 °C in a 20 °C room. The signed temperature gap halves every ten minutes. Find the temperature in °C after 30 minutes.',
        'Keep the gap negative and halve it three times before adding the room temperature.',
        [
          'The starting gap is 12 − 20 = −8 °C. The successive gaps are −4, −2 and −1 °C.',
          'After three half-lives the object is at 20 − 1 = 19 °C.',
          'The temperature rises by four, then two, then one degree. Each gain is smaller as the object approaches equilibrium.',
        ],
        19,
      ],
    },
    'euler-step': {
      idea: 'Euler’s method holds the current slope fixed for a time step h. In the cooling model the gap becomes G − hkG. With ten-minute steps the numerical multiplier is 1 − ln(2) ≈ 0.307. The exact multiplier is 0.5, so the numerical gap shrinks faster at every step.',
      decision: [
        'How can you reduce this error while keeping the same differential equation?',
        [
          'Take smaller steps and recompute the slope after each',
          'The rate changes as the object cools. Shorter intervals let the simulation follow that change more closely.',
        ],
        [
          'Round the coefficient to 0.05 so each step halves the gap',
          'This would match the ten-minute reading by changing the physical model. The initial rate and predictions at other times would be different.',
        ],
        [
          'Reuse the starting slope throughout the experiment',
          'That would draw a straight line through the starting value. It would eventually take the temperature below the room reading.',
        ],
      ],
      task: [
        'Measure the simulation error',
        'Start at 80 °C in a 20 °C room with k = ln(2)/10 per minute. Take two Euler steps of ten minutes for T′ = −k(T − 20). How many degrees below the exact 20-minute temperature is the estimate?',
        'Compare the gap after two multiplications by 1 − ln(2) with the gap after two halvings.',
        [
          'The exact temperature after two half-lives is 20 + 60/4 = 35 °C.',
          'Euler gives 20 + 60(1 − ln(2))² ≈ 25.650 °C. The estimate is about 9.350 °C too low.',
          'Both predictions lie above the room temperature. A stable numerical sequence can still give a large error over a fixed interval.',
        ],
        60 * (0.25 - (1 - Math.log(2)) ** 2),
      ],
    },
    oscillation: {
      idea: 'A tap sets the probe mount vibrating. Model its displacement in millimetres by x″ + 9x = 0 with time in seconds. Its angular frequency is 3 radians per second. The motion x = A cos(3t) + B sin(3t) starts at A with velocity 3B. Both starting measurements matter.',
      decision: [
        'The mount begins at x = 4 with velocity −9. Which motion matches both readings?',
        [
          '4 cos(3t) − 3 sin(3t)',
          'At zero the cosine contributes four to position. The sine contributes −3 × 3 = −9 to velocity.',
        ],
        [
          '4 cos(3t) − 9 sin(3t)',
          'The derivative of sin(3t) contains a factor of three. This motion starts with velocity −27. Divide the velocity by three for the sine coefficient.',
        ],
        [
          '4 cos(3t)',
          'This starts in the correct position but its velocity at zero is zero. Add a sine term to match the measured velocity.',
        ],
      ],
      task: [
        'Find the largest displacement',
        'The mount follows x″ + 9x = 0. At t = 0 its displacement is 4 mm and velocity is −9 mm/s. Find the amplitude in millimetres.',
        'Use the cosine and sine coefficients as the two legs of a right triangle.',
        [
          'The frequency is 3 rad/s. The coefficients are A = 4 and B = −9/3 = −3 in millimetres.',
          'The amplitude is √(A² + B²) = √(16 + 9) = 5 mm. A phase shift can combine the two terms into a single cosine of that amplitude.',
          'As a check, x² + (x′/3)² stays at 25. At a turning point the velocity vanishes, so the displacement has magnitude five.',
        ],
        5,
      ],
    },
    damping: {
      idea: 'A damper changes the mount equation to x″ + 2x′ + 9x = 0. Its characteristic equation becomes (r + 1)² = −8. The roots −1 ± i√8 give a shrinking envelope exp(−t) and an angular frequency √8. The coefficient of velocity affects the period as well as the decay.',
      decision: [
        'How should you compare two positive peaks one cycle apart?',
        [
          'Use the decay factor over one period of the damped motion',
          'The oscillating part repeats after 2π/√8 seconds. The exponential factor scales the displacement and velocity by the same positive ratio.',
        ],
        [
          'Use the decay factor over 2π/3 seconds',
          'That is the period of the undamped mount. The next peak comes later because the imaginary part of the new roots is √8.',
        ],
        [
          'Compare the two peaks using the decay factor after one second',
          'One second is the time for the envelope to shrink by a factor of e. The peaks are separated by a full cycle.',
        ],
      ],
      task: [
        'Predict the next peak',
        'The damped mount obeys x″ + 2x′ + 9x = 0 with time in seconds. A positive peak is 4 mm. How high in millimetres is the next positive peak?',
        'The real part of each root is −1. Multiply the first height by exp(−2π/√8).',
        [
          'The oscillating part repeats every 2π/√8 ≈ 2.221 s. The displacement is multiplied by exp(−2π/√8) over that interval.',
          'The next positive peak is 4 exp(−2π/√8) ≈ 0.434 mm.',
          'The velocity scales by the same factor over a full period. It is zero at both peaks. A third positive peak would have only about 0.047 mm of displacement.',
        ],
        4 * Math.exp((-2 * Math.PI) / Math.sqrt(8)),
      ],
    },
  },
  conclusion: [
    'A change of room temperature',
    'The object cools from 80 °C in a 20 °C room. Exactly ten minutes later the room abruptly warms to 30 °C. The object’s temperature is continuous and the gap to the current room temperature still halves every ten minutes. Predict the reading at minute 30. Can the object reach 28 °C after the change?',
    'First compute the object’s temperature at the switch. Use that reading to start a new model with the new room temperature.',
    [
      'At minute ten the original gap has halved to 30 °C, giving an object temperature of 50 °C. Immediately after the switch the gap is 50 − 30 = 20 °C.',
      'Two more half-lives leave a gap of five degrees. At minute 30 the reading is 35 °C, which is 7.5 degrees above the prediction for a room held at 20 °C.',
      'The new gap stays positive for every finite time. The reading approaches 30 °C from above, so the target of 28 °C is out of reach in this room.',
    ],
  ],
} satisfies Investigation
