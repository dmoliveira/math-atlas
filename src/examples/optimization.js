export default function descend(step, iterations) {
  let x = 1.5
  let y = 1
  for (let i = 0; i < iterations; i++) {
    // The gradient of this loss is (x, 3y).
    x -= step * x
    y -= step * 3 * y
  }
  const loss = (x ** 2 + 3 * y ** 2) / 2
  return { x, y, loss }
}
