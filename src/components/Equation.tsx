import katex from 'katex'
import 'katex/dist/katex.min.css'

export default function Equation({ tex }: { tex: string }) {
  const html = katex.renderToString(tex, { throwOnError: false, displayMode: true, trust: false })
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
