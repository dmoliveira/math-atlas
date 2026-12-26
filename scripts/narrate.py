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
        samples = synthesize(name, lesson['intuition'])
        encode(name, samples, out / f'{name}.mp3')


if __name__ == '__main__':
    if len(sys.argv) == 1:
        lessons()
