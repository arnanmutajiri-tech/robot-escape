"""Max's Kinyarwanda voice: Pindo (pindo.ai), a woman with a real Kinyarwanda accent, chosen by Arnan on 24 Dec 2026.
ONLY FOR TESTING: this uses Pindo's free public address, which they describe as meant for prototypes. It must not run on the
live site before Pindo has given Arnan a price and permission. Only the words Max says are sent, never a visitor's voice or name.
Used by tools/her.py (recordings) and api/voice.py (new answers), so both sound the same."""
import io, json, re, urllib.request, wave
import numpy as np
from _spoken import umubare
PLACE = 'https://api.pindo.io/ai/tts/rw/public'
def words(t):  # her own spelling is Kinyarwanda, so only the numbers need writing out
    t = t.replace('’', "'").replace('Mu 1994', 'Mu gihumbi magana cyenda na mirongo cyenda na kane')
    return re.sub(r'\d{1,4}(?![\d.,]\d)', lambda m: umubare(int(m[0])), t)
def her(t, wait=20):  # samples and their rate, evened out like the recordings
    ask = urllib.request.Request(PLACE, json.dumps({'text': words(t), 'speech_rate': 1.0}).encode(), {'Content-Type': 'application/json', 'User-Agent': 'eveil-test'})
    with urllib.request.urlopen(ask, timeout=wait) as r: u = json.loads(r.read())['data']['generated_audio_url']
    assert re.match(r'https://pindo-ai-api-generated\.s3\.af-south-1\.amazonaws\.com/[\w-]+\.wav$', u)
    with urllib.request.urlopen(u, timeout=wait) as r: w = wave.open(io.BytesIO(r.read()))
    assert w.getsampwidth() == 2
    sr, x = w.getframerate(), np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels())[:, 0] / 32768
    e = np.sqrt(np.convolve(x ** 2, np.ones(160) / 160, 'same')); on = np.where(e > .008)[0]
    x = x[max(0, on[0] - 160):on[-1] + int(sr * .08)]
    return np.clip(x * min(8, .11 / np.sqrt((x[np.abs(x) > .01] ** 2).mean())), -.95, .95), sr
