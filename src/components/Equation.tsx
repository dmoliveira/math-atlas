import { formula } from '../lib/formula.ts'
import 'katex/dist/katex.min.css'

export default function Equation({ tex }: { tex: string }) {
  const html = formula(tex)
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
