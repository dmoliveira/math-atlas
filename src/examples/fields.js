export default function surfaceSlope(surface, x, y) {
  function height(u, v) {
    if (surface === 0) return (u ** 2 - v ** 2) / 2
    if (surface === 1) return (u ** 2 + v ** 2) / 2
    if (surface === 2) {
      const a = (u - 0.8) ** 2 + (v + 0.55) ** 2
      const b = (u + 1) ** 2 + (v - 0.3) ** 2
      return 2.55 * Math.exp(-1.65 * a) + 1.65 * Math.exp(-2 * b)
    }
    return Math.cos(2.4 * Math.hypot(u, v))
  }
  // Sample both sides. The distance between samples is 2h.
  const h = 0.00001
  const dx = (height(x + h, y) - height(x - h, y)) / (2 * h)
  const dy = (height(x, y + h) - height(x, y - h)) / (2 * h)
  return {
    height: height(x, y),
    dx,
    dy,
    steepestRate: Math.hypot(dx, dy),
  }
}
