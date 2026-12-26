import { useRef, useState } from 'react'
import { BookOpenText, ChevronDown, ChevronRight, Check } from 'lucide-react'
import type { Lesson } from '../content/model.ts'
import type { Reading } from '../notation/read.ts'
import Equation from './Equation.tsx'
import './formula-reader.css'

export default function FormulaReader({ lesson }: { lesson: Lesson }) {
  const button = useRef<HTMLButtonElement>(null)
  const [index, show] = useState(-1)
  const [reading, ready] = useState<Reading>()
  const [failed, fail] = useState(false)
  const open = index >= 0
  async function toggle() {
    if (open) {
      show(-1)
      return
    }
    show(0)
    if (reading) return
    fail(false)
    try {
      const { readings } = await import('../notation/index.ts')
      const current = readings[lesson.id]
      if (current) ready(current)
      else fail(true)
    } catch {
      fail(true)
    }
  }
  const section = reading?.parts[index]
  return (
    <div className="formula-reader">
      <Equation tex={lesson.formula} focus={section?.mark} />
      <div className="reader-tools no-print">
        <button
          type="button"
          onClick={toggle}
          ref={button}
          className="reader-toggle"
          aria-expanded={open}
          aria-controls="read-formula"
        >
          <BookOpenText />
          Walk through the formula
          <ChevronDown />
        </button>
        <div id="read-formula" hidden={!open}>
          {open &&
            (reading ? (
              <>
                <div className="reader-tabs" role="group" aria-label="Formula steps">
                  {['Part 1', 'Part 2', 'Example'].map((label, i) => (
                    <button key={label} type="button" onClick={() => show(i)} aria-pressed={index === i}>
                      {label}
                    </button>
                  ))}
                </div>
                <p aria-live="polite">{section ? section.words : reading.example}</p>
                <button
                  type="button"
                  onClick={() => {
                    if (index === 2) button.current?.focus({ preventScroll: true })
                    show(index === 2 ? -1 : index + 1)
                  }}
                  className="link reader-next"
                >
                  {index === 0 ? 'Next part' : index === 1 ? 'Check with numbers' : 'Finish walkthrough'}
                  {index === 2 ? <Check /> : <ChevronRight />}
                </button>
              </>
            ) : failed ? (
              <p role="status">
                The walkthrough could not load. The original formula is above. Reopen this guide to try
                again.
              </p>
            ) : (
              <p role="status">Loading the walkthrough…</p>
            ))}
        </div>
      </div>
    </div>
  )
}
