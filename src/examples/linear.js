export default function mapSquare(a, b, c, d) {
  // The new edges of the unit square are (a,c) and (b,d).
  const determinant = a * d - b * c
  const area = Math.abs(determinant)
  if (area === 0) return { determinant, area, orientation: 'Collapsed' }
  const orientation = determinant > 0 ? 'Preserved' : 'Reversed'
  return { determinant, area, orientation }
}
