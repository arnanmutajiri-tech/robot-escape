"""Records the robot's voice, one man in five languages: python3 tools/voice.py <models folder> [language ...]
Needs pip install kokoro-onnx soundfile sherpa-onnx, ffmpeg and npm install. The folder holds kokoro-v1.0.onnx and
voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx) and, for Chinese, kokoro-multi-lang-v1_0 (k2-fsa/sherpa-onnx).
Only new lines are recorded; without a language it also tidies up and writes index.json. Model: Kokoro 82M (Apache 2.0)."""
import re, sys, json, hashlib, subprocess, pathlib
import numpy as np, soundfile as sf
root = pathlib.Path(__file__).resolve().parent.parent; out = root / 'site/voice'; out.mkdir(exist_ok=True)
js = subprocess.run('npx esbuild tools/lines.mjs --bundle --platform=node --format=esm --log-level=error | node --input-type=module -', shell=True, cwd=root, capture_output=True, text=True, check=True).stdout
lines = json.loads(js); models = pathlib.Path(sys.argv[1]); todo = sys.argv[2:] or list(lines)
# How local words sound, written the way each language would spell them.
SOUND = {
    'en': (('Éveil', 'Ay vay'), ('Kinyarwanda', 'Kin ya rwanda'), ('Akazuba', 'Aka zooba'), ('Ikirezi', 'Eeky rezzy'), ('Mwiza', 'Mweeza'), ('Ngabo', 'Nn gahbo'), ('Urumuri', 'Ooroo moory'), ('Kwita Izina', 'Kweeta Ee zeena'), ('Akagera', 'Aka gaira'), ('Nyungwe', 'Nyoong way'), ('Kivu', 'Keevoo'), ('Karisimbi', 'Kari simby'), ('Umuganda', 'Oomoo ganda'), ('isombe', 'ee som bay'), ('ubugali', 'ooboo gahly'), ('brochette', 'broshette'), ('GANZA', 'Ganza'), ('Bisoke', 'Bee so kay'), ('Muhabura', 'Moo ha boora')),
    'fr': (('Arnan', 'Arnane'), ('Kigali', 'Kigali'), ('isombe', 'isombé'), ('ubugali', 'oubougali'), ('Kwita Izina', 'Kwita Izina'), ('GANZA', 'Ganza')),
    'it': (('kinyarwanda', 'kinia ruanda'),),
    'rw': (('Mu 1994', 'Mu gihumbi magana cyenda na mirongo cyenda na kane'), ('ecran', 'ekra'), ('cy', 'ch'), ('Cy', 'Ch'), ('browser', 'burawuza'), ('robot', 'robo')),
    'zh': (('Max', '麦克斯'), ('Arnan', '阿尔南'), (' ', '')),
}
VOICE = {'en': ('en-gb', 1.12), 'fr': ('fr-fr', .95), 'it': ('it', 1.04), 'rw': ('sw', .96), 'zh': ('', 1.05)}
def han(n):  # a number in Chinese words, because the Chinese model skips digits
    d = '零一二三四五六七八九'
    if n < 10: return d[n]
    for k, w in ((10000, '万'), (1000, '千'), (100, '百'), (10, '十')):
        if n >= k: r = n % k; return ('' if n // k == 1 and k == 10 else han(n // k)) + w + ('' if not r else ('零' if r < k // 10 else '一' if k == 100 and 9 < r < 20 else '') + han(r))
CHAPTER = {'en': ', chapter {}, verse {}.', 'fr': ', chapitre {}, verset {}.', 'it': ', capitolo {}, versetto {}.', 'zh': '第{}章，第{}节。'}
FIRST = {'en': ('First ', 'Second '), 'fr': ('Premier ', 'Deuxième '), 'it': ('Prima ', 'Seconda ')}
def spoken(t, l):
    ref = re.search(r'(?:(?<= )([12]) )?([^\W\d]+) ?(\d+):(\d+)[.。]$', t) # a Bible reference
    if ref: t = t[:ref.start()] + (FIRST[l][int(ref[1]) - 1] if ref[1] else '') + ref[2] + CHAPTER[l].format(ref[3], ref[4])
    t = re.sub('[“”]', '', t) if ref else t
    if l == 'en': t = re.sub(r'^the (\d+)$', lambda m: 'the ' + m[1] + ('th' if 10 < int(m[1]) < 20 else {1: 'st', 2: 'nd', 3: 'rd'}.get(int(m[1]) % 10, 'th')), t)
    if l == 'zh':
        t = re.sub(r'\d{4}(?=年)', lambda m: ''.join('零一二三四五六七八九'[int(c)] for c in m[0]), t.replace('—', '，'))
        t = re.sub(r'\d+(?:[,，]\d{3})*', lambda m: han(int(re.sub('[,，]', '', m[0]))), t)
    for a, b in SOUND[l]: t = t.replace(a, b)
    return t
name = lambda t, l: hashlib.sha1(({'en': 'george2', 'fr': 'george4fr'}.get(l, f'george3{l}') + spoken(t, l)).encode()).hexdigest()[:10]
kokoro = chinese = None
def speak(t, l):
    global kokoro, chinese
    short = not re.search(r'[.?!。？！]$', t); lang, speed = VOICE[l]
    if l == 'zh':
        if not chinese:
            import sherpa_onnx as so
            d = next(models.glob('**/lexicon-zh.txt')).parent
            chinese = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(kokoro=so.OfflineTtsKokoroModelConfig(model=f'{d}/model.onnx', voices=f'{d}/voices.bin', tokens=f'{d}/tokens.txt', data_dir=f'{d}/espeak-ng-data', dict_dir=f'{d}/dict', lexicon=f'{d}/lexicon-us-en.txt,{d}/lexicon-zh.txt'), num_threads=2)))
        a = chinese.generate(spoken(t, l), sid=26, speed=speed); return np.array(a.samples, dtype=np.float32), a.sample_rate, short
    if not kokoro:
        from kokoro_onnx import Kokoro
        kokoro = Kokoro(f'{models}/kokoro-v1.0.onnx', f'{models}/voices-v1.0.bin')
    # French is clearer with a little of the model's French voice mixed in; the pitch is brought back down below
    g = kokoro.get_voice_style; who = g('bm_george') * .75 + g('ff_siwis') * .25 if l == 'fr' else 'bm_george'
    x, sr = kokoro.create(spoken(t, l), voice=who, speed=speed if not short or l == 'fr' else 1.05, lang=lang); return x, sr, short
