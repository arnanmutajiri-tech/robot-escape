"""How Max says things: the spelling of local words, numbers and Bible references for the voice.
Used by tools/voice.py (recordings) and api/voice.py (new answers), so both sound the same."""
import re
# How local words sound, written the way each language would spell them.
SOUND = {
    'en': (('Éveil', 'Ay vay'), ('Kinyarwanda', 'Kin ya rwanda'), ('Akazuba', 'Aka zooba'), ('Ikirezi', 'Eeky rezzy'), ('Mwiza', 'Mweeza'), ('Ngabo', 'Nn gahbo'), ('Urumuri', 'Ooroo moory'), ('Kwita Izina', 'Kweeta Ee zeena'), ('Akagera', 'Aka gaira'), ('Nyungwe', 'Nyoong way'), ('Kivu', 'Keevoo'), ('Karisimbi', 'Kari simby'), ('Umuganda', 'Oomoo ganda'), ('isombe', 'ee som bay'), ('ubugali', 'ooboo gahly'), ('brochette', 'broshette'), ('GANZA', 'Ganza'), ('Bisoke', 'Bee so kay'), ('Muhabura', 'Moo ha boora')),
    'fr': (('Arnan', 'Arnane'), ('Kigali', 'Kigali'), ('isombe', 'isombé'), ('ubugali', 'oubougali'), ('Kwita Izina', 'Kwita Izina'), ('GANZA', 'Ganza')),
    'it': (('kinyarwanda', 'kinia ruanda'),),
    'rw': (('Mu 1994', 'Mu gihumbi magana cyenda na mirongo cyenda na kane'), ('ecran', 'ekara'), ('browser', 'burawuza'), ('robot', 'robo'), ('curseur', 'kariseri')),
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
ONES = 'zeru rimwe kabiri gatatu kane gatanu gatandatu karindwi umunani icyenda'.split()
TENS = ['', 'icumi', 'makumyabiri', 'mirongo itatu', 'mirongo ine', 'mirongo itanu', 'mirongo itandatu', 'mirongo irindwi', 'mirongo inani', 'mirongo icyenda']
HUNDREDS = ['', 'ijana', 'magana abiri', 'magana atatu', 'magana ane', 'magana atanu', 'magana atandatu', 'magana arindwi', 'magana inani', 'magana cyenda']
THOUSANDS = ['', 'igihumbi', 'ibihumbi bibiri', 'ibihumbi bitatu', 'ibihumbi bine', 'ibihumbi bitanu', 'ibihumbi bitandatu', 'ibihumbi birindwi', 'ibihumbi umunani', 'ibihumbi icyenda']
def umubare(n):  # a number below ten thousand in Kinyarwanda words, because the voice would count in Kiswahili
    p = [THOUSANDS[n // 1000], HUNDREDS[n // 100 % 10], TENS[n // 10 % 10], ONES[n % 10] if n % 10 or not n else '']
    return ' na '.join(x for x in p if x)
# Kinyarwanda sounds, because the voice only knows Kiswahili rules (it read "gucana" as "gukana" and "ijana" as "idyana").
LETTERS = {'b': 'b', 'c': 'tʃ', 'cy': 'tʃj', 'd': 'd', 'f': 'f', 'g': 'ɡ', 'h': 'h', 'j': 'ʒ', 'jy': 'ɡj', 'k': 'k', 'l': 'l', 'm': 'm', 'n': 'n', 'ng': 'ŋɡ', 'nk': 'ŋk', 'njy': 'nɡj', 'ny': 'ɲ',
           'p': 'p', 'by': 'bj', 'r': 'ɾ', 's': 's', 'sh': 'ʃ', 'shy': 'ʃj', 't': 't', 'v': 'v', 'w': 'w', 'y': 'j', 'z': 'z', 'x': 'ks', 'q': 'k'}
FOREIGN = re.compile(r"(?!arnan$)(?:\w*[^aeiou\W]|spotify|money|mobile|google|youtube|wi-?fi|chrome|safari|claudine|theoneste)$", re.I)  # Kinyarwanda words always end in a vowel
def rwanda(t, english, letters=LETTERS):  # words to sounds, with the weight on the last syllable but one; english(word) reads foreign words
    keys, out = sorted(letters, key=len, reverse=True), ''
    for x in re.findall(r"[^\W\d_]+(?:['’][^\W\d_]+)*|\s+|.", t):
        if not x[0].isalpha(): out += x if x in ',.!?;:' or x.isspace() else ' '; continue
        parts = re.split("['’]", x); w = parts[-1]; head = ''.join(parts[:-1]).lower()
        if len(w) > 1 and FOREIGN.match(w): out += ''.join(letters.get(c, c) for c in [head] if c) + english(w).strip(); continue
        w, syllables, now, i = head + w.lower(), [], '', 0
        while i < len(w):
            if w[i] in 'aeiou': syllables.append(now + w[i]); now = ''; i += 1; continue
            k = next((k for k in keys if w.startswith(k, i)), None); now += letters[k] if k else ''; i += len(k or 'x')
        if now: syllables.append(now)
        if len(syllables) > 1: syllables[-2] = syllables[-2][:-1] + 'ˈ' + syllables[-2][-1]
        out += re.sub('bj(?=ˈ?i)', 'bɟ', ''.join(syllables))  # byiza
    return out
def spoken(t, l):
    ref = re.search(r'(?:(?<= )([12]) )?([^\W\d]+) ?(\d+):(\d+)[.。]$', t) # a Bible reference
    if ref: t = t[:ref.start()] + (FIRST[l][int(ref[1]) - 1] if ref[1] else '') + ref[2] + CHAPTER[l].format(ref[3], ref[4])
    t = re.sub('[“”]', '', t) if ref else t
    if l == 'en': t = re.sub(r'^the (\d+)$', lambda m: 'the ' + m[1] + ('th' if 10 < int(m[1]) < 20 else {1: 'st', 2: 'nd', 3: 'rd'}.get(int(m[1]) % 10, 'th')), t)
    if l == 'zh':
        t = re.sub(r'\d{4}(?=年)', lambda m: ''.join('零一二三四五六七八九'[int(c)] for c in m[0]), t.replace('—', '，'))
        t = re.sub(r'\d+(?:[,，]\d{3})*', lambda m: han(int(re.sub('[,，]', '', m[0]))), t)
    for a, b in SOUND[l]: t = t.replace(a, b)
    if l == 'rw': t = re.sub(r'\d{1,4}(?![\d.,]\d)', lambda m: umubare(int(m[0])), t)
    return t
