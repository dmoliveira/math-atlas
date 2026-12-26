export default function compareCounts(n, multiplier) {
  const quadratic = n ** 2
  const logLinear = multiplier * n * Math.log2(n)
  // Both curves model work. Their ratio has no units.
  return { quadratic, logLinear, ratio: quadratic / logLinear }
}
