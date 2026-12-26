"""Generate each figure's three spoken cues, saving the exact changeover times."""
import argparse
import hashlib
import json
import time

import numpy as np
import onnxruntime as rt
from kokoro_onnx import Kokoro

from narrate import encode, local, root, speed, voice

source = root / 'src/tours'
destination = root / 'public/tours'
rate = 24000


def narrator():
    options = rt.SessionOptions()
    options.intra_op_num_threads = 2
    options.inter_op_num_threads = 1
    options.add_session_config_entry('session.intra_op.allow_spinning', '0')
    session = rt.InferenceSession(str(local / 'kokoro-v1.0.int8.onnx'), options,
                                  providers=['CPUExecutionProvider'])
    return Kokoro.from_session(session, str(local / 'voices-v1.0.bin'))


def render(engine, name, lines, target):
    track = [np.zeros(round(0.2 * rate), dtype=np.float32)]
    starts = [0]
    for i, (_, text) in enumerate(lines):
        if i:
            starts.append(round(sum(map(len, track)) / rate, 3))
        audio, hz = engine.create(text, voice=voice, speed=speed, lang='en-us')
        assert hz == rate and np.isfinite(audio).all() and np.max(np.abs(audio)) > 0.01
        assert 1.0 < len(audio) / rate < 25, (name, text)
        track.extend([audio, np.zeros(round(0.65 * rate), dtype=np.float32)])
    combined = np.concatenate(track)
    tmp = local / ('figure-' + name + '.mp3')
    encode(name, combined, tmp)
    tmp.replace(target)
    return [*starts, round(len(combined) / rate, 3)]


def build(chapters, force):
    destination.mkdir(parents=True, exist_ok=True)
    (source / 'timing').mkdir(exist_ok=True)
    engine = None
    for chapter in chapters:
        path = source / (chapter + '.json')
        script = json.loads(path.read_text())
        times = source / 'timing' / path.name
        old = json.loads(times.read_text()) if times.exists() else {}
        data = {}
        started = time.monotonic()
        for name, lines in script.items():
            target = destination / (name + '.mp3')
            spoken = '\n'.join(text for _, text in lines)
            digest = hashlib.sha256(spoken.encode()).hexdigest()
            if not force and target.exists() and old.get(name, {}).get('script') == digest:
                data[name] = old[name]
                continue
            if engine is None:
                engine = narrator()
            data[name] = {'script': digest, 'times': render(engine, name, lines, target)}
        times.write_text(json.dumps(data, indent=2) + '\n')
        print(chapter, 'ready in', round(time.monotonic() - started, 1), 'seconds', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('chapters', nargs='*')
    parser.add_argument('--force', action='store_true')
    args = parser.parse_args()
    build(args.chapters or [p.stem for p in sorted(source.glob('*.json'))], args.force)
