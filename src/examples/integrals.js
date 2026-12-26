export default function rectangles(slices, rule, end) {
  const width = end / slices
  const offset = [0, 0.5, 1][rule] // left, middle, right
  let estimate = 0
  for (let i = 0; i < slices; i++) {
    const x = (i + offset) * width
    estimate += x ** 2 * width
  }
  const exact = end ** 3 / 3
  return { estimate, exact, error: Math.abs(estimate - exact) }
}
