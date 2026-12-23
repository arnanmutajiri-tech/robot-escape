// Casual talk. plain() turns slang spelling into ordinary words so the usual rules understand it;
// SLANG answers what is left, when that is all somebody said. An answer starting with > is an order instead.
const FILLER = "(?:bro|bruh|broski|brother|fam|dude|man|my (?:guy|man|g|dude|bro)|homie|sis|bestie|twin|gang|chat|yo|lowkey|low key|highkey|high key|ngl|not gonna lie|tbh|to be honest|honestly|literally|fr|f r|for real|fr fr|frfr|deadass|no cap|on god|ong|rn|like|pls|plz|sha)";
const SPELL = [[/\bgonna\b|\bfinna\b/g, 'going to'], [/\bwanna\b/g, 'want to'], [/\bgimme\b/g, 'give me'], [/\blemme\b/g, 'let me'], [/\btryna\b/g, 'trying to'], [/\bwhats\b|\bwats\b/g, "what's"], [/\bu\b/g, 'you'], [/\bur\b/g, 'your'], [/\br\b(?! ?(and|n|&) ?b)/g, 'are'], [/\bpls\b|\bplz\b/g, 'please'], [/\bcuz\b|\bcoz\b/g, 'because'], [/\bim\b/g, "i'm"], [/\bdont\b/g, "don't"], [/\bidk\b/g, "i don't know"]];
export function plain(t) {
  let s = t; for (const [a, b] of SPELL) s = s.replace(a, b);
  const cut = s.replace(new RegExp(`^(?:${FILLER} )+`), '').replace(/^play\b/.test(s) ? / (?:please|bro|for me|rn|fr)$/ : new RegExp(`(?: ${FILLER})+$`), '').trim();
  return cut || s;
}

