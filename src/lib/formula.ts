import katex from 'katex'

// Keep large operators and fractions, but permit breaks between clauses
// and at relations on narrow displays. MathML stays a single expression.
export function formula(tex: string) {
  const display = '\\displaystyle ' + tex.replace(/(\\q?quad)\b/g, '$1\\allowbreak ')
  return katex.renderToString(display, { throwOnError: true, trust: false })
}
