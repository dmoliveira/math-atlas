import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
import { chapters, lessons } from '../src/content/catalog.ts'
import { films } from '../src/content/films.ts'
function run(command, args) {
  const result = spawnSync(command, args, { maxBuffer: 4e6 })
  if (result.error || result.status !== 0) throw new Error(String(result.error || result.stderr))
  return result.stdout
}
const folder = 'public/media/'
const seconds = (s) => s.split(':').reduce((v, d) => v * 60 + Number(d), 0)
let totalAudio = 0,
  totalVideo = 0
function checkAudio(file, intervals) {
  const meta = JSON.parse(
    run('ffprobe', ['-v', 'error', '-of', 'json', '-show_streams', '-show_format', file]),
  )
  const duration = Number(meta.format.duration)
  assert.ok(duration > 3, file)
  const audio = meta.streams.find((s) => s.codec_type === 'audio')
  assert.ok(audio && Number(audio.duration) > duration - 0.2, file)
  const samples = run('ffmpeg', [
    '-v',
    'error',
    '-i',
    file,
    '-vn',
    '-ac',
    '1',
    '-ar',
    '8000',
    '-f',
    's16le',
    '-',
  ])
  const energy = (start, end) => {
    const from = Math.round(start * 8000) * 2
    const until = Math.min(samples.length, Math.round(end * 8000) * 2)
    let sum = 0
    for (let i = from; i < until; i += 2) sum += samples.readInt16LE(i) ** 2
    assert.ok(Math.sqrt(sum / ((until - from) / 2)) > 350, file + ' near ' + start)
  }
  if (intervals) {
    assert.ok(Math.abs(duration - intervals.at(-1)) < 0.12, file)
    for (let i = 1; i < intervals.length; i++) energy(intervals[i - 1], intervals[i])
  } else energy(0, duration)
  return { meta, duration }
}
let totalTours = 0,
  recorded = 0
for (const c of chapters) {
  const file = 'src/tours/timing/' + c.id + '.json'
  if (!existsSync(file)) continue
  const cues = JSON.parse(readFileSync(file, 'utf8'))
  for (const { id } of c.lessons) {
    totalTours += checkAudio('public/tours/' + id + '.mp3', cues[id].times).duration
    recorded++
  }
}
console.log(recorded + ' narrated figures (' + totalTours.toFixed(1) + 's)')
for (const item of [...lessons, ...chapters]) {
  const movie = 'labTitle' in item
  const file = folder + item.id + (movie ? '.mp4' : '.mp3')
  const { meta, duration } = checkAudio(file)
  if (!movie) {
    totalAudio += duration
    continue
  }
  totalVideo += duration
  const webm = folder + item.id + '.webm'
  const alternate = JSON.parse(
    run('ffprobe', ['-v', 'error', '-of', 'json', '-show_streams', '-show_format', webm]),
  )
  assert.ok(Math.abs(Number(alternate.format.duration) - duration) < 0.2, webm)
  assert.deepEqual(
    alternate.streams.map((s) => s.codec_name),
    ['vp9', 'opus'],
  )
  run('ffmpeg', ['-v', 'error', '-xerror', '-threads', '2', '-i', webm, '-f', 'null', '-'])
  const video = meta.streams.find((s) => s.codec_type === 'video')
  assert.equal(video.codec_name, 'h264')
  assert.equal(video.width, 1024)
  assert.equal(video.height, 576)
  assert.ok(Number(video.nb_frames) > duration * 14)
  const bytes = run('ffmpeg', [
    '-v',
    'error',
    '-threads',
    '2',
    '-i',
    file,
    '-vf',
    'fps=1,crop=640:380:40:120,scale=64:38',
    '-pix_fmt',
    'gray',
    '-f',
    'rawvideo',
    '-',
  ])
  const snapshots = new Set()
  for (let i = 0; i < bytes.length; i += 64 * 38)
    snapshots.add(bytes.subarray(i, i + 64 * 38).toString('base64'))
  assert.ok(snapshots.size >= 3, file + ' needs changing frames')
  const cues = readFileSync(folder + item.id + '.vtt', 'utf8')
    .trim()
    .split(/\n\n/)
  assert.equal(cues.shift(), 'WEBVTT')
  let last = 0
  const words = []
  for (const cue of cues) {
    const [stamp, ...lines] = cue.split('\n')
    const [from, to] = stamp.split(' --> ').map(seconds)
    assert.ok(last <= from && to - from >= 1 && to <= duration, file + ' ' + stamp)
    assert.ok(lines.length <= 2 && lines.every((l) => l.length <= 40))
    last = to
    words.push(...lines)
  }
  assert.equal(words.join(' '), films[item.id].map((c) => c[0]).join(' '))
  console.log(
    item.id,
    duration.toFixed(1) + 's',
    cues.length + ' cues',
    snapshots.size + ' unique sampled frames',
  )
}
console.log(
  lessons.length +
    ' audio tracks (' +
    totalAudio.toFixed(1) +
    's), ' +
    chapters.length +
    ' captioned films (' +
    totalVideo.toFixed(1) +
    's)',
)
