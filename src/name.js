// The name people call. Change it here, add how it is often misheard below, then run tools/voice.py again.
// Spoken lines write it as {N}. The robot's full name stays Arnan, and that always works too.
export const NAME = 'Nano', FULL = 'Arnan';
export const named = (t) => t.replaceAll('{N}', NAME);
// Misheard forms, checked with five accents: strong ones wake it alone, loose ones only after "hey".
const strong = "nan+[oø]w?s?|nan+oh|nan+eau|narno|nahno|na+h?[ -]no";
const loose = "nan\\w{0,3}|nah? (?:no|know)|na know|non+o|no[ -]no|nono|nunno|mano|nando|nina|(?<=hey )now|anna no|and no|nana|narnia";
// The full name, as recognisers tend to write it.
const full = "h?arn\\w{0,5}(?:'s)?|h?ernan|an+an|adnan|arlan|(?:our|are|r) ?nan";
const fullLoose = "h?ern[aeiou]n+d?|a?r?hn[ao]n|arman|on+an|(?:our|are|r|her) ?(?:nan|non|nun|none|known)|ana|anna|honou?r|robot";
const hey = "(?:hey|hay|he|eh|ehi|hé|ok|okay|hi|hello|yo|a|salut|ciao|muraho|allo|allô)";
const firm = hey.replace("|he|", "|").replace("|a|", "|");
const zh = "(?:嘿|喂|嗨|你好)?[，, ]*(?:[纳娜拿那南哪]+[诺罗洛努]|阿[尔]?[南兰难]|機器人|机器人)";
export const WAKE = new RegExp(`(?:^|[^\\p{L}])(?:${firm}[, ]+(?:${loose}|${fullLoose})|${hey}[, ]+(?:${strong}|${full})|${strong}|${full})(?![\\p{L}])|${zh}`, 'giu');
export const CALLED = new RegExp(`(?:^|(?<=[^\\p{L}]))(?:${strong}|${full}|${fullLoose.replace('|ana|anna|honou?r', '')}|(?:or|a) (?:nan|nun))(?![\\p{L}])|${zh}`, 'iu');
export const HEYLOOSE = new RegExp(`^${firm}[, ]+(?:${loose})(?![\\p{L}])`, 'iu');
