// Export a copy of the rendered geometry, never the surrounding page or notebook.
export function download(svg: SVGSVGElement, label: string, name: string) {
  const output = svg.cloneNode(true) as SVGSVGElement
  output.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  const { width, height } = svg.viewBox.baseVal
  output.setAttribute('width', String(width * 2))
  output.setAttribute('height', String(height * 2))
  output.removeAttribute('class')
  output.removeAttribute('aria-hidden')
  output.querySelector('title')?.remove()
  output.setAttribute('font-family', 'sans-serif')
  const title = document.createElementNS(output.namespaceURI, 'title')
  title.textContent = label
  output.prepend(title)
  const link = document.createElement('a')
  const url = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(output)], { type: 'image/svg+xml' }),
  )
  link.href = url
  link.download = 'math-atlas-' + name + '.svg'
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}
