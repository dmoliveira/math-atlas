export default function spring(damping, frequency, time) {
  const a = frequency * time
  const reference = (1 + a) * Math.exp(-a)
  // At critical damping the two roots coincide.
  if (damping === 1) return { displacement: reference, reference }
  const d = Math.sqrt(Math.abs(1 - damping ** 2))
  const t = d * a
  const ratio = damping / d
  const shape =
    damping < 1
      ? Math.cos(t) + ratio * Math.sin(t)
      : Math.cosh(t) + ratio * Math.sinh(t)
  const displacement = Math.exp(-damping * a) * shape
  return { displacement, reference }
}
