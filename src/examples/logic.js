export default function truthTable(first, second, gate) {
  const p = Boolean(first)
  const q = Boolean(second)
  // Implication fails only when p is true and q is false.
  const gates = [
    p && q,
    p || q,
    p !== q,
    !(p && !q),
    !p || q,
    !(p && q),
  ]
  const output = gates[gate]
  return { p, q, output }
}
