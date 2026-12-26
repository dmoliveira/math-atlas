// Keep the MP4 download and supply an open video format for browsers without AVC.
import { spawnSync } from 'node:child_process'
import { chapters } from '../src/content/catalog.ts'
const only = process.argv.slice(2)
for (const { id } of chapters) {
  if (only.length && !only.includes(id)) continue
  const base = 'public/media/' + id
  console.log('Encoding', id)
  const result = spawnSync(
    'ffmpeg',
    [
      '-loglevel',
      'error',
      '-y',
      '-i',
      base + '.mp4',
      '-c:v',
      'libvpx-vp9',
      '-cpu-used',
      '4',
      '-row-mt',
      '1',
      '-threads',
      '3',
      '-crf',
      '31',
      '-b:v',
      '0',
      '-c:a',
      'libopus',
      '-b:a',
      '56k',
      '-map_metadata',
      '-1',
      base + '.webm',
    ],
    { stdio: 'inherit' },
  )
  if (result.status !== 0) throw new Error('Failed encoding ' + id)
}
