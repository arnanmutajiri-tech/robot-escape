"""Max's own voice for new sentences: the same Kokoro voice as the recordings in voice/, spoken here so nobody has to download it.
POST {"t": words, "l": language, "r": how fast the page will play it} gives one MP3. {"warm": 1} only wakes it up.
The page asks for one sentence at a time and gives the sound its last touch (see src/voice.js).
Cost: the Vercel Hobby plan includes 4 hours of computing a month for all of Arnan's sites and stops them when it is used up. So this
stops itself at MONTH and DAY seconds, counted in the private Blob store; the page then uses the visitor's own device voice."""
import hashlib, json, os, pathlib, re, signal, sys, threading, time, urllib.error, urllib.request
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler
from urllib.parse import urlparse
import numpy as np
here = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(here))
from _spoken import spoken, VOICE

MONTH, DAY = 9000, 1200   # seconds of computing
STEP = 15                 # write the count down after this many seconds: at most 600 Blob writes a month
WAKING = 3                # what starting up costs, roughly
LONGEST = 320             # characters in one piece
lock, visitors, recent = threading.Lock(), {}, {}
max_ = lexicon = None
HERS = os.environ.get('VERCEL_ENV') != 'production'  # Kinyarwanda in Pindo's voice: on the private copy only, see _her.py

# ---------- the count ----------
token = os.environ.get('BLOB_READ_WRITE_TOKEN', '')
NAME = ('' if os.environ.get('VERCEL_ENV') == 'production' else 'test/') + 'voice.json'
used, mine, checked = None, float(WAKING), 0.0
def dates(): now = datetime.now(timezone.utc) + timedelta(hours=2); return now.strftime('%Y-%m'), now.strftime('%Y-%m-%d')
def fetch(url, data=None, **head):
    with urllib.request.urlopen(urllib.request.Request(url, data, {'authorization': f'Bearer {token}', **head}, method='PUT' if data else 'GET'), timeout=4) as r: return r.read()
def stored():
    store = token.split('_')[3].lower()
    try: return json.loads(fetch(f'https://{store}.private.blob.vercel-storage.com/{NAME}?v={time.time_ns()}'))
    except urllib.error.HTTPError as e:
        if e.code == 404: return {}
        raise
def today(c):  # drops what belongs to an earlier month or day
    m, d = dates(); return {'month': m, 'day': d, 'm': c.get('m', 0) if c.get('month') == m else 0, 'd': c.get('d', 0) if c.get('day') == d else 0}
def allowed():
    global used, checked
    if not token: return False
    if used is None or time.time() - checked > 600: used, checked = today(stored()), time.time()
    used = today(used); return used['m'] + mine < MONTH and used['d'] + mine < DAY
def count(seconds, now=False):
    global used, mine, checked
    mine += seconds
    if mine < STEP and not now: return
    try:
        c = today(stored()); c['m'] = round(c['m'] + mine, 1); c['d'] = round(c['d'] + mine, 1)
        fetch(f'https://vercel.com/api/blob/?pathname={NAME}', json.dumps(c).encode(), **{'x-api-version': '13', 'x-vercel-blob-access': 'private', 'x-allow-overwrite': '1', 'x-add-random-suffix': '0', 'x-content-type': 'application/json', 'x-cache-control-max-age': '60'})
        used, mine, checked = c, 0.0, time.time()
    except Exception as e: print('count', type(e).__name__, getattr(e, 'code', ''))

# Vercel says goodbye before it puts this server to sleep: write down what is not counted yet.
def goodbye(*_):
    if mine > WAKING: count(0, True)
    sys.exit(0)
try: signal.signal(signal.SIGTERM, goodbye)
except ValueError: pass

# ---------- the voice ----------
def load():
    global max_
    if max_: return
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    o = ort.SessionOptions(); o.intra_op_num_threads = 1; o.inter_op_num_threads = 1; o.add_session_config_entry('session.intra_op.allow_spinning', '0')
    max_ = Kokoro.from_session(ort.InferenceSession(str(here / '_voice/kokoro.onnx'), o, providers=['CPUExecutionProvider']), str(here / '_voice/voices.npz'))
def chinese(t):  # the longest word the dictionary knows, then the next; foreign words the English way
    global lexicon
    if lexicon is None: lexicon = {a: ''.join(b.split()) for a, _, b in (x.partition(' ') for x in (here / '_voice/zh.txt').read_text('utf8').splitlines())}
    t = t.translate(str.maketrans('，。！？；：、（）“”…', ',.!?;:,()"".')); out, i = '', 0
    while i < len(t):
        m = re.match(r"[A-Za-zÀ-ÿ][\w'’ -]*", t[i:], re.A)
        if m: out += ' ' + max_.tokenizer.phonemize(m[0], 'en-us') + ' '; i += m.end(); continue
        w = next((t[i:i + n] for n in range(min(8, len(t) - i), 0, -1) if t[i:i + n] in lexicon), None)
        out += lexicon[w] if w else t[i] + ' ' if t[i] in ',.!?;:' else ''; i += len(w or t[i])
    return out
