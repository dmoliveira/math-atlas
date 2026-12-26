// Regenerate the small README gallery using the actual interactive drawings.
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Resvg } from '@resvg/resvg-js'
import { mkdirSync, writeFileSync } from 'node:fs'
import { chapters } from '../src/content/catalog.ts'
import Art from '../src/art/ProjectArt.tsx'
import { drawings, Stage } from '../src/spatial/render.tsx'
import { getModel } from '../src/spatial/catalog.ts'
const dest = 'docs/gallery'
mkdirSync(dest, { recursive: true })

function save(name: string, source: string, width: number, height: number) {
  const svg =
    '<svg width="' +
    width +
    '" height="' +
    height +
    '" xmlns="http://www.w3.org/2000/svg"><rect rx="20" width="100%" height="100%" fill="#f5f7ef"/>' +
    source +
    '</svg>'
  writeFileSync(dest + '/' + name + '.png', new Resvg(svg).render().asPng())
}
for (const id of ['measurement', 'breadth-first', 'hessian']) {
  const m = getModel(id)!
  const { drawing } = drawings[m.id](id === 'breadth-first' ? 2 : m.values[2], m.view)
  save(
    id,
    renderToStaticMarkup(<Stage drawing={drawing} />).replace(
      'viewBox=',
      'width="640" height="400" viewBox=',
    ),
    640,
    400,
  )
}
const board = chapters.map((c, i) => {
  const diagram = renderToStaticMarkup(<Art id={c.id} />, { identifierPrefix: 'p' + i }).replace(
    'viewBox=',
    'width="316" height="166" viewBox=',
  )
  return (
    '<g transform="translate(' + (i % 4) * 320 + ' ' + Math.floor(i / 4) * 178 + ')">' + diagram + '</g>'
  )
})
save('projects', board.join(''), 1280, Math.ceil(chapters.length / 4) * 178)
