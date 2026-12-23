// The name people call. Change it here, add how it is often misheard below, then run tools/voice.py again.
// Spoken lines write it as {N}. The robot's full name stays Arnan, and that always works too.
export const NAME = 'Max', FULL = 'Arnan';
export const named = (t) => t.replaceAll('{N}', NAME);
// Misheard forms, checked with nine voices and accents: strong ones wake it alone, first ones only at the start, loose ones only after "hey".
const NOT = "(?<!\\b(?:pro|the|mad|air|at|to|hbo|apple|climate|by|with|a)[ -])", strong = `${NOT}(?:max+(?:'s)?|mux|m[- ]?a[- ]?x|mx)(?![ -](?:verstappen|out|volume|speed|weight|payne|planck|martin))`;
const first = "(?:marks|macs|mex|emox)";
const loose = "ma(?:r?[ckq]s?|cks?|ks|kes|kisi|x\\w*|ss?|sk|ps|t|ts|tt|tch|rx|rcus)|m[ueo](?:x|cks?|ks|chs?)|moks|nax|necks|mix|backs|bax|vax|emox|and max|am ax";
// The full name, as recognisers tend to write it.
const full = "h?arn\\w{0,5}(?:'s)?|h?ernan|an+an|adnan|arlan|(?:our|are|r) ?nan";
const fullLoose = "h?ern[aeiou]n+d?|a?r?hn[ao]n|arman|on+an|(?:our|are|r|her) ?(?:nan|non|nun|none|known)|ana|anna|honou?r|robot";
const hey = "(?:hey|hay|he|eh|ehi|hé|ok|okay|hi|hello|yo|a|salut|ciao|muraho|allo|allô)";
const firm = hey.replace("|he|", "|").replace("|a|", "|");
const zh = "(?:嘿|喂|嗨|你好)?[，, ]*(?:[麦马迈]克[斯思]|(?<=[嘿喂嗨][，, ]*)[麦马迈]克|阿[尔]?[南兰难]|機器人|机器人)";
export const WAKE = new RegExp(`(?:^|[^\\p{L}])(?:${firm}[, ]+(?:${loose}|${fullLoose})|${hey}[, ]+(?:${strong}|${full})|${strong}|${full})(?![\\p{L}])|^${first}(?![\\p{L}])|${zh}`, 'giu');
export const CALLED = new RegExp(`(?:^|(?<=[^\\p{L}]))(?:${strong}|${full}|${fullLoose.replace('|ana|anna|honou?r', '')}|^${first}|(?:or|a) (?:nan|nun))(?![\\p{L}])|${zh}`, 'iu');
export const HEYLOOSE = new RegExp(`^${firm}[, ]+(?:${loose})(?![\\p{L}])`, 'iu');
