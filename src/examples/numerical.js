export default function squareRoot(guess, target, steps) {
  let x = guess
  // Average an estimate with its partner in x * (target / x).
  for (let i = 0; i < steps; i++) {
    x = (x + target / x) / 2
  }
  return { x, residual: Math.abs(x ** 2 - target) }
}
