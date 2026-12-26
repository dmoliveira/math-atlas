export default function intersection(a, b, c, d) {
  // Solve ax + b = cx + d. Parallel lines never meet.
  if (a === c) {
    return { points: b === d ? 'Every point on the line' : 'None' }
  }
  const x = (d - b) / (a - c)
  const y = a * x + b
  return { x, y }
}
