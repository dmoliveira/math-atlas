import { useState } from 'react'
import { ArrowUp, Check, Copy, Download, Terminal } from 'lucide-react'
import { comparisons } from '../content/comparisons.ts'
import { snippet, type Example } from '../lib/snippet.ts'
import './code-walk.css'

// Vite bundles both the original teaching text and the module. The site
// imports a known function and never evaluates snippets or visitor input.
const files = import.meta.glob<string>('../examples/*.js', {
  eager: true,
  import: 'default',
  query: '?raw',
})
const programs = import.meta.glob<Example>('../examples/*.js', { eager: true, import: 'default' })

function highlight(source: string) {
  const tokens =
    /(\/\/[^\n]*|'[^'\n]*'|\b(?:function|if|const|let|for|of|return|Math|Boolean|console|Object)\b|\b\d+(?:\.\d+)?\b)/g
  return source.split(tokens).map((token, i) => {
    if (i % 2 === 0) return token
    const kind = token.startsWith('//') ? 'comment' : /^[\d']/.test(token) ? 'literal' : 'keyword'
    return (
      <span key={i} className={kind}>
        {token}
      </span>
    )
  })
}

type Props = { id: string; values: number[]; apply: (v: number[]) => void }

export default function CodeWalk({ id, values, apply }: Props) {
  const file = '../examples/' + id + '.js'
  const filename = 'math-atlas-' + id + '.mjs'
  const { source, inputs } = snippet(files[file], values)
  const results = programs[file](...inputs)
  const [question, a, b, answer] = comparisons[id]
  const [copied, mark] = useState('')
  const [manual, show] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(source)
      mark(source)
      show(false)
    } catch {
      show(true)
    }
  }
  return (
    <div className="program">
      <div className="experiment">
        <div className="eyebrow">Predict the output</div>
        <p>{question}</p>
        <div className="chips">
          {[a, b].map(([name, args]) => (
            <button
              key={name}
              className="chip"
              aria-pressed={args.every((n, i) => n === inputs[i])}
              onClick={() => apply([...args, ...values.slice(args.length)])}
            >
              {name}
            </button>
          ))}
        </div>
        <section className="console">
          <div className="eyebrow">
            <Terminal /> Live output
          </div>
          <dl aria-live="polite" aria-atomic="true">
            {Object.entries(results).map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>
                  {typeof value === 'number' ? Number(value.toPrecision(6)).toString() : String(value)}
                </dd>
              </div>
            ))}
          </dl>
          <small>Preview rounded to six significant figures.</small>
        </section>
        <details className="predict">
          <summary>Explain the result</summary>
          <p>{answer}</p>
        </details>
        <button
          className="link no-print"
          onClick={() => {
            const lab = document.querySelector<HTMLElement>('.lab-grid')
            lab?.scrollIntoView({ block: 'start' })
            lab
              ?.querySelector<HTMLElement>('.control input, .control select, .mode button')
              ?.focus({ preventScroll: true })
          }}
        >
          <ArrowUp /> Back to the graph
        </button>
      </div>
      <div className="program-text">
        <div className="editor">
          <div className="row spread">
            <span>JavaScript</span>
            <button className="no-print" onClick={copy}>
              {copied === source ? (
                <>
                  <Check /> Copied
                </>
              ) : (
                <>
                  <Copy /> Copy code
                </>
              )}
            </button>
          </div>
          <pre>
            <code>{highlight(source)}</code>
          </pre>
        </div>
        {manual && (
          <div className="manual-copy">
            <label>
              Copy the selected program
              <textarea autoFocus readOnly value={source} onFocus={(e) => e.currentTarget.select()} />
            </label>
          </div>
        )}
        <p>
          The last line uses the settings above. Run the file with Node.js or paste the function and its
          call into a browser console.
        </p>
        <a
          className="link"
          href={'data:text/plain;charset=utf-8,' + encodeURIComponent(source)}
          download={filename}
        >
          <Download /> Download .mjs
        </a>
      </div>
    </div>
  )
}
