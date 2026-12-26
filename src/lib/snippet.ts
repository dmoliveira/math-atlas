export type Example = (...args: number[]) => Record<string, string | number | boolean>

// Keep the teaching source readable even when the application itself is minified.
// Display options and camera settings follow the mathematical inputs in each lab.
export function snippet(raw: string, values: number[]) {
  const match = raw.match(/^export default function (\w+)\(([^)]*)\)/)
  if (!match) throw Error('Expected a named lab function')
  const parameters = match[2]
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean)
  const inputs = values.slice(0, parameters.length)
  const call = match[1] + '(' + inputs.join(', ') + ')'
  const source = raw.replace('export default ', '').trim() + '\n\nconsole.log(' + call + ')\n'
  return { source, inputs, parameters }
}
