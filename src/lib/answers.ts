// Only parse literals. No expression evaluation or dynamic code execution.
export function parseAnswer(text: string): number | null {
  const parts = text.trim().replaceAll('−', '-').split('/')
  if (parts.length > 2 || parts.some((p) => !/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(p.trim())))
    return null
  const [n, d = 1] = parts.map(Number)
  const value = n / d
  return Number.isFinite(n) && Number.isFinite(d) && d !== 0 && Number.isFinite(value) ? value : null
}
export function grade(text: string, expected: number) {
  const value = parseAnswer(text)
  if (value === null) return 'invalid'
  // Three decimal places are enough even for rational or irrational answers.
  return Math.abs(value - expected) <= 0.0005000001 ? 'correct' : 'again'
}

export function choices(id: string, items: string[], seed = 0) {
  const shuffled = [...items]
  let code = seed
  for (const c of id) code = (Math.imul(31, code) + c.charCodeAt(0)) >>> 0
  for (let i = items.length - 1; i > 0; i--) {
    const j = code % (i + 1)
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    code = Math.floor(code / (i + 1))
  }
  return shuffled
}
