"""Rebuild local narration using Kokoro ONNX and FFmpeg. See docs/media.md."""
import hashlib
import json
from pathlib import Path
import subprocess
import sys

import numpy as np
from kokoro_onnx import Kokoro

root = Path(__file__).resolve().parents[1]
local = root / '.local'
out = root / 'public/media'
out.mkdir(parents=True, exist_ok=True)
cache = local / 'audio'
cache.mkdir(parents=True, exist_ok=True)
voice = 'af_heart'
speed = 0.97
model = None


def synthesize(name, text):
    global model
    key = hashlib.sha256(f'{voice} {speed} {text}'.encode()).hexdigest()
    target = cache / f'{name}-{key}.npy'
    if target.is_file():
        return np.load(target)
    if model is None:
        model = Kokoro(str(local / 'kokoro-v1.0.int8.onnx'), str(local / 'voices-v1.0.bin'))
    samples, rate = model.create(text, voice=voice, speed=speed, lang='en-us')
    assert rate == 24000 and np.isfinite(samples).all()
    assert len(samples) > 24000 and np.max(np.abs(samples)) > 0.01
    np.save(target, samples)
    return samples


def encode(name, samples, path):
    print(f'{name} {len(samples)/24000:.2f}s', flush=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', '24000',
        '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-17:LRA=10:TP=-1.5', '-ar', '24000',
        '-map_metadata', '-1', '-b:a', '64k', str(path)], input=samples.astype('<f4').tobytes(), check=True)


def read_data(module, expression):
    source = f"import * as data from './src/content/{module}.ts'; console.log(JSON.stringify({expression}))"
    return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', source], cwd=root))


def lessons():
    for lesson in read_data('catalog', 'data.lessons'):
        name = lesson['id']
        if len(sys.argv) > 2 and name not in sys.argv[2:]:
            continue
        samples = synthesize(name, lesson['intuition'])
        encode(name, samples, out / f'{name}.mp3')


def stamp(seconds):
    ms = round(1000 * seconds)
    return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02}.{ms % 1000:03}'


def caption_lines(line):
    import textwrap
    # Balance screen time. Prefer sentence boundaries over fragments.
    words = line.split()
    if len(textwrap.wrap(line, 40)) <= 2:
        return ['\n'.join(textwrap.wrap(line, 40))]
    candidates = []
    for i in range(1, len(words)):
        left, right = ' '.join(words[:i]), ' '.join(words[i:])
        pieces = [textwrap.wrap(left, 40), textwrap.wrap(right, 40)]
        if max(map(len, pieces)) > 2:
            continue
        score = abs(len(left) - len(right)) - (42 if left[-1] in '.?!' else 0)
        if min(len(left.split()), len(right.split())) < 4:
            score += 55
        candidates.append((score, ['\n'.join(lines) for lines in pieces]))
    return min(candidates)[1]


def film_audio():
    for name, cuts in read_data('films', 'data.films').items():
        if len(sys.argv) > 2 and name not in sys.argv[2:]:
            continue
        timeline = []
        cues = ['WEBVTT', '']
        track = [np.zeros(7200)]
        for i, (line, values) in enumerate(cuts):
            samples = synthesize(f'film-{name}-{i}', line)
            start = sum(map(len, track)) / 24000
            end = start + len(samples) / 24000
            timeline.append({'start': start, 'end': end, 'controls': values})
            chunks = caption_lines(line)
            pos = start
            for part in chunks:
                stop = pos + (end-start)*len(part.split())/len(line.split())
                cues.extend([f'{stamp(pos)} --> {stamp(stop)}', part, ''])
                pos = stop
            track.extend([samples, np.zeros(14400)])
        (out / f'{name}.vtt').write_text('\n'.join(cues))
        (local / f'{name}.json').write_text(json.dumps(timeline))
        if sys.argv[1] == 'films':
            encode(name, np.concatenate(track), local / f'{name}.mp3')


if __name__ == '__main__':
    if len(sys.argv) == 1 or sys.argv[1] == 'lessons':
        lessons()
    elif sys.argv[1] in ('films', 'captions'):
        film_audio()
    else:
        raise SystemExit('Usage: narrate.py [films|captions] [chapter IDs]')
