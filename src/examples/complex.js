export default function multiplyPolar(
  angleA,
  angleB,
  radiusA,
  radiusB,
) {
  const radius = radiusA * radiusB
  const degrees = angleA + angleB
  // Convert the total turn to radians before projecting.
  const turn = (degrees * Math.PI) / 180
  const real = radius * Math.cos(turn)
  const imaginary = radius * Math.sin(turn)
  return { radius, degrees, real, imaginary }
}
