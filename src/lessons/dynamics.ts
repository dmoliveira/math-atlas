import { tex } from '../content/model.ts'
import type { ChapterText } from './text.ts'

export default {
  'rate-laws': {
    goal: 'Translate a balance of rates into an initial-value problem, solve a simple rate law and test both parts of the solution.',
    recall: [
      'A tank starts with 12 litres and gains three litres per minute. How much does it contain after five minutes?',
      'The five minutes add fifteen litres. Including the initial amount gives 27 litres. The rate determines the change and the initial value determines the starting level.',
    ],
    concept: [
      'Write the rule for change before solving',
      'An ordinary differential equation relates a quantity to its rate of change. For a tank, the rate of change of volume equals inflow minus outflow. If the two rates depend only on time, integrate their difference. If the outflow depends on the current volume, the unknown appears on both sides of the equation.',
      'An initial condition specifies the state at a particular time. A candidate solution must satisfy the differential equation throughout the interval of interest and pass through that state. Checking just the initial reading could accept a curve with the wrong slope. Checking just the derivative could accept a curve with the wrong starting value.',
    ],
    comparison: {
      caption: 'Different starts with the same rate y′ = 3',
      columns: ['Initial value y(0)', 'Solution', 'Value at t = 4'],
      rows: [
        ['−2', '3t − 2', '10'],
        ['0', '3t', '12'],
        ['5', '3t + 5', '17'],
      ],
      observation:
        'The curves are parallel lines. Every trajectory gains twelve units in four time units, and the gap between any two stays fixed.',
    },
    example: {
      title: 'Reconstruct a changing inventory',
      problem:
        'A store receives 10 + 2t packages per hour and dispatches six per hour. At t = 1 hour the modelled inventory is 25 packages. Find its inventory at t = 4 hours.',
      steps: [
        [
          'Form the net rate',
          'Let y(t) be the inventory. Subtract dispatches from arrivals. Use a continuous approximation for the package count.',
          tex`y'=10+2t-6=4+2t`,
        ],
        [
          'Integrate and use the observation',
          'The antiderivative of 4 + 2t is 4t + t² plus a constant. At one hour the two variable terms sum to five.',
          tex`25=4+1+C\quad\Rightarrow\quad C=20`,
        ],
        [
          'Evaluate the trajectory',
          'Substitute four into the completed inventory function.',
          tex`y(4)=4(4)+4^2+20=52`,
        ],
      ],
      check:
        'The net rate rises from six to twelve over these three hours. Its average is nine, giving 27 new packages. The initial 25 plus 27 gives 52.',
    },
    exercises: [
      [
        'Use an initial condition',
        'A quantity follows y′ = 5 with y(2) = 9. What is y(6)?',
        'There are four time units between the observations.',
        [
          'The change over four time units is 5 × 4 = 20.',
          'Add this to the measured nine to get 29. The full rule is y = 5t − 1.',
        ],
        29,
      ],
      [
        'Integrate a rate',
        'Solve y′ = 3t² with y(1) = 5 and find y(3).',
        'A cube differentiates to three times a square.',
        [
          'The family of solutions is y = t³ + C. The reading at one gives 1 + C = 5, so C = 4.',
          'At three the solution gives 27 + 4 = 31.',
        ],
        31,
      ],
      [
        'Test two candidates',
        'For y′ = 2y and y(0) = 3, compare y = 3 + 2t with y = 3 exp(2t). Which solves the problem?',
        'Check both the initial value and the derivative.',
        [
          'Both functions give three at zero. The line has derivative two, while the required rate at zero is six.',
          'The exponential has derivative 6 exp(2t), equal to twice its value for every t. It satisfies both conditions.',
        ],
      ],
    ],
    connection: [
      'separation',
      'When the rate depends on the current state, ordinary integration in time may leave an unknown inside the integrand. Separation of variables can isolate the two quantities.',
    ],
  },
  separation: {
    goal: 'Separate a proportional decay equation, recover its solution from an initial condition and use a time scale to predict a later reading.',
    recall: [
      'A quantity keeps half its value every hour. What fraction is left after three hours?',
      'The three retention factors multiply to (1/2)³ = 1/8. Each step acts on the remaining amount.',
    ],
    concept: [
      'Solve for the gap to equilibrium',
      'For cooling towards room temperature R, let u = T − R be the temperature gap. A proportional model has u′ = −ku with k positive. A negative gap gives a positive rate, so a cooler object warms towards the room. A zero gap stays zero.',
      'Away from zero, divide by u and integrate. The derivative of ln |u| is u′/u, giving ln |u| = −kt + C. Exponentiation and the initial gap give u(t) = u(0) exp(−kt). This formula also includes the zero solution, which must be checked separately because the division excluded it.',
    ],
    comparison: {
      caption: 'A gap with initial value 24 and a half-life of three minutes',
      columns: ['Elapsed time', 'Fraction of initial gap', 'Gap'],
      rows: [
        ['3 min', '1/2', '12'],
        ['6 min', '1/4', '6'],
        ['9 min', '1/8', '3'],
      ],
      observation:
        'Each three-minute period removes half the remaining gap. The actual temperature is the room temperature plus that gap.',
    },
    example: {
      title: 'Calibrate a cooling model',
      problem:
        'An object starts at 80 °C in a room at 20 °C. After ten minutes it is at 50 °C. Assume the rate is proportional to the temperature gap. Find the decay constant and the temperature after 25 minutes.',
      steps: [
        [
          'Subtract the room temperature',
          'The initial gap is 60 degrees. After ten minutes it is 30 degrees, so the gap has halved.',
          tex`30=60e^{-10k}`,
        ],
        [
          'Recover the rate constant',
          'Take a natural logarithm and divide by the elapsed time. The units are inverse minutes.',
          tex`k=\frac{\ln2}{10}\approx0.0693`,
        ],
        [
          'Predict a later temperature',
          'Twenty-five minutes is two and a half half-lives. Multiply the original gap by the corresponding factor and restore the room temperature.',
          tex`T(25)=20+60(1/2)^{2.5}\approx30.61`,
        ],
      ],
      check:
        'The model gives 35 °C after twenty minutes and 27.5 °C after thirty. The estimate at minute 25 lies between these readings. The solution approaches the room temperature from above.',
    },
    exercises: [
      [
        'Count half-lives',
        'A sample has initial mass 96 g and a half-life of four hours. How many grams remain after twelve hours?',
        'Twelve hours is three half-lives.',
        ['The mass goes from 96 to 48, then 24, then twelve.', 'The result is 96 × (1/2)³ = 12 g.'],
        12,
      ],
      [
        'Work with a negative gap',
        'A cold object starts at 8 °C in a room at 24 °C. Its temperature gap halves every five minutes. What is the temperature after ten minutes in degrees Celsius?',
        'Use the signed initial gap 8 − 24.',
        [
          'The initial gap is −16 degrees. Two half-lives leave −4 degrees.',
          'Add the room temperature to get 24 − 4 = 20 °C.',
        ],
        20,
      ],
      [
        'Check the excluded state',
        'Why must you check u = 0 separately when solving u′ = −ku by separation?',
        'Look at the division used to obtain the logarithm.',
        [
          'Dividing by u requires a nonzero value. The equilibrium u = 0 is excluded from that algebraic step.',
          'The constant zero function has derivative zero and satisfies the original equation. It represents an object already at room temperature.',
        ],
      ],
    ],
    connection: [
      'first-order',
      'A first-order response approaches a steady value exponentially. Its time constant is the reciprocal of the decay rate.',
    ],
  },
  equilibria: {
    goal: 'Locate equilibrium states of an autonomous equation, draw a sign chart and classify the attraction or repulsion on each side.',
    recall: [
      'For the rate f(y) = y − 3, where is the rate zero and what signs lie on either side?',
      'At y = 3 the rate vanishes. It is negative for smaller values and positive for larger ones, so both sides point away from three.',
    ],
    concept: [
      'Read the arrows on a phase line',
      'In an autonomous equation y′ = f(y), the rate depends on the current state alone. An equilibrium y* satisfies f(y*) = 0. Starting exactly there gives a constant solution. To study nearby starts, mark the zeros on a number line and test the sign of f between them.',
      'A positive rate moves the state towards larger values. A negative rate moves it towards smaller values. Arrows pointing in from both sides indicate attraction. For a smooth rate law with a simple zero, the derivative of f at that zero predicts the signs. When that derivative vanishes, inspect the signs directly.',
    ],
    comparison: {
      caption: 'Behaviour near the equilibrium y = 0',
      columns: ['Rate law', 'Arrows on the left and right', 'Local behaviour'],
      rows: [
        ['y′ = −y', 'Right, left', 'Attracting'],
        ['y′ = y', 'Left, right', 'Repelling'],
        ['y′ = −y³', 'Right, left', 'Attracting with zero slope'],
      ],
      observation:
        'The first and last laws have the same arrow directions near zero, even though the last has derivative zero there. The sign test still works.',
    },
    example: {
      title: 'Find the long-term state of a rate law',
      problem:
        'A model follows y′ = (y − 1)(3 − y). Classify the equilibria and predict what happens from y(0) = 2 and y(0) = 4.',
      steps: [
        [
          'Locate the zeros',
          'The product is zero when either factor vanishes. The equilibrium values split the line into three intervals.',
          tex`y_*=1,\quad y_*=3`,
        ],
        [
          'Test the signs',
          'Below one, the first factor is negative and the second positive. Between one and three both are positive. Above three the second factor is negative.',
          tex`f(0)=-3,\quad f(2)=1,\quad f(4)=-3`,
        ],
        [
          'Read the arrows',
          'The arrows point away from one and towards three. Starting at two gives increasing motion towards three. Starting at four gives decreasing motion towards three.',
        ],
      ],
      check:
        'The derivative is 4 − 2y. At one it is positive and at three it is negative, agreeing with the sign chart. The smooth law gives unique trajectories, so a moving solution cannot cross the constant equilibrium trajectory.',
    },
    exercises: [
      [
        'Find a steady level',
        'A tank’s mass obeys y′ = 12 − 0.4y. What is the equilibrium mass?',
        'Set the rate equal to zero.',
        [
          'Solve 12 − 0.4y = 0, giving 0.4y = 12.',
          'The mass is 30. The rate is positive below it and negative above it, so this equilibrium attracts nearby starts.',
        ],
        30,
      ],
      [
        'Classify two equilibria',
        'For y′ = y(5 − y), give the attracting equilibrium value.',
        'Check the sign at one and six.',
        [
          'The zeros are zero and five. Between them the rate is positive, while above five it is negative.',
          'The arrows on both sides point towards five. The attracting equilibrium is five.',
        ],
        5,
      ],
      [
        'Reason about a repeated zero',
        'For y′ = y², what happens near the equilibrium at zero? Explain why a single sign test on one side is insufficient.',
        'The rate is positive on both sides of zero.',
        [
          'A negative start moves right towards zero. A positive start moves right away from zero.',
          'The equilibrium attracts from the left and repels from the right. It is not attracting from both sides.',
        ],
      ],
    ],
    connection: [
      'discrete-stability',
      'A continuous model can have an attracting equilibrium while a numerical update for that model oscillates or grows. Discrete stability depends on the multiplier of the update.',
    ],
  },
  'euler-step': {
    goal: 'Take explicit Euler steps, compare the approximation with an exact solution and choose a step that preserves qualitative behaviour.',
    recall: [
      'At a rate of −3 units per second, how much does a quantity change over 0.2 seconds if the rate is constant?',
      'The rate times duration is −3 × 0.2 = −0.6. The quantity decreases by 0.6 units.',
    ],
    concept: [
      'Freeze the rate for one short step',
      'For y′ = f(t, y), the current time and state determine a slope. Follow that slope for a step of length h. The next state is the current value plus h times the slope, and the next time is the current time plus h. Recalculate the slope at the new state before taking another step.',
      'For a decay law y′ = −ky, each Euler step multiplies the current value by 1 − hk. For positive k, a step with 0 < hk < 1 preserves positive decreasing values. If 1 < hk < 2 the magnitude still shrinks, but the sign alternates. Beyond two the magnitude grows.',
    ],
    comparison: {
      caption: 'One Euler update for y′ = −4y starting at y = 10',
      columns: ['Step h', 'Multiplier 1 − 4h', 'New state'],
      rows: [
        ['0.1', '0.6', '6'],
        ['0.3', '−0.2', '−2'],
        ['0.6', '−1.4', '−14'],
      ],
      observation:
        'The exact solution is positive and decreasing at all these times. The sign reversal in the last two rows is a numerical effect. The third row even increases the magnitude.',
    },
    example: {
      title: 'Compare two step sizes over the same time',
      problem:
        'For y′ = −y and y(0) = 8, estimate y(1) using two half-unit steps and then four quarter-unit steps. Compare both with the exact value.',
      steps: [
        [
          'Use the half-step multiplier',
          'The factor is 1 − 0.5 = 0.5. The two updates take eight to four and then to two.',
          tex`y_2=8(0.5)^2=2`,
        ],
        [
          'Use the quarter-step multiplier',
          'With h = 0.25, each step keeps three quarters of the previous value. Four steps reach the same final time.',
          tex`y_4=8(0.75)^4=2.53125`,
        ],
        [
          'Check the exact solution',
          'The solution is 8 exp(−t). At time one it gives about 2.943. The two absolute errors are about 0.943 and 0.412.',
          tex`y(1)=8e^{-1}\approx2.943`,
        ],
      ],
      check:
        'The smaller step improves the estimate here. Both approximations are low because each step uses the initial rate of decline throughout an interval where the decline actually slows.',
    },
    exercises: [
      [
        'Update a state',
        'Use one Euler step of 0.2 for y′ = 3 − y from y = 8. What is the next state?',
        'Evaluate the rate at eight and multiply by the step.',
        ['The initial rate is 3 − 8 = −5.', 'The change is 0.2 × (−5) = −1. The new state is seven.'],
        7,
      ],
      [
        'Recalculate the slope',
        'Use two Euler steps of 0.5 for y′ = t + y from t = 0, y = 1. Find the estimate at t = 1.',
        'Use the updated time and state on the second step.',
        [
          'The first rate is 0 + 1 = 1, giving y = 1.5 at time 0.5.',
          'The second rate is 0.5 + 1.5 = 2. The next update adds one, giving 2.5.',
        ],
        2.5,
      ],
      [
        'Diagnose an unstable choice',
        'A simulation of y′ = −3y uses h = 0.8. Why do the estimates alternate and grow even though the exact solution decays?',
        'Compute the Euler multiplier.',
        [
          'The multiplier is 1 − 3 × 0.8 = −1.4. It reverses the sign and increases the magnitude by 40% each time.',
          'The exact multiplier over that interval is exp(−2.4), between zero and one. A step smaller than 1/3 would keep the Euler multiplier positive and below one.',
        ],
      ],
    ],
    connection: [
      'discrete-stability',
      'Repeated Euler steps are a discrete dynamical system. The multiplier must have magnitude below one for deviations from a steady state to decay.',
    ],
  },
  oscillation: {
    goal: 'Derive the natural frequency of a spring, recover a motion from initial position and velocity and check the predicted period.',
    recall: [
      'What is the second derivative of cos(3t) with respect to time?',
      'The first derivative is −3 sin(3t). Differentiating again gives −9 cos(3t), the original waveform multiplied by −9.',
    ],
    concept: [
      'Match acceleration to displacement',
      'For an ideal spring with positive mass m and stiffness k, the restoring force is −kx. Newton’s law gives x″ = −(k/m)x. A cosine or sine of angular frequency ω has second derivative −ω² times itself. Matching these two relations gives ω = √(k/m).',
      'The general motion is A cos(ωt) + B sin(ωt). At time zero the cosine is one and the sine is zero, so A is the initial displacement. The derivative at zero is ωB, so B equals the initial velocity divided by the angular frequency. One full cycle takes 2π/ω seconds.',
    ],
    comparison: {
      caption: 'Change the mass while keeping k = 36 N/m',
      columns: ['Mass', 'Angular frequency', 'Period'],
      rows: [
        ['1 kg', '6 rad/s', 'π/3 s'],
        ['4 kg', '3 rad/s', '2π/3 s'],
        ['9 kg', '2 rad/s', 'π s'],
      ],
      observation:
        'Increasing the mass by a factor of four halves the angular frequency. The period doubles because a heavier mass takes longer to complete a cycle.',
    },
    example: {
      title: 'Start a spring with a push',
      problem:
        'A mass of 2 kg on a spring of stiffness 8 N/m starts 3 cm from equilibrium with velocity 8 cm/s. Find the motion in centimetres and its maximum displacement from equilibrium.',
      steps: [
        [
          'Find the frequency',
          'The ratio of stiffness to mass is four. Its positive square root gives the angular frequency.',
          tex`\omega=\sqrt{8/2}=2\ \mathrm{rad/s}`,
        ],
        [
          'Use both initial conditions',
          'The starting position fixes the cosine coefficient at three. The starting velocity fixes the sine coefficient at 8/2 = 4.',
          tex`x(t)=3\cos(2t)+4\sin(2t)`,
        ],
        [
          'Find the amplitude',
          'The two coefficients are perpendicular components of the oscillation. Their length is the amplitude, and one cycle takes π seconds.',
          tex`A=\sqrt{3^2+4^2}=5\ \mathrm{cm}`,
        ],
      ],
      check:
        'The derivative at zero is eight centimetres per second. A second derivative gives −4x, as required. The position after one period π is three centimetres again.',
    },
    exercises: [
      [
        'Compute natural frequency',
        'A mass of 3 kg is attached to a spring of stiffness 27 N/m. Find the angular frequency in radians per second.',
        'Take the square root of stiffness divided by mass.',
        ['The ratio is 27/3 = 9.', 'The natural angular frequency is √9 = 3 rad/s.'],
        3,
      ],
      [
        'Recover a coefficient',
        'A motion is x(t) = 2 cos(5t) + B sin(5t). The initial velocity is −15 cm/s. Find B in centimetres.',
        'At zero only the derivative of the sine term contributes.',
        [
          'The initial velocity is 5B. The cosine term starts with zero derivative.',
          'Solving 5B = −15 gives B = −3.',
        ],
        -3,
      ],
      [
        'Compare two starts',
        'Two ideal oscillators have the same mass and spring stiffness but are released from rest at displacements one and four. Compare their periods and maximum speeds.',
        'Use x(t) = A cos(ωt) and differentiate it.',
        [
          'Both have angular frequency √(k/m) and period 2π/ω. The release displacement does not affect that period.',
          'The maximum speed is |A|ω. The second motion has four times the maximum speed of the first.',
        ],
      ],
    ],
    connection: [
      'sinusoids',
      'A spring’s motion is a sinusoid. Its amplitude, angular frequency and phase encode the initial displacement and velocity.',
    ],
  },
  damping: {
    goal: 'Use the characteristic roots to distinguish damping regimes and predict how the amplitude of a damped motion changes over time.',
    recall: [
      'What are the roots of r² + 6r + 9 = 0?',
      'The quadratic factors as (r + 3)². Both roots are −3, so it has a repeated real root.',
    ],
    concept: [
      'Read decay and oscillation separately',
      'In mx″ + cx′ + kx = 0, the damping force opposes velocity when c is positive. Trying x = exp(rt) replaces each derivative by multiplication by r. Dividing out the exponential leaves the characteristic equation mr² + cr + k = 0.',
      'For complex roots −α ± iβ, the real part sets the envelope exp(−αt) and the imaginary part gives the angular frequency β. At a repeated root r, the independent solutions are exp(rt) and t exp(rt). With two distinct negative real roots, the one nearer zero usually controls the slowest decay.',
    ],
    comparison: {
      caption: 'Vary damping in x″ + cx′ + 9x = 0',
      columns: ['Damping c', 'Roots', 'Regime'],
      rows: [
        ['2', '−1 ± i√8', 'Underdamped'],
        ['6', '−3 twice', 'Critical'],
        ['10', '−1 and −9', 'Overdamped'],
      ],
      observation:
        'The critical case has a repeated root. With damping ten, the slower exponential has rate −1, so extra damping can make the final return slower.',
    },
    example: {
      title: 'Predict the envelope of a damped vibration',
      problem:
        'A vibration satisfies x″ + 4x′ + 13x = 0, with initial displacement 2 cm and initial velocity zero. Find the motion and the time for the exponential envelope to fall to half its initial height.',
      steps: [
        [
          'Find the two roots',
          'Completing the square gives (r + 2)² = −9. The oscillation has angular frequency three and a decay rate of two.',
          tex`r=-2\pm3i`,
        ],
        [
          'Use the initial conditions',
          'Write the motion as an exponential times a sine and cosine. The cosine coefficient is two. At zero, the derivative is −4 + 3B, so B = 4/3.',
          tex`x(t)=e^{-2t}(2\cos3t+\tfrac43\sin3t)`,
        ],
        [
          'Halve the envelope',
          'The amplitude multiplier is exp(−2t). Solve for the time at which this multiplier is one half.',
          tex`t=\tfrac{\ln2}{2}\approx0.347\ \mathrm s`,
        ],
      ],
      check:
        'The expression gives x(0) = 2 and x′(0) = 0. The envelope bounds the motion by ±√(4 + 16/9) exp(−2t). Its half-life describes that bound, while the instantaneous displacement also depends on phase.',
    },
    exercises: [
      [
        'Find critical damping',
        'For mass m = 4 and stiffness k = 9, find the critical damping coefficient c.',
        'Use c = 2√(mk).',
        [
          'The product mk is 36. Its square root is six.',
          'The critical coefficient is twice six, giving twelve.',
        ],
        12,
      ],
      [
        'Identify a decay rate',
        'For x″ + 8x′ + 25x = 0, find the positive exponential decay rate α in the envelope exp(−αt).',
        'Complete the square in the characteristic equation.',
        [
          'The equation becomes (r + 4)² = −9, so the roots are −4 ± 3i.',
          'The envelope is proportional to exp(−4t). The positive decay rate is four.',
        ],
        4,
      ],
      [
        'Explain a repeated root',
        'For x″ + 6x′ + 9x = 0, why does writing two copies of A exp(−3t) fail to represent every initial state?',
        'Check the displacement and velocity at zero for a single exponential.',
        [
          'Two multiples of the same exponential combine into one. Its initial velocity must equal −3 times its initial position.',
          'The independent term t exp(−3t) has value zero and derivative one at zero. Adding a multiple of it lets the initial velocity vary independently.',
        ],
      ],
    ],
    connection: [
      'poles',
      'In a transfer function, poles encode the exponential and oscillatory modes of the system. Their positions help predict the response to a disturbance.',
    ],
  },
} satisfies ChapterText
