import { formula } from '../lib/formula.ts'
import { highlight } from './read.ts'

// A visual underline is a navigation cue, never a mathematical operator.
// Retain the original MathML and TeX annotation for assistive technology.
export function highlightedFormula(tex: string, part?: string) {
  const original = formula(tex)
  if (!part) return original
  const marked = highlight(tex, part)
  if (marked === tex) return original
  const decorated = formula(marked)
  const boundary = '<span class="katex-html"'
  const before = original.indexOf(boundary)
  const after = decorated.indexOf(boundary)
  return before < 0 || after < 0 ? original : original.slice(0, before) + decorated.slice(after)
}
