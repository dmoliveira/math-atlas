import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  'first-order': {
    goal: 'Estimate a sensor’s time constant from a response, predict its reading after an input change and decide when a tolerance is met.',
    recall: [
      'A thermometer reads 18 °C in a room at 26 °C. It closes half the gap in one minute. What does it read then?',
      'The gap is eight degrees. Half of that is four, so the reading increases to 22 °C. The halfway point depends on both temperatures.',
    ],
    concept: [
      'Measure how much of the gap remains',
      'In a first-order sensor, a fixed environment gives a fixed target T. The rate of change of the reading y is (T − y)/τ, where τ is a positive time in seconds. A larger gap produces a steeper slope. A reading above the target falls because the difference is negative.',
      'Subtract T and divide by the initial difference y(0) − T. For a nonzero gap this gives the remaining fraction exp(−t/τ). The same fraction describes heating and cooling. After a new step, use the current reading as the new start and count time from that step.',
    ],
    comparison: {
      caption: 'Cooling from 80 °C towards 20 °C with τ = 2 minutes',
      columns: ['Elapsed time', 'Remaining gap', 'Reading'],
      rows: [
        ['0 min', '60 °C', '80 °C'],
        ['2 min', '60/e ≈ 22.07 °C', '42.07 °C'],
        ['4 min', '60/e² ≈ 8.12 °C', '28.12 °C'],
        ['6 min', '60/e³ ≈ 2.99 °C', '22.99 °C'],
      ],
      observation:
        'Each two-minute interval leaves the same proportion of the previous gap. The actual drops get smaller as the reading approaches room temperature.',
    },
    example: {
      title: 'Calibrate a temperature probe',
      problem:
        'A probe moves from 20 °C into a bath at 100 °C. At six seconds it reads 80 °C. Assume a first-order response. When will it first read within 2 °C of the bath?',
      steps: [
        [
          'Find the remaining fraction',
          'The initial gap is 80 degrees. After six seconds the gap has fallen to 20 degrees, one quarter of its original size.',
          tex`\frac{100-80}{100-20}=\frac14=e^{-6/\tau}`,
        ],
        [
          'Recover the time constant',
          'Take natural logarithms. The negative sign on each side cancels, leaving a positive time constant.',
          tex`\tau=\frac{6}{\ln 4}\approx 4.328\ \text{s}`,
        ],
        [
          'Find the first acceptable reading',
          'The target gap is two degrees, or one fortieth of the initial gap. The gap decreases continuously, so the first acceptable time occurs at equality.',
          tex`t=\tau\ln 40\approx 15.966\ \text{s}`,
        ],
      ],
      check:
        'The gap halves every three seconds. At 15 seconds it is 2.5 degrees, and at 18 seconds it is 1.25 degrees. The crossing lies between these readings.',
    },
    exercises: [
      [
        'Read a falling signal',
        'A sensor falls from 12 V towards 4 V with τ = 5 s. What is the initial slope in volts per second?',
        'Divide the signed gap by the time constant.',
        [
          'The target minus the reading is 4 − 12 = −8 volts.',
          'The initial slope is −8/5 = −1.6 volts per second. Its sign agrees with cooling towards the lower level.',
        ],
        -1.6,
      ],
      [
        'Allow time to settle',
        'A first-order response has τ = 4 s. How many seconds does it take to reduce the initial gap to 10%?',
        'Set the remaining fraction to 1/10 and take logarithms.',
        ['Solve exp(−t/4) = 1/10 to get −t/4 = −ln 10.', 'The time is 4 ln 10 ≈ 9.210 seconds.'],
        4 * Math.log(10),
      ],
      [
        'Change the target',
        'A sensor starting at zero heads towards 10. As it reaches 6, the target jumps to 2. Describe the new motion and write the reading s seconds after the jump.',
        'Use the reading at the switch as the initial condition.',
        [
          'The new signed difference from the target is 6 − 2 = 4. The slope changes from 4/τ to −4/τ.',
          'The new response is 2 + 4 exp(−s/τ). It starts at six and falls towards two without crossing it.',
        ],
      ],
    ],
    connection: [
      'separation',
      'Separating the variables in y′ = (T − y)/τ gives the exponential law. The constant solution y = T explains why a sensor already at its target stays there.',
    ],
  },
  laplace: {
    goal: 'Use a one-sided Laplace transform to account for a forcing signal and an initial state, then recover the time response.',
    recall: [
      'How much area lies under exp(−3t) from zero to infinity?',
      'An antiderivative is −exp(−3t)/3. Its value approaches zero at infinity and starts at −1/3, so the total area is 1/3.',
    ],
    concept: [
      'Turn a differential equation into an equation in s',
      'The one-sided transform of a signal multiplies it by exp(−st) and integrates over t ≥ 0. For real s, a larger s favours earlier times. For a growing signal, the weight has to decay quickly enough. For exp(bt) the integral converges when s > b.',
      'Integration by parts moves the derivative from y to the exponential. When the boundary term at infinity vanishes, the remaining endpoint contributes −y(0). Transform the forcing separately, isolate Y(s) and split it into terms with known inverses. Each term becomes part of the time response.',
    ],
    comparison: {
      caption: 'The transform at real s > 0 for four simple signals',
      columns: ['Time signal', 'Transform', 'At s = 2'],
      rows: [
        ['1', '1/s', '1/2'],
        ['t', '1/s²', '1/4'],
        ['exp(−t)', '1/(s + 1)', '1/3'],
        ['4 exp(−2t)', '4/(s + 2)', '1'],
      ],
      observation:
        'A constant multiplier passes through the integral. Multiplication by a decaying exponential adds its decay rate to s, increasing the denominator.',
    },
    example: {
      title: 'Respond to a fading input',
      problem:
        'Solve y′ + 3y = 4 exp(−t) with y(0) = 1. The input is strongest at the start and then fades.',
      steps: [
        [
          'Transform the equation',
          'Use the initial value in the derivative term and transform the exponential on the right. The calculation holds for real s > 0.',
          tex`sY-1+3Y=\frac4{s+1}`,
        ],
        [
          'Separate the two time scales',
          'Collect terms in Y. Use 1/(s + 1) − 1/(s + 3) = 2/[(s + 1)(s + 3)]. Doubling this difference splits the input term.',
          tex`Y=\frac1{s+3}+\frac4{(s+1)(s+3)}=\frac2{s+1}-\frac1{s+3}`,
        ],
        [
          'Invert each term',
          'The denominator s + a gives the exponential with decay rate a. The minus sign carries through the inverse.',
          tex`y(t)=2e^{-t}-e^{-3t}`,
        ],
      ],
      check:
        'At zero the two coefficients sum to one. Differentiating gives −2 exp(−t) + 3 exp(−3t). Adding three times y cancels the faster term and leaves the required input.',
    },
    exercises: [
      [
        'Check convergence',
        'Evaluate the one-sided transform of exp(2t) at real s = 5.',
        'Combine the two exponential factors before integrating.',
        [
          'The weighted signal is exp(−5t) exp(2t) = exp(−3t). It decays, so the integral converges.',
          'Integrating from zero to infinity gives 1/3.',
        ],
        1 / 3,
      ],
      [
        'Retain the initial state',
        'For y′ + y = 6 with y(0) = 2, find Y(3) using the one-sided transform.',
        'The transform of the constant input is 6/s.',
        [
          'Transforming yields (s + 1)Y = 2 + 6/s.',
          'At s = 3 the right side is four. Divide by 3 + 1 to get Y(3) = 1.',
        ],
        1,
      ],
      [
        'Handle a repeated factor',
        'Solve y′ + 2y = exp(−2t) with y(0) = 0. Explain why the result contains a factor of t.',
        'The transform of t is 1/s². An exponential factor shifts s.',
        [
          'The equation gives (s + 2)Y = 1/(s + 2), hence Y = 1/(s + 2)².',
          'The inverse is t exp(−2t). Its derivative is (1 − 2t) exp(−2t), so adding twice the solution leaves exp(−2t).',
        ],
      ],
    ],
    connection: [
      'poles',
      'With the initial state set to zero, the transformed equation isolates the effect of the input. Its denominator reveals the rates at which the system responds.',
    ],
  },
  poles: {
    goal: 'Build a transfer function from an equation of motion and use its poles to predict stability, decay and steady gain.',
    recall: [
      'What two numbers multiply to eight and add to six?',
      'Two and four have the required sum and product. This factors s² + 6s + 8 into (s + 2)(s + 4), giving roots −2 and −4.',
    ],
    concept: [
      'Read the time scales from a ratio',
      'For a linear, time-invariant system starting at rest, the transfer function G is the ratio Y/U of output and input transforms. The roots of its reduced denominator are poles. A simple pole at −a contributes a possible term exp(−at) to the impulse response. A pair with imaginary parts ±ω also gives oscillations.',
      'The pole closest to the imaginary axis often determines the long tail. The numerator sets the weights and can cancel a denominator factor. For a stable system a constant input of size A produces a limiting output A G(0). Internal stability needs a separate check if a mode is hidden by cancellation.',
    ],
    comparison: {
      caption: 'Four strictly proper continuous-time transfer functions',
      columns: ['G(s)', 'Poles', 'Impulse response'],
      rows: [
        ['1/(s + 4)', '−4', 'Fast decay'],
        ['1/(s + 0.2)', '−0.2', 'Slow decay'],
        ['1/(s² + 2s + 5)', '−1 ± 2i', 'Damped oscillation'],
        ['1/(s − 1)', '1', 'Exponential growth'],
      ],
      observation:
        'The real part determines the exponential envelope. The absolute imaginary part of a complex pole sets the angular frequency in radians per second.',
    },
    example: {
      title: 'Identify a two-stage filter',
      problem:
        'A filter from rest satisfies y″ + 6y′ + 8y = 16u. Find its transfer function and predict its response to a unit step.',
      steps: [
        [
          'Transform from rest',
          'Zero initial value and zero initial slope remove the endpoint corrections. Collect the terms multiplying Y and divide by U.',
          tex`G(s)=\frac{16}{s^2+6s+8}=\frac{16}{(s+2)(s+4)}`,
        ],
        [
          'Interpret the poles',
          'Both poles lie to the left of zero. The −2 mode has a time constant of half a second and outlasts the −4 mode.',
          tex`G(0)=\frac{16}{2\cdot4}=2`,
        ],
        [
          'Include the step input',
          'A unit step has transform 1/s. For each pole of G(s)/s, multiply by its denominator factor and evaluate at the root. At −2 this gives 16/[−2(−2 + 4)] = −4.',
          tex`Y=\frac2s-\frac4{s+2}+\frac2{s+4}`,
        ],
      ],
      check:
        'The response is 2 − 4 exp(−2t) + 2 exp(−4t), or 2(1 − exp(−2t))². Its initial value and slope are zero. Its limit is two, as the static gain predicts.',
    },
    exercises: [
      [
        'Predict a constant output',
        'A stable filter has G(s) = 15/(s + 5). A constant input of size four begins at zero time. What is the final output?',
        'First compute the static gain.',
        [
          'Setting s = 0 gives a gain of 15/5 = 3.',
          'Multiply by the input magnitude to get a limiting output of 12.',
        ],
        12,
      ],
      [
        'Read the slow pole',
        'For G(s) = 3/(s² + 7s + 10), what is the time constant in seconds of the slower mode?',
        'Factor the denominator, then use the root closer to zero.',
        [
          'The denominator is (s + 2)(s + 5), with poles at −2 and −5.',
          'The slower exponential is exp(−2t). Its time constant is 1/2 second.',
        ],
        0.5,
      ],
      [
        'Explain a cancellation',
        'A model has G(s) = (s − 1)/[(s − 1)(s + 3)]. What does the ratio tell you about input-output stability and the underlying states?',
        'Reduce the fraction first. A hidden state may be absent from the response from rest.',
        [
          'The reduced transfer function is 1/(s + 3). Its only pole is −3, so the input-output map is stable.',
          'The cancelled factor could conceal an internal mode growing as exp(t). The reduced ratio alone cannot guarantee stability for arbitrary initial states.',
        ],
      ],
    ],
    connection: [
      'damping',
      'In a spring and damper, the characteristic roots play the role of poles. Their positions distinguish a nonoscillatory return from an oscillation with a shrinking envelope.',
    ],
  },
  feedback: {
    goal: 'Derive a closed-loop equation and distinguish tracking error, rejection of a disturbance and the effect of a biased measurement.',
    recall: [
      'A thermostat aims for 22 °C and measures 19 °C. What is the signed error if error means target minus measurement?',
      'The error is 22 − 19 = 3 degrees. A positive proportional gain turns that difference into a positive command.',
    ],
    concept: [
      'Follow the signal around the loop',
      'A controller with gain K commands K times the error. With a unit-gain plant, the output equals this command. In unity negative feedback the measurement returns to the subtracting input, so the error shrinks as the output grows. Solving the resulting equation gives the closed-loop response.',
      'The point at which an unwanted signal enters matters. An additive disturbance at the output is opposed by the controller. A sensor offset changes what the controller believes the output to be. Increasing gain reduces the first effect and can pass most of the second into the actual output.',
    ],
    comparison: {
      caption: 'Static loop y = K(r − y − b) + d with sensor bias b and disturbance d',
      columns: ['Forward gain K', 'Response to unit d', 'Response to unit b'],
      rows: [
        ['0', '1', '0'],
        ['1', '1/2', '−1/2'],
        ['4', '1/5', '−4/5'],
        ['9', '1/10', '−9/10'],
      ],
      observation:
        'Each entry measures the change in y when a single input increases by one. At gain nine, the loop removes nine tenths of an output disturbance but reacts strongly to a false reading.',
    },
    example: {
      title: 'Diagnose a biased speed sensor',
      problem:
        'A speed controller has static gain three. It aims for 12 m/s, the sensor reads 1 m/s high and a disturbance adds 2 m/s at the output. Determine the true speed and the measured error.',
      steps: [
        [
          'Write the measured error',
          'If the true speed is y, the measurement is y + 1. Subtract it from the target before applying the gain.',
          tex`e=12-(y+1)=11-y`,
        ],
        [
          'Solve for the actual speed',
          'The disturbance acts after the controller. Add it once to the commanded speed and collect the terms containing y.',
          tex`y=3(11-y)+2\quad\Rightarrow\quad y=35/4`,
        ],
        [
          'Compare the two errors',
          'The sensor reports 9.75 m/s, leaving a measured error of 2.25 m/s. The true speed is 8.75 m/s, so the actual shortfall is larger.',
          tex`12-y=3.25\ \text{m/s}`,
        ],
      ],
      check:
        'The controller sends 3 × 2.25 = 6.75 m/s. Add the disturbance of two and the resulting speed is 8.75 m/s, exactly the value used to form the measurement.',
    },
    exercises: [
      [
        'Set the gain',
        'In the static loop y = K(20 − y), what positive gain gives a steady error of two?',
        'The required output is 20 minus the error.',
        [
          'The output must be 18. The gain multiplies the remaining error of two.',
          'Solve 18 = 2K to get K = 9.',
        ],
        9,
      ],
      [
        'Trace a false reading',
        'A static controller satisfies y = 4(10 − y − b). How much does the true output change when b rises from zero to 0.5?',
        'Subtract the two closed-loop equations to cancel the target.',
        [
          'The equation gives 5y = 40 − 4b, so each unit of bias changes y by −4/5.',
          'The change is −(4/5) × 0.5 = −0.4. The measured speed rises while the true speed falls.',
        ],
        -0.4,
      ],
      [
        'Account for dynamics',
        'A plant satisfies 2y′ + y = u and uses u = K(r − y) for constant r. Explain how a positive gain changes the time constant and final value.',
        'Collect the y terms and divide through by 1 + K.',
        [
          'The loop obeys 2y′ + (1 + K)y = Kr. At equilibrium y = Kr/(1 + K).',
          'The time constant is 2/(1 + K). In this model greater positive gain speeds the response and brings its final value closer to r.',
        ],
      ],
    ],
    connection: [
      'first-order',
      'The last problem produces another first-order response. Its equilibrium and time constant let you predict the entire trajectory after a step in the target.',
    ],
  },
  pid: {
    goal: 'Calculate the three components of a sampled controller, track its integral state and explain the effects of noisy data and saturation.',
    recall: [
      'An error drops from five to three over half a second. What is its average rate of change?',
      'The change is −2. Divide by 0.5 seconds to obtain −4 error units per second. The negative sign describes a falling error.',
    ],
    concept: [
      'Keep track of the sample interval',
      'A proportional controller reacts to the current error. Integral action remembers the signed area under earlier errors, so a persistent offset keeps changing the command. Derivative action estimates the trend. If error is measured in metres, the integral has units of metre-seconds and the derivative has units of metres per second.',
      'One digital implementation adds the current error times the sample interval to the stored integral. It estimates the derivative with the difference from the previous error divided by that interval. The gains convert these three quantities to the same output units. The choice of sampling rule affects the numerical result.',
    ],
    comparison: {
      caption: 'Three samples with gains 2, 1 and 0.5, one second apart',
      columns: ['Previous → current error', 'Stored integral after update', 'P + I + D'],
      rows: [
        ['2 → 2', '2', '4 + 2 + 0 = 6'],
        ['2 → 1', '3', '2 + 3 − 0.5 = 4.5'],
        ['1 → 0', '3', '0 + 3 − 0.5 = 2.5'],
      ],
      observation:
        'The integral starts at zero and retains earlier errors. Even when the current error reaches zero, the accumulated area still contributes to the command.',
    },
    example: {
      title: 'Compute the next sampled command',
      problem:
        'A simulated controller samples every 0.25 s. The error falls from 1.5 to 1, and the stored integral before the update is 0.75. Use gains 3, 2 and 0.4 and the current-error sampling rule.',
      steps: [
        [
          'Update the integral',
          'Treat the latest interval as a rectangle of height one. Multiply by its width and add the result to the stored area.',
          tex`I=0.75+1(0.25)=1`,
        ],
        [
          'Estimate the derivative',
          'The difference of half a unit happened over a quarter of a second. Convert that change to a rate.',
          tex`D=\frac{1-1.5}{0.25}=-2`,
        ],
        [
          'Apply the three gains',
          'The trend term is negative because the error is shrinking. Add the contributions in common command units.',
          tex`u=3(1)+2(1)+0.4(-2)=4.2`,
        ],
      ],
      check:
        'With only proportional and integral action the command would be five. The falling error reduces that command by 0.8. A positive error can coexist with a negative derivative.',
    },
    exercises: [
      [
        'Accumulate signed area',
        'A stored integral starts at zero. Samples of error 3, 1 and −2 are each applied for 0.5 s. What is the new integral?',
        'Add the signed rectangle areas.',
        ['The three contributions are 1.5, 0.5 and −1.', 'The final integral is 1.5 + 0.5 − 1 = 1.'],
        1,
      ],
      [
        'Quantify a noisy sample',
        'Two errors differ by +0.06 over 0.02 s. What is the derivative contribution when the derivative gain is 0.4?',
        'Divide the change by the interval before applying the gain.',
        [
          'The finite difference estimates the rate as 0.06/0.02 = 3 per second.',
          'The contribution is 0.4 × 3 = 1.2. A small fluctuation can create a sizeable command.',
        ],
        1.2,
      ],
      [
        'Explain integral windup',
        'A motor command is limited to ten. The controller requests fifteen and a positive error persists. What can happen if integration continues? Describe one remedy.',
        'Compare the stored area with the command that the actuator can deliver.',
        [
          'The actuator stays at ten while the stored area can grow. Once the error reverses, the accumulated integral may keep the command saturated and delay recovery.',
          'One remedy is conditional integration. Pause updates that push further into saturation and allow updates that help the command return to its available range.',
        ],
      ],
    ],
    connection: [
      'differences',
      'The derivative in this controller is a backward difference. The lesson on numerical differences explains how step size affects both approximation error and sensitivity to noise.',
    ],
  },
  'discrete-stability': {
    goal: 'Find a fixed point, decide whether a sampled recurrence settles and distinguish a physical decay from a numerical artefact.',
    recall: [
      'Starting at eight, what happens after three multiplications by −1/2?',
      'The sequence is 8, −4, 2, −1. Each step reverses the sign and halves the magnitude. The values approach zero from alternating sides.',
    ],
    concept: [
      'Study the distance from equilibrium',
      'In the update xₖ₊₁ = axₖ + b, a fixed point stays unchanged after an update. For a ≠ 1 it is b/(1 − a). Subtract its own update from the general one. This removes b, leaving the deviation multiplied by a each step. After k steps the signed deviation is aᵏ times its initial value.',
      'The magnitude of a determines whether the deviation shrinks. At a = −1 it alternates forever unless it starts at zero. At a = 1 a nonzero b produces a steady drift. With a = 1 and b = 0 every point is fixed, so there is no attraction to a single equilibrium.',
    ],
    comparison: {
      caption: 'Three updates from an initial deviation of four',
      columns: ['Multiplier', 'Deviations after steps 1, 2, 3', 'Long-term behaviour'],
      rows: [
        ['0.5', '2, 1, 0.5', 'One-sided decay'],
        ['−0.5', '−2, 1, −0.5', 'Alternating decay'],
        ['−1', '−4, 4, −4', 'Persistent alternation'],
        ['1.5', '6, 9, 13.5', 'Growth'],
      ],
      observation:
        'A negative multiplier changes the side of the equilibrium at each step. Its absolute value controls the size of each successive deviation.',
    },
    example: {
      title: 'Compare exact sampling with Euler steps',
      problem:
        'A simulated process follows x′ = −4(x − 3) with x(0) = 7. Compare exact sampling and explicit Euler at intervals of 0.4 seconds.',
      steps: [
        [
          'Isolate the decaying state',
          'Let z be the deviation from three. It starts at four and has rate −4z. The exact solution decays exponentially.',
          tex`z(t)=4e^{-4t}`,
        ],
        [
          'Sample the exact solution',
          'The ratio over any interval of 0.4 seconds is positive and less than one. The first reading stays above the equilibrium.',
          tex`a=e^{-1.6}\approx 0.202,\qquad x(0.4)\approx 3.808`,
        ],
        [
          'Take an Euler step',
          'Euler uses the initial slope for the entire interval. The resulting multiplier is negative, so the approximation crosses the equilibrium.',
          tex`a_E=1-4(0.4)=-0.6,\qquad x_1=0.6`,
        ],
      ],
      check:
        'The exact solution stays above three. Euler produces a second value of 4.44 and settles by alternating about three. Both decay, but only the exact samples preserve the direction of approach.',
    },
    exercises: [
      [
        'Find the fixed point',
        'The update is xₖ₊₁ = 0.75xₖ + 2. What value stays fixed?',
        'Set the new and old values equal.',
        [
          'The fixed value satisfies x = 0.75x + 2, so 0.25x = 2.',
          'Divide by 0.25 to obtain eight. Substitution gives 0.75 × 8 + 2 = 8.',
        ],
        8,
      ],
      [
        'Count updates',
        'The initial deviation is 16 and the multiplier is −0.5. How many updates first bring its magnitude below one?',
        'At four steps the magnitude is exactly one.',
        [
          'The magnitudes are 16, 8, 4, 2, 1 and 0.5.',
          'The strict inequality first holds after five updates. The signed deviation there is −0.5.',
        ],
        5,
      ],
      [
        'Choose a sampling interval',
        'Euler approximates z′ = −6z. Which positive steps give decay? Which also avoid crossing zero for a positive start?',
        'Set the multiplier to 1 − 6h and examine its size and sign.',
        [
          'Decay requires −1 < 1 − 6h < 1. Solving gives 0 < h < 1/3.',
          'To avoid crossing, require 1 − 6h ≥ 0 as well. Thus 0 < h ≤ 1/6. At the upper endpoint the estimate hits zero in one step.',
        ],
      ],
    ],
    connection: [
      'euler-step',
      'A local slope gives the next Euler approximation. Repeating that approximation exposes a second question about whether many small errors decay or grow.',
    ],
  },
} satisfies ChapterText