def speak(t, l, rate):
    import lameenc
    load(); lang, speed = VOICE[l]; short = not re.search(r'[.?!。？！]$', t)
    speed = (1.05 if short and l not in ('fr', 'zh') else speed) / rate
    x, sr = max_.create(chinese(spoken(t, l)) if l == 'zh' else spoken(t, l), voice='maxfr' if l == 'fr' else 'max', speed=speed, lang=lang or 'cmn', is_phonemes=l == 'zh')
    e = np.sqrt(np.convolve(x ** 2, np.ones(240) / 240, 'same')); on = np.where(e > .008)[0]
    if len(on): x = x[max(0, on[0] - 240):on[-1] + (900 if short else 1900)]
    loud = x[np.abs(x) > .01]; x = np.clip(x * min(8, .11 / np.sqrt((loud ** 2).mean())), -.95, .95)
    m = lameenc.Encoder(); m.set_bit_rate(48); m.set_in_sample_rate(sr); m.set_channels(1); m.set_quality(5); m.silence()
    return bytes(m.encode((x * 32767).astype(np.int16).tobytes()) + m.flush())

def woman(t):
    import lameenc
    from _her import her
    for go in (1, 2, 3):  # about one try in four fails
        try: x, sr = her(t, 10); break
        except Exception as e:
            print('her', type(e).__name__, getattr(e, 'code', ''))
            if go == 3 or getattr(e, 'code', 0) == 429: raise
    m = lameenc.Encoder(); m.set_bit_rate(48); m.set_in_sample_rate(sr); m.set_channels(1); m.set_quality(5); m.silence()
    return bytes(m.encode((x * 32767).astype(np.int16).tobytes()) + m.flush())

def greedy(who):  # one visitor: at most 40 sentences a minute and 400 a day
    now = time.time(); l = [t for t in visitors.get(who, []) if now - t < 86400] + [now]
    if len(visitors) > 5000: visitors.clear()
    visitors[who] = l; return len(l) > 400 or sum(now - t < 60 for t in l) > 40

class handler(BaseHTTPRequestHandler):
    def send(self, status, body, kind='application/json'):
        if isinstance(body, dict): body = json.dumps(body).encode()
        self.send_response(status); self.send_header('Content-Type', kind); self.send_header('Cache-Control', 'no-store'); self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_POST(self):
        h = self.headers; site = h.get('sec-fetch-site')
        if (site != 'same-origin') if site else (urlparse(h.get('origin') or '').netloc != h.get('host')): return self.send(403, {'error': 'origin'})
        try:
            n = int(h.get('content-length') or 0); b = json.loads(self.rfile.read(n)) if 0 < n < 4000 else None
            t, l, r = b.get('t', ''), b.get('l', 'en'), float(b.get('r', .95)); assert b.get('warm') or isinstance(t, str) and 0 < len(t) <= LONGEST and l in VOICE and .7 <= r <= 1.3
        except Exception: return self.send(400, {'error': 'words'})
        self.answer(b.get('warm'), t, l, r, h.get('x-real-ip') or '')
    def do_GET(self):  # on a preview only (behind the Vercel login): ?t=words&l=en shows how long it takes
        if os.environ.get('VERCEL_ENV') != 'preview': return self.send(405, {'error': 'method'})
        from urllib.parse import parse_qs
        q = {k: v[0] for k, v in parse_qs(urlparse(self.path).query).items()}; t0 = time.time()
        try:
            if HERS and q.get('l') == 'rw': a = woman(q.get('t', 'Muraho! Ndakumva.')[:LONGEST]); return self.send(200, {'hers': True, 'took': round(time.time() - t0, 2), 'sound': round(len(a) / 6000, 2)})
            cold = max_ is None; ok = allowed(); load(); t1 = time.time(); c = time.process_time(); a = speak(q.get('t', 'Hello. I am Max.')[:LONGEST], q.get('l', 'en'), .95); cpu = time.process_time() - c; count(cpu)
            self.send(200, {'cold': cold, 'allowed': ok, 'load': round(t1 - t0, 2), 'took': round(time.time() - t1, 2), 'cpu': round(cpu, 2), 'sound': round(len(a) / 6000 / .95, 2), 'used': used, 'mine': round(mine, 1)})
        except Exception as e: self.send(500, {'error': f'{type(e).__name__}: {e}'[:300]})
    def answer(self, warm, t, l, r, who):
        try:
            if not warm and greedy(who): return self.send(429, {'error': 'slow'})
            key = hashlib.sha1(f'{l} {r} {t}'.encode()).digest()
            if not warm and key in recent: return self.send(200, recent[key], 'audio/mpeg')
            if HERS and l == 'rw':
                if warm: return self.send(200, {'ok': 1})
                try: a = recent[key] = woman(t); return self.send(200, a, 'audio/mpeg')
                except Exception: pass  # out of reach: he says it himself
            with lock:
                if not allowed(): return self.send(429, {'error': 'limit'})
                c = time.process_time(); a = load() if warm else speak(t, l, r); count(time.process_time() - c)
            if warm: return self.send(200, {'ok': 1})
            if len(recent) > 200: recent.clear()
            recent[key] = a; self.send(200, a, 'audio/mpeg')
        except Exception as e: print('voice', type(e).__name__); self.send(500, {'error': 'voice'})  # never the words
    def log_message(self, *a): pass
