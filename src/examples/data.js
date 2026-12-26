export default function fitLine(slope, intercept, last) {
  const observations = [1, 3, 3, 6, 5, 7, last]
  let sumOfSquares = 0
  for (let x = 0; x < observations.length; x++) {
    const predicted = slope * x + intercept
    const residual = observations[x] - predicted
    sumOfSquares += residual ** 2
  }
  return {
    sumOfSquares,
    meanSquare: sumOfSquares / observations.length,
  }
}
