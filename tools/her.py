"""Records Max's most common Kinyarwanda lines in Pindo's voice for the private test: python3 tools/her.py
A small set on purpose (see site/api/_her.py). Run it after tools/voice.py, because it takes his own Kinyarwanda recordings out of
index.json: the other lines are then asked for one by one, so the whole language has one voice."""
import sys, json, hashlib, subprocess, pathlib, time
import soundfile as sf
root = pathlib.Path(__file__).resolve().parent.parent; sys.path.insert(0, str(root / 'site/api')); from _her import her, words
js = subprocess.run('npx esbuild tools/lines.mjs --bundle --platform=node --format=esm --log-level=error | node --input-type=module -', shell=True, cwd=root, capture_output=True, text=True, check=True).stdout
lines = json.loads(js)['rw']; out = root / 'site/voice/rw'; out.mkdir(exist_ok=True)
COMMON = [0, 2, 3, 4, 5, 6, 34, 35, 36, 39, 41, 42, 45, 47, 56, 57, 59, 60, 61, 62, *range(64, 81), *range(82, 91), 94]
done = {}
for t in [lines[i] for i in COMMON]:
    f = out / f'{hashlib.sha1(words(t).encode()).hexdigest()[:10]}.mp3'
    for go in range(3):
        if f.exists(): break
        try:
            x, sr = her(t); sf.write('/tmp/her.wav', x, sr)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/her.wav', '-af', 'highpass=f=70,equalizer=f=3000:t=q:w=1:g=2,alimiter=limit=.95', '-ar', '24000', '-ac', '1', '-b:a', '48k', str(f)], check=True)
        except Exception as e: print(t[:40], type(e).__name__, getattr(e, 'code', ''), flush=True); time.sleep(3)
    if f.exists(): done[t] = f'rw/{f.stem}'
index = root / 'site/voice/index.json'; j = json.loads(index.read_text()); j['rw'] = done
index.write_text(json.dumps(j, ensure_ascii=False, separators=(',', ':'))); print(len(done), 'of', len(COMMON), 'lines')
