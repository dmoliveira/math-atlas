import katex from 'katex'
import 'katex/dist/katex.min.css'

export default function Equation({ tex }: { tex: string }) {
  // Keep large operators and fractions, but permit line breaks between clauses
  // and at relations on narrow displays. MathML stays a single expression.
  const display = '\\displaystyle ' + tex.replace(/(\\q?quad)\b/g, '$1\\allowbreak ')
  const html = katex.renderToString(display, { throwOnError: false, trust: false })
  return (
    <div
      className="equation"
      tabIndex={0}
      role="group"
      aria-label="Formula"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
