export default function transform(scale, h, k, curve) {
  const choices = [(x) => x ** 2, Math.abs, Math.sin, (x) => 2 ** x]
  const f = choices[curve]
  const g = (x) => scale * f(x - h) + k
  // At x = h, the input to the original function is zero.
  return { atShift: g(h), atOrigin: g(0) }
}
