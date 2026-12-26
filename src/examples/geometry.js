export default function unitCircle(degrees) {
  const radians = (degrees * Math.PI) / 180
  const x = Math.cos(radians)
  const y = Math.sin(radians)
  // The dial uses whole degrees. Cosine can round close to zero.
  const tangent = degrees % 180 === 90 ? 'Undefined' : y / x
  return { radians, x, y, tangent }
}
