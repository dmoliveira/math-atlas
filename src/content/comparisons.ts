// Each pair changes just one input. Camera and display options are left alone.
type Trial = [label: string, inputs: number[]]
type Comparison = [prompt: string, first: Trial, second: Trial, explanation: string]

export const comparisons: Record<string, Comparison> = {
  numbers: [
    'Cut every quarter into three. Which two counts change and which number stays fixed?',
    ['Whole quarters', [3, 4, 1]],
    ['Split in three', [3, 4, 3]],
    'The shaded pieces rise from 3 to 9. The pieces per whole rise from 4 to 12. Both ratios give 0.75 because every piece is a third as large.',
  ],
  algebra: [
    'Can you make two lines miss each other just by changing the second slope?',
    ['Slope −1', [1, 1, -1, 5]],
    ['Slope 1', [1, 1, 1, 5]],
    'The first pair meets at (2, 3). In the second pair the lines have equal slope and stay four units apart vertically. The early return prevents division by zero.',
  ],
  geometry: [
    'A one-degree turn takes the point to the top of the circle. What happens to the tangent?',
    ['89°', [89]],
    ['90°', [90]],
    'At 89° the ratio y/x is about 57.29. At 90° the exact x is zero. A computer may report a tiny residue near 6 × 10⁻¹⁷ for cos(π/2), so the code checks the angle itself.',
  ],
  functions: [
    'Slide the parabola two units right. Does its value at the moving vertex change?',
    ['Centred', [1, 0, -1, 0]],
    ['Right 2', [1, 2, -1, 0]],
    'The vertex stays at height −1 because x − h vanishes there. The value at x = 0 changes from −1 to 3 because the input becomes −2.',
  ],
  derivatives: [
    'Let the second point land on the first. Which slope still has a meaning?',
    ['Gap 0.01', [1, 0.01]],
    ['Gap 0', [1, 0]],
    'The secant at 0.01 has slope 2.01. At zero the quotient is 0/0. Its limit is 2, so the tangent can be drawn even though the secant cannot.',
  ],
  integrals: [
    'Keep the interval and the number of rectangles fixed. Which rule is closer to the exact area?',
    ['Left edges', [3, 0, 3]],
    ['Midpoints', [3, 1, 3]],
    'The widths are one. Left endpoints give 0 + 1 + 4 = 5. Midpoints give 0.25 + 2.25 + 6.25 = 8.75, just 0.25 below the exact area of 9.',
  ],
  linear: [
    'Flip a coordinate axis. Can the determinant change sign while the area stays constant?',
    ['Stretch', [2, 0, 0, 1]],
    ['Reflect', [2, 0, 0, -1]],
    'The two determinants are 2 and −2. Both parallelograms cover two square units. The minus sign records a reversal of orientation.',
  ],
  probability: [
    'How do five and ten successes compare when ten trials are equally likely to succeed or fail?',
    ['Five', [10, 0.5, 5]],
    ['Ten', [10, 0.5, 10]],
    'Each sequence has chance 1/1024. Exactly 252 sequences contain five successes. Only one contains ten. The highlighted outcome changes while the mean stays at five.',
  ],
  logic: [
    'Suppose P is true and Q is false. Compare the implication with its expression using OR.',
    ['P ⇒ Q', [1, 0, 3]],
    ['NOT P OR Q', [1, 0, 4]],
    'Both gates return false. In the other three rows, either P is false or Q is true. Checking all four rows establishes the equivalence for Boolean inputs.',
  ],
  graphs: [
    'Increase the cost of the middle edge B–C. When is the detour via B worth taking?',
    ['Cost 1', [6, 2, 1, 9]],
    ['Cost 7', [6, 2, 7, 9]],
    'A–B–C–D costs 5 at first. With the expensive middle edge it costs 11 and A–C–D wins at 7. The two routes tie when the middle edge costs 3.',
  ],
  algorithms: [
    'With multiplier eight, does the quadratic model always use more operations?',
    ['n = 32', [32, 8]],
    ['n = 64', [64, 8]],
    'At 32 the quadratic count is 1,024 against 1,280. At 64 it is 4,096 against 3,072. The ratio crosses one as the input grows.',
  ],
  numerical: [
    'Start at 3 and aim for √2. How much does the residual fall in three more steps?',
    ['One step', [3, 2, 1]],
    ['Four steps', [3, 2, 4]],
    'The first estimate 11/6 leaves a residual of 49/36. By the fourth step the residual is below 0.000001. Squaring the estimate gives a check that does not need the exact root.',
  ],
  data: [
    'Keep the line y = x + 1 fixed. What does moving only the last observation do to the error?',
    ['Last y = 7', [1, 1, 7]],
    ['Last y = 11', [1, 1, 11]],
    'The prediction at x = 6 is 7. The residual grows from 0 to 4, adding 16 to the sum of squares. The increase in the mean squared error is 16/7.',
  ],
  complex: [
    'The first factor turns by 30°. Where does the product land when the second angle switches sign?',
    ['Turn 60°', [30, 60, 1.5, 1]],
    ['Turn −60°', [30, -60, 1.5, 1]],
    'The total turn moves from 90° to −30°. The radius stays 1.5, so the imaginary component moves from 1.5 to −0.75 without changing the product’s length.',
  ],
  fields: [
    'At (1, 1), change the sign of the y² term. Which component of the gradient reverses?',
    ['Saddle', [0, 1, 1]],
    ['Bowl', [1, 1, 1]],
    'The gradient moves from (1, −1) to (1, 1). Both have length √2. Equal steepness can point in quite different directions.',
  ],
  dynamics: [
    'Compare an undamped spring with a critically damped one at one second. Which has crossed equilibrium?',
    ['Free', [0, 3, 1]],
    ['Critical', [1, 3, 1]],
    'The free spring is at cos(3), about −0.99. The critical solution 4e⁻³ is about 0.199. It approaches zero from above without crossing.',
  ],
  signals: [
    'Sample a 7 Hz cosine twice. Can a slower wave pass through exactly the same samples?',
    ['10 Hz rate', [7, 10]],
    ['20 Hz rate', [7, 20]],
    'At 10 Hz, 7 and 3 add to the sample rate. Their cosine samples match. At 20 Hz the 7 Hz tone falls below the 10 Hz Nyquist frequency and the apparent frequency is 7 Hz.',
  ],
  control: [
    'Keep the gain at four. Can changing only the time step make the numerical response diverge?',
    ['Step 0.2', [4, 0.2]],
    ['Step 0.5', [4, 0.5]],
    'The equilibrium stays at 0.8. The first step size gives a factor of zero and lands there immediately. The second gives −1.5, so the error switches sign and grows by half each step.',
  ],
  optimization: [
    'After six iterations, does increasing the step always bring the point closer to the minimum?',
    ['Step 0.5', [0.5, 6]],
    ['Step 0.75', [0.75, 6]],
    'With step 0.5 both coordinates halve in magnitude. At 0.75 the y factor is −1.25, so that coordinate grows and alternates signs even as x shrinks.',
  ],
  stochastic: [
    'Make the system switch state with certainty. Does its distribution ever settle if it starts in A?',
    ['Ten steps', [1, 1, 1, 10]],
    ['Eleven steps', [1, 1, 1, 11]],
    'The chain is back in A after ten steps and in B after eleven. The half-and-half distribution would stay fixed. Starting in A instead gives an endless alternation.',
  ],
}