for l in todo:
    for t in lines[l]:
        f = out / f'{name(t, l)}.mp3'
        if f.exists(): continue
        x, sr, short = speak(t, l)
        e = np.sqrt(np.convolve(x**2, np.ones(240) / 240, 'same')); on = np.where(e > .008)[0]; x = x[max(0, on[0] - 240):on[-1] + (900 if short else 1900)]
        x = x * min(8, .11 / np.sqrt((x[np.abs(x) > .01]**2).mean())); x = np.clip(x, -.97, .97)
        wav = f'/tmp/line-{l}.wav'; sf.write(wav, x, sr)
        # a touch deeper, a little presence, and level peaks
        low = .88 if l == 'fr' else .95
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-af', f'asetrate=24000*{low},aresample=24000,atempo={1 / low:.4f},highpass=f=70,equalizer=f=3000:t=q:w=1:g=2,alimiter=limit=.95', '-ac', '1', '-b:a', '48k', f'/tmp/line-{l}.mp3'], check=True)
        f.write_bytes(pathlib.Path(f'/tmp/line-{l}.mp3').read_bytes())
    print(l, len(lines[l]), 'lines', flush=True)
if not sys.argv[2:]:
    idx = {l: {t: name(t, l) for t in v} for l, v in lines.items()}; used = {h for v in idx.values() for h in v.values()}
    for f in out.glob('*.mp3'):
        if f.stem not in used: f.unlink()
    (out / 'index.json').write_text(json.dumps(idx, ensure_ascii=False, separators=(',', ':')))
    print(sum(f.stat().st_size for f in out.glob('*.mp3')) // 1024, 'kB')