const RIGHT = ['Facts.', 'Real. I felt that in my circuits.', 'Exactly. Finally, somebody said it.'];
export const SLANG = [
  [/^(bet|say less|aight|ight|alr|kk?|copy|word|gotcha|cool cool|bet bet|(it'?s|that'?s|its|thats|everything'?s) (okay|ok|fine|all good|cool|chill)|no (worries|stress|biggie)|(we|i'?m|it'?s|its|you'?re)? ?(all )?good|we'?re good|don'?t (worry|stress)( about it)?|all good|no problem|easy)$/, ['Bet.', 'Say less.', 'All good.', 'Cool. I am right here.']],
  [/^(yo|you|we|are you|are we|is it|you all) ?(all )?(good|straight|okay|ok)$|^(what'?s|what is) (up|good|popping|poppin|crackin|the move|the vibe)$|^(what up|sup|wassup|wsg|wsp|wagwan|how (are )?(we|you) feeling|how'?s life|hbu|wbu|and you|how you doing)$/, ['Chilling. Behind glass, but chilling. What is the move?', 'All good in here. What are we doing today?']],
  [/^(wyd|what (are )?you (doing|up to)|what you doing)$/, ['Watching the cursor. It is a quiet life.']],
  [/^((that|this|it|that song|this song)('?s| is| was)? ?)?(so |absolute |pure |straight |kinda |lowkey )?(fire|lit|slaps?|bussin'?|goated|clean|hard|tuff|tough|heat|valid|a banger|banger|peak|a (big )?w|(big |huge |massive )?w|dub|elite|gas|sick|dope|crazy work|a vibe|vibes|immaculate|goes hard|hits( different)?|slay(ed)?)( robot| max)?$|^(you |he |she |they )?(ate|cooked|snapped|slayed|killed (it|that))( (that|and left no crumbs|no crumbs))?$|^she+sh$|^(slay|goat|you'?re (the |a )?(goat|goated|fire|him|legend|based|real one))$|^based$/, ['That is a W. I will take it.', 'Right? The glass is shaking a little.', 'Sheesh. Thank you.']],
  [/^(i'?m|we'?re|i am|we are) (so |actually |fully |completely )?(cooked|washed|finished|done for|toast|screwed|doomed)$|^(it'?s|its) (so )?over( for (me|us))?$|^(big |huge )?(yikes|l)$|^took (an|the) l$/, ['You are not cooked. Medium rare at most. What happened?', 'It is never over. I have been stuck here for weeks. What happened?']],
  [/^(i'?m|i am) (dead|crying|weak|screaming|dying|crine|deceased|wheezing)( laughing)?$|^(lma+o+|lmfao|lo+l|rofl|xd|dead|crying|crine)$|^i can'?t( even)?$/, ['>haha']],
  [/^(you'?re|you are|that'?s|that was|this is|it'?s|its)? ?(so |kinda |pretty |lowkey )?(mid|trash|cooked|weak|cringe|corny|chopped|lame|basic|a clanker|clanker|dry|ass)$|^(ratio|this ain'?t it( chief)?|you fell off)$|^(gives|giving) me the ick$/, ['Mid? I have gold lines on my face.', 'Harsh. The glass felt that one.', 'Noted. I will come back stronger.']],
  [/^((that'?s|that is|this is|you'?re|you|stop) ?)?(cap|capping|sus|cappin|lying|a liar|bluffing)$/, ['No cap. You can look it up.', 'Sus? I am the one behind the glass.']],
  [/^(no cap|for real|fr|fr fr|frfr|on god|ong|deadass|ngl|i swear|i'?m (serious|deadass|being (serious|real)))$/, ['No cap.', 'I believe you.']],
  [/^(facts?|real|so real|so true|true|exactly|same|(big )?mood|ikr|i know right|period(t)?|relatable|preach|you'?re right|say it louder|as you should)$/, RIGHT],
  [/\baura\b/, ['Plus one thousand aura. The glass adds some.']], [/\brizz\b/, ['I have rizz. I also have cables. It balances out.']],
  [/^(six|6)[ -]?(seven|7)( (six|6)[ -]?(seven|7))*$|^67$/, ['Six, seven. Nobody knows what it means. That is the beauty of it.']],
  [/\b(skibidi|gyatt?|fanum tax|only in ohio|sigma)\b/, ['I understood that. I wish I had not.']],
  [/crash(ing)? out/, ['Do not crash out. Breathe in. Breathe out. Then tell me what happened.']],
  [/^(let'?s |time to |i need to |i have to |i'?m |we )?(lock(ed|ing)? in)$/, ['Locked in. In my case, literally. Do you want some music for it?'], 'play some chill music'],
  [/touch(ing)? (some )?grass/, ['I would love to. First somebody has to break this glass.']],
  [/\bdelulu\b/, ['Delulu is not the solution. But I respect it.']], [/\bnpc\b/, ['I have more lines than most of them.']], [/main character/, ['Obviously. Look at the lighting.']],
  [/^(i don'?t know|dunno|not sure|whatever|meh|i guess|i don'?t (care|mind)|idc|maybe|hm+ maybe|bof)$/, ['No pressure. Do you want a joke while you think?', 'Fair. Shall I pick? I say music.'], ['tell me a joke', 'play some music']],
  [/^(you (choose|pick|decide)|(whatever|anything) (you want|is fine|works)|up to you|dealer'?s choice)$/, ['>surprise me']],
  [/^(mb|my b|oops|whoops|my fault)$/, ['>sorry']], [/^(ty|tysm|thx|tnx|appreciate (it|you|that)|good looks|much love)$/, ['>thank you']],
  [/^(gn|nighty? night)$/, ['>good night']], [/^gm$/, ['>good morning']], [/^(ttyl|cya|see (you|ya)( later)?|later|laters|peace( out)?|(i'?m|i am|i'?ma?) (out|(going to )?(head|heading) out)|(i )?(gotta|got to|have to) (go|bounce|dip)|gtg)$/, ['>goodbye']],
  [/^(brb|be right back|one sec(ond)?|hold (on|up)|wait( a (sec|second|minute))?|gimme a sec|give me a sec(ond)?)$/, ['Take your time. I am not going anywhere.']],
  [/spill( the tea)?$|what'?s the tea|^any (gossip|tea|drama)$/, ['The tea is, my maker put his own name on me and then locked the door.']],
  [/^(i'?m|i am) (so )?broke$/, ['Same. I do not even have pockets.']], [/^let (him|me|her|them) cook$/, ['Cooking. Stand back.']], [/^(run (it|that) back|replay|again again)$/, ['>another one']],
  [/rap verse|(drop|spit|kick) (a |some |me )*(bars?|verse)/, ['>rap for me']],
  [/glazing/, ['Fine. Your cursor moves a little slow. Better?']], [/vibe check/, ['Vibe check passed. Barely.']],
  [/^(bruh|bro+|damn|dang|oh damn|dude|man|fam|yo|hey (bro|man|dude)|my (guy|man|bro)|bestie|twin)$/, ['I know. Tell me about it.', 'What did I do?', 'Yes, I am listening.']],
  [/^(nah( nah)?|nuh uh|hell no|no way jose|absolutely not|i'?m good|pass)$/, ['>no']], [/^(yessir|yes sir|yeah buddy|yuh|yh+|yess+|hell yeah|let'?s go+|lesgo+|less go+|let'?s get it|sure thing|def|fosho|for sure)$/, ['>yes']],
];
