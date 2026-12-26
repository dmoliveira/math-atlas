export default {
  'first-order': {
    '2/e':
      'A first time constant leaves a fraction 1/e. The next interval retains that fraction of what remains. Combine the two reductions by multiplication.',
    Zero: 'Exponential decay can make the gap small without reaching zero at finite time. Substitute twice the time constant into the exponential.',
  },
  laplace: {
    '+s²':
      'A power of the transform variable comes from differentiating. The boundary term comes from evaluating the original function at the lower endpoint.',
    '−y′(0)':
      'The integral contains the first derivative. After one integration by parts the evaluated term contains the undifferentiated function. Try y(t) = 1.',
  },
  poles: {
    '−2': 'A mode from this pole is exp(−2t). Compare its height at t = 0 and t = 1. Which sign in the exponent would reverse the trend?',
    '−1 + 2i':
      'The imaginary part creates oscillation. The real part −1 controls the envelope. Follow its magnitude for one second.',
  },
  feedback: {
    '1 − L':
      'Start with y = L(r − y). Expanding gives −Ly on the right. Track its sign when you move that term to the left.',
    'L alone':
      'The output appears on both sides of the loop equation. Collect y and Ly before factoring out y. What coefficient accompanies the original y?',
  },
  pid: {
    'A constant bias':
      'A fixed bias remains unchanged during a rapid fluctuation. Compare two signals with equal amplitude and very different rates of change.',
    Integral:
      'A fast oscillation contributes small areas that repeatedly cancel in the accumulated error. Which operation magnifies a short, steep change?',
  },
  'discrete-stability': {
    '1': 'Successive powers of 1 remain at 1. Alternation needs a sign change, and decay needs a magnitude below one.',
    '−1.2':
      'The negative sign alternates the direction, but the magnitude 1.2 grows under repeated multiplication. Check both sign and absolute value.',
  },
}
