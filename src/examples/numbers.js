export default function subdivide(numerator, denominator, scale) {
  // Split every piece, including the unshaded ones.
  const shaded = numerator * scale
  const piecesPerWhole = denominator * scale
  return { shaded, piecesPerWhole, value: shaded / piecesPerWhole }
}
