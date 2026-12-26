export default function feedback(gain, step) {
  const equilibrium = gain / (1 + gain)
  const factor = 1 - step * (1 + gain)
  let y = 0
  // Take five Euler steps towards the target of one.
  for (let i = 0; i < 5; i++) {
    const rate = -y + gain * (1 - y)
    y += step * rate
  }
  return { equilibrium, factor, afterFive: y }
}
