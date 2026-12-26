# Rebuilding the media

The application serves pre-rendered files. Only contributors changing narration or films need the tools below. Run commands from the repository root after `npm ci`. Use Node 24 or newer, Python 3.12, [uv](https://docs.astral.sh/uv/) and an FFmpeg build with ffprobe, libx264, libvpx-vp9 and libopus.

## Narration

The spoken words come from each lesson’s `intuition` and the four beats in [films.ts](../src/content/films.ts). Narration uses [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) through [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx), voice `af_heart`, speed 0.97. Render locally. Do not commit model weights, caches or the virtual environment.

~~~sh
uv venv --python 3.12 .local/narrator
uv pip install --python .local/narrator/bin/python kokoro-onnx==0.6.1
release=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
curl -fLsS "$release/kokoro-v1.0.int8.onnx" -o .local/kokoro-v1.0.int8.onnx
curl -fLsS "$release/voices-v1.0.bin" -o .local/voices-v1.0.bin
shasum -a 256 .local/kokoro-v1.0.int8.onnx .local/voices-v1.0.bin
~~~

The model and voice hashes used for this edition are, in order,

~~~text
6e742170d309016e5891a994e1ce1559c702a2ccd0075e67ef7157974f6406cb
bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d
~~~

Run `.local/narrator/bin/python scripts/narrate.py lessons fractions` to replace one introduction. Omit the lesson ID to rebuild all introductions. The visible paragraph is the transcript. Listen to any changed words, especially notation, names and numbers.

## Films and captions

For a single chapter, run the following commands in sequence. Omit the final chapter ID on each line for the entire course.

~~~sh
.local/narrator/bin/python scripts/narrate.py films geometry
npx tsx scripts/render.tsx geometry
node scripts/alternative-video.mjs geometry
~~~

The first command generates speech, a local timeline and timed WebVTT captions. The second draws the lab state at 15 frames per second with React and resvg and streams the 1024 × 576 frames to FFmpeg. It exports an MP4 with H.264 and AAC. The last command produces a VP9 and Opus WebM. Fonts and encoder builds can affect the exact bytes. Preview a still with `npx tsx scripts/render.tsx --preview geometry` after creating the timeline.

Run `node scripts/verify-media.mjs` for duration, audio, codec, motion and caption checks. Watch the changed film with captions. Confirm the spoken claim against the display at each step. Open each step in the transcript to confirm that the interactive values agree.

## Cover

See [the four illustration prompts](artwork.md). With Playwright Chromium installed, `node scripts/banner.mjs` typesets the cover from the existing summit illustration and locally bundled fonts.

## Lesson preview and catalogue art

Run `npx tsx scripts/lesson-preview.tsx` with Chromium and FFmpeg installed to rebuild [the README animation](figures.gif). Its 40 frames render the current fractions, Hessian and Fourier series lesson models. It contains no sound. The default site figures stay still until the learner moves a control.

The [twenty topic illustrations](../src/art/TopicArt.tsx) use the same geometric drawing functions as the lessons. They are decorative. Open the corresponding lesson for a labelled model, a control and a description that updates with the picture.

The project illustrations live in [ProjectArt.tsx](../src/art/ProjectArt.tsx). Run `npx tsx scripts/gallery.tsx` to regenerate the linked project sheet and the three 3D previews in [gallery](gallery). The 3D previews use the same projection, angles and camera fit as their interactive views.

## Guided figures

Each lesson model has three annotated stops in [the chapter scripts](../src/tours). The first field in each pair is an exact value on the figure dial. The second is the English transcript. Select **Read steps** to inspect the three states without loading audio. **Explain figure** plays the matching local recording. A manual step pauses narration and cues the next playback at that point.

Use the narration environment above. For example, render the numbers chapter with the following command.

~~~sh
nice -n 15 .local/narrator/bin/python scripts/tours.py numbers
~~~

Pass one or more chapter IDs or omit the IDs for the entire course. Only changed text and missing recordings are rendered. Use `--force` after a voice or encoder change. The build writes one MP3 per lesson to `public/tours/` and one timing file per chapter to `src/tours/timing/`. The timing file holds three start times and the end in seconds, plus a SHA-256 digest of the three lines joined by line breaks. Keep the timing file and the audio together in a commit. No model weights or voice files are distributed in the repository.

Run `npm test` to check the dial positions and transcript hashes. Listen to the changes and compare the discussion with the actual model, including endpoints. Seek from a silent step, pause the player, adjust its speed and take over with the slider. `node scripts/verify-media.mjs` also decodes all recorded stops and checks their duration and signal level.
