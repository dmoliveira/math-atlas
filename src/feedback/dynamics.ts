export default {
  'rate-laws': {
    'Checking the entire initial value problem':
      'The full problem includes the starting value. Adding a nonzero constant changes that value. Which narrower check would erase the constant?',
    'Checking the full function at every time against the known solution':
      'Comparing all times includes the starting time, where the wrong constant would be visible. Look for an operation that loses a constant.',
  },
  separation: {
    'It is always impossible':
      'Substitute u = 0 directly into the original decay equation. Both sides can vanish. Which algebraic step prevents that substitution later?',
    'It makes time negative':
      'Setting the state to zero leaves the time coordinate alone. Inspect the denominator introduced while separating the variables.',
  },
  equilibria: {
    'Always stable':
      'Try y′ = y³ around zero. Its derivative with respect to y vanishes there, but a small positive state grows.',
    'Always unstable':
      'Try y′ = −y³. The slope of the rate law is zero at equilibrium, yet on both sides the motion points back towards zero.',
  },
  'euler-step': {
    '1 − hk > 1':
      'Test a factor of 1.1 on the value 2. Repeated multiplication increases the magnitude. The error needs to shrink after each step.',
    'h must exceed 2/k':
      'Try h = 3/k. The multiplier becomes −2. Each step reverses sign and doubles the magnitude. Think about a multiplier closer to zero.',
  },
  oscillation: {
    'It quadruples':
      'In the expression √(stiffness/mass), the mass is underneath the fraction bar. Increasing it decreases the quantity inside the root.',
    'It doubles':
      'Doubling would occur if stiffness quadrupled. Here the factor of four belongs to the denominator. Take its square root there.',
  },
  damping: {
    'Large imaginary part alone':
      'The imaginary part sets the speed of rotation. In exp((a + ib)t), which part sets the size of the multiplier?',
    'Positive real part':
      'A positive real part gives exponential growth. Think about the sign needed to reduce the magnitude at later times.',
  },
}
