export default function slopes(x, h) {
  const f = (t) => t ** 2
  // A secant needs two distinct points.
  const secant = h === 0 ? 'Undefined' : (f(x + h) - f(x)) / h
  const tangent = 2 * x
  return { secant, tangent }
}
