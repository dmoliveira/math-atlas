import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Resvg } from '@resvg/resvg-js'
import { spawn } from 'node:child_process'
import { readFileSync, existsSync, writeFileSync } from 'node:fs'
import { once } from 'node:events'
import { chapters } from '../src/content/catalog.ts'
import { idNumber } from '../src/content/paths.ts'
import { experiments } from '../src/labs/index.ts'
import { Diagram, teal, orange, ink } from '../src/labs/plot.tsx'
import type { Chapter } from '../src/content/model.ts'

type Beat = { start: number; end: number; controls: number[] }
const fps = 15
const local = '.local/'
const out = 'public/media/'
const width = 1024,
  height = 576
// Avoid rescanning the system font catalogue for each video frame.
const fontFiles = ['Arial', 'Arial Bold', 'Georgia Bold'].map(
  (name) => '/System/Library/Fonts/Supplemental/' + name + '.ttf',
)
const font = fontFiles.every((path) => existsSync(path))
  ? { loadSystemFonts: false, fontFiles, defaultFontFamily: 'Arial' }
  : { defaultFontFamily: 'sans-serif' }
function frame(c: Chapter, timeline: Beat[], time: number, duration: number) {
  const exp = experiments[c.id]
  const i = Math.max(
    0,
    timeline.findLastIndex((beat) => time >= beat.start),
  )
  const target = timeline[i],
    past = timeline[Math.max(0, i - 1)]
  const phase = Math.min(1, Math.max(0, (time - target.start) / ((target.end - target.start) * 0.8)))
  const a = phase * phase * (3 - 2 * phase)
  const values = target.controls.map((v, j) => {
    const k = exp.knobs[j]
    const value = v * a + past.controls[j] * (1 - a)
    return Number((Math.round(value / k[3]) * k[3]).toFixed(5))
  })
  const scene = exp.draw(values)
  const svg = renderToStaticMarkup(
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      fontFamily="Arial, sans-serif"
      fill={ink}
    >
      <rect width="1024" height="576" fill="#fcfaf4" />
      <circle cx="49" cy="38" r="8" fill="#ed682c" />
      <text x="68" y="44" fontSize="17" letterSpacing="2" fontWeight="bold" fill={teal}>
        MATH ATLAS　 /　 LAB {idNumber(c)}
      </text>
      <text x="40" y="91" fontSize="36" fontWeight="bold" fontFamily="Georgia, serif">
        {c.labTitle}
      </text>
      <text x="980" y="48" fontSize="19" textAnchor="end">
        0{i + 1}　/　04
      </text>
      <rect x="32" y="117" width="658" height="392" rx="15" fill="#fff" stroke="#d7e0d7" />
      <svg x="38" y="120" width="646" height="384" viewBox="0 0 600 360">
        <Diagram scene={scene} title={c.labTitle} />
      </svg>
      <rect x="708" y="117" width="284" height="392" rx="15" fill="#e6efe6" />
      {scene.readings.map(([key, value], j) => (
        <g key={key} transform={'translate(735 ' + (171 + j * (300 / scene.readings.length)) + ')'}>
          <text fontSize="17" fill="#38594d">
            {key}
          </text>
          <text y="34" fill={teal} fontSize={String(value).length > 15 ? 18 : 26} fontWeight="bold">
            {value}
          </text>
        </g>
      ))}
      <rect x="32" y="547" height="4" rx="2" width="960" fill="#d4e1d9" />
      <rect x="32" y="547" height="4" rx="2" width={(960 * time) / duration} fill={orange} />
    </svg>,
  )
  return new Resvg(svg, { font }).render()
}
async function render(c: Chapter) {
  const timeline = JSON.parse(readFileSync(local + c.id + '.json', 'utf8')) as Beat[]
  const duration = timeline.at(-1)!.end + 0.6
  const frames = Math.ceil(duration * fps)
  const started = Date.now()
  writeFileSync(local + c.id + '-preview.png', frame(c, timeline, duration * 0.43, duration).asPng())
  if (process.argv.includes('--preview')) return
  const video = spawn(
    'ffmpeg',
    [
      '-loglevel',
      'error',
      '-y',
      '-f',
      'rawvideo',
      '-pixel_format',
      'rgba',
      '-video_size',
      width + 'x' + height,
      '-framerate',
      String(fps),
      '-i',
      'pipe:0',
      '-i',
      local + c.id + '.mp3',
      '-c:v',
      'libx264',
      '-threads',
      '3',
      '-preset',
      'veryfast',
      '-crf',
      '21',
      '-pix_fmt',
      'yuv420p',
      '-c:a',
      'aac',
      '-b:a',
      '80k',
      '-movflags',
      '+faststart',
      '-map_metadata',
      '-1',
      out + c.id + '.mp4',
    ],
    { stdio: ['pipe', 'ignore', 'inherit'] },
  )
  const ended = once(video, 'close')
  for (let i = 0; i < frames; i++) {
    const data = frame(c, timeline, i / fps, duration).pixels
    if (!video.stdin.write(data)) await once(video.stdin, 'drain')
  }
  video.stdin.end()
  const [code] = await ended
  if (code !== 0) throw new Error(c.id + ' failed, ffmpeg ' + code)
  console.log(c.id, frames, 'frames', Math.round((Date.now() - started) / 1000) + 's render')
}
for (const c of chapters) {
  const only = process.argv.slice(2).filter((s) => !s.startsWith('--'))
  if (only.length && !only.includes(c.id)) continue
  if (process.argv.includes('--missing') && existsSync(out + c.id + '.mp4')) continue
  await render(c)
}
