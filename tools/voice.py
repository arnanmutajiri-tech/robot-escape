"""Records the robot's voice: python3 tools/voice.py <folder with kokoro-v1.0.onnx and voices-v1.0.bin>
Needs pip install kokoro-onnx soundfile, and ffmpeg. Only new lines are recorded. Voice model: Kokoro 82M (Apache 2.0)."""
import re, sys, json, hashlib, subprocess, pathlib
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
root = pathlib.Path(__file__).resolve().parent.parent; out = root / 'site/voice'; out.mkdir(exist_ok=True)
lines = []
for f in ('mind.js', 'talk.js'):
    for row in (root / 'src' / f).read_text().splitlines():
        if row.strip().startswith('//'): continue
        for q, t in re.findall(r"""(['"])((?:(?!\1)[^\\]|\\.)*?[.?!])\1""", row):
            if re.match(r"[A-Z0-9]", t) and ('{' not in t) and len(t) > 2: lines.append(t.replace("\\'", "'"))
lines += [f'{c}. It suits me.' for c in 'Red Blue Green Gold Yellow Purple Pink White Orange'.split()]
lines += ['Good morning.', 'Good afternoon.', 'Good evening.', 'Any time.', 'Until next time.', 'Yes?', 'Hello. What do you need?']
lines += [str(n) for n in range(100)] + "hundred thousand million billion minus point oh o'clock second seconds minute minutes hour hours".split() + ["It's", 'Battery at', 'percent.', 'percent, charging.']
lines += [f'the {n}' for n in range(1, 32)] + 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split() + ['of ' + m for m in 'January February March April May June July August September October November December'.split()]
lines = list(dict.fromkeys(lines))
SAY = {'Muraho! Amakuru?': 'Moo rah ho! Ah mah koo roo?', 'oh': 'oh'}
def spoken(t):
    t = SAY.get(t, t); t = re.sub(r'^the (\d+)$', lambda m: 'the ' + m[1] + ('th' if 10 < int(m[1]) < 20 else {1: 'st', 2: 'nd', 3: 'rd'}.get(int(m[1]) % 10, 'th')), t)
    for a, b in (('Fungura', 'Foon goora'), ('Kinyarwanda', 'Kin ya rwanda'), ('Akazuba', 'Aka zooba'), ('Ikirezi', 'Eeky rezzy'), ('Mwiza', 'Mweeza'), ('Ngabo', 'Nn gahbo'), ('Urumuri', 'Ooroo moory')): t = t.replace(a, b)
    return t
if __name__ == '__main__':
    k = Kokoro(f'{sys.argv[1]}/kokoro-v1.0.onnx', f'{sys.argv[1]}/voices-v1.0.bin'); idx = {}
    for t in lines:
        name = hashlib.sha1(('george2' + spoken(t)).encode()).hexdigest()[:10]; idx[t] = name; f = out / f'{name}.mp3'
        if f.exists(): continue
        short = not re.search(r'[.?!]$', t)
        x, sr = k.create(spoken(t), voice='bm_george', speed=1.12 if not short else 1.05, lang='en-gb')
        e = np.sqrt(np.convolve(x**2, np.ones(240) / 240, 'same')); on = np.where(e > .008)[0]; x = x[max(0, on[0] - 240):on[-1] + (900 if short else 1900)]
        x = x * min(8, .11 / np.sqrt((x[np.abs(x) > .01]**2).mean())); x = np.clip(x, -.97, .97)
        sf.write('/tmp/line.wav', x, sr)
        # a touch deeper, a little presence, and level peaks
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/line.wav', '-af', 'asetrate=24000*.95,aresample=24000,atempo=1.0526,highpass=f=70,equalizer=f=3000:t=q:w=1:g=2,alimiter=limit=.95', '-ac', '1', '-b:a', '48k', str(f)], check=True)
    for f in out.glob('*.mp3'):
        if f.stem not in idx.values(): f.unlink()
    (out / 'index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')))
    print(len(lines), 'lines', sum(f.stat().st_size for f in out.glob('*.mp3')) // 1024, 'kB')
