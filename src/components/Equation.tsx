import { highlightedFormula } from '../notation/render.ts'
import 'katex/dist/katex.min.css'

export default function Equation({ tex, focus }: { tex: string; focus?: string }) {
  const html = highlightedFormula(tex, focus)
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
