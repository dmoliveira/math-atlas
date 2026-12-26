// Each selection is a complete, unique TeX fragment of the lesson formula.
// Never accept markup or arbitrary formula input from the reader.
export const t = String.raw
export function read(a: string, first: string, b: string, second: string, example: string) {
  return {
    parts: [
      { mark: a, words: first },
      { mark: b, words: second },
    ],
    example,
  }
}
export type Reading = ReturnType<typeof read>
export function highlight(source: string, mark: string) {
  const index = source.indexOf(mark)
  if (!mark || index < 0 || index !== source.lastIndexOf(mark)) return source
  return (
    source.slice(0, index) +
    t`\textcolor{#9b3916}{\underline{` +
    mark +
    '}}' +
    source.slice(index + mark.length)
  )
}
