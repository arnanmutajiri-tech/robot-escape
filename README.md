# ÉVEIL

A robot is stuck behind your screen. It sees your cursor, puts its hands on the glass, and wants out. "Éveil" is French for "awakening".

**Live:** https://robot-escape.vercel.app

Scroll through four chapters: **Wake**, **Reach**, **Crack**, **Out**. Hold your cursor (or finger) on its palm to break the glass. Press `F` for full view.

## Talk to it

You call the robot **Max** (its full name is Arnan, and "Arnan" works too). Press "Talk to Max", then "Speak", and allow the microphone once. After that, open the site and say **"Max"** or **"Hey Max"**: it answers out loud, then takes the order. "Hey Max, open" in one breath works too. You can also type or tap.

To change the name, edit `src/name.js`, record the lines again and update the text in `site/index.html`.

A "Mic on" sign shows whenever it can hear, with a button to turn it off.

| Where | Coming back without a tap |
| --- | --- |
| Chrome on a computer or Android | yes, if you chose "Allow while visiting the site" |
| Safari on a Mac or iPhone | one tap anywhere, then say the name |
| Edge | speech recognition has been unreliable in recent versions; type or tap if it stays quiet |
| Firefox | no speech recognition, so type or tap |

| Say | What happens |
| --- | --- |
| "okay", "haha", "really?", "why?", "another one", "say that again" | it follows what was just said |
| "my name is ..." | it remembers you on this device ("forget my name" undoes it) |
| "speak French", or a greeting in another language | it changes language |
| "weather in Musanze", "will it rain tomorrow" | live weather from Open-Meteo |
| "tell me about gorillas / Kigali / Lake Kivu / food" | facts about Rwanda |
| "show me your car site" | opens one of Arnan's other sites |
| "turn it off", "what about tomorrow?", "something slower", "louder" | it works out what you mean from what is playing or was just said |
| anything half said or unclear | it asks back ("For how long?", "Do you mean the music, or the light?") and uses the answer to finish the first request |
| "bet", "no cap", "that's fire", "I'm cooked" | it understands slang and answers in kind |
| "a Bible verse for today" | one verse a day, word for word from a published translation; "another one" turns to the next |
| "riddle", "quiz", "rock paper scissors" | games (English; riddles also in French). "Why was I wrong?", "give me a hint", "what was the answer" and "that's what I said" work during and after them |
| "why did Arnan lock you in?", "I have the key" | he loves him too much to complain; "Aight, bet." |
| "who are Arnan's sisters?", "who are my parents?" | confidential, ask Arnan himself. Never put names or details in the code (`src/personal.js`) |
| "I'm Zoe", "it's Arnan again", "change it back to my name" | switches who it is talking to, and back to the person before |
| "make your eyes teal", "light blue eyes", "rainbow eyes", "eyes #ff00aa" | any colour, in all five languages; two colours take turns |
| "open" | it breaks the glass (and "go back inside" to undo it) |
| "flashlight on / off", "take a photo with me" | the phone's lamp, or its own eyes; the front camera |
| "play some rap / afrobeats / amapiano / gospel / Rwandan music / ..." | a random pick, then "next" and "stop" |
| "play *song* by *artist*", "play *artist*" | computer: any song starts in the page, from the 240 in `src/songs.js` or found on YouTube. Phone: one tap opens Spotify at the song, "Play it here" uses the page |
| "play *song* on YouTube" | plays in the page on phones too |
| "set a timer for 5 minutes", "what time is it", "what is 12 times 8", "status report" | small useful things |

### Languages and accents

English, French, Kinyarwanda, Italian and Chinese, all with the same recorded voice. A browser listens in one language at a time, so pick one with the buttons, by voice, or just greet it. Not every browser can hear Kinyarwanda: the site asks for it, then falls back to Swahili and English recognition and matches the words by sound. Arnan checked the main Kinyarwanda lines; the newer ones for asking back still need his check.

For accents it looks at the recogniser's other guesses and at words that sound alike. If it is not sure, it asks "Did you mean ...?" instead of refusing.

Most answers are rules in `src/`; only questions outside them go to a language model (see below). Speech recognition is the browser's own, and some browsers send the sound to Apple or Google for it. Its voice is a set of recordings made once with `tools/voice.py`; iPhones use the phone's own voice where it has a male one. The site stores your name, your language and a note that you turned the microphone on, only on your device. Camera pictures stay on the device. Music plays in YouTube's official player.

### When it answers

Max waits until the visitor has stopped, then answers the whole sentence. The wait starts again with every new word: about a third of a second after a short order like "stop", 1 second after a full sentence, 1.5 seconds when more may follow, and 3 seconds when it stops in the middle ("can you tell me"). The times are in `ear.take` in `src/talk.js`, the rules in `ready` in `src/mind.js`. iPhones end a listening session by themselves, so there Max opens one more session when the sentence sounds unfinished. "Hi Max, how are you? Tell me a joke" gets an answer to both parts.

#### Over music
On a computer the song plays at 60% while the microphone is on. When somebody speaks up it drops to 14% at once, and to 8% after the name. Chrome 135 or newer listens to a microphone with the page's own music taken out (`voice.track`); if that fails, the ordinary microphone is used. A rough version of the name ("mac", "marks") counts while a song plays, and a clear "stop the music", "next song" or "volume down" works without the name. Music from other speakers in the room cannot be removed or turned down. iPhones cannot listen while a song plays.

### A double clap wakes him (computers only)
With the microphone on, two quick claps start a show: dark, his eyes, light behind him, both hands on the glass, then a short introduction (`src/intro.js`) while each skill lights up. After that he listens. Phones never do this.
- `src/clap.js` hears the claps on the device; nothing is recorded or sent. One clap, applause, typing and music are left out, and it stops when the microphone is off.
- Whoever allowed the microphone before finds him asleep ("Clap twice"). Everybody else has the button "Wake him with a clap" on the first scene. Without a microphone that button starts the same show.
- A click, a key or a voice stops the introduction. The voice only works where the browser takes his own sound out of the microphone (`echoCancellation: 'all'`).
- Chrome plays no sound before the first click on a page. Then the show runs with subtitles, and one click starts it again with sound.

### Things he does outside this page
`src/errands.js`. "Open Gmail", "directions to Musanze", "search YouTube for volleyball drills", "send a WhatsApp message saying I'm on my way", "add volleyball practice to my calendar tomorrow at 5 pm", "ask Claude to explain black holes". All five languages; examples are under Menu.
- He opens a link that is already filled in. He never sends or saves anything: the visitor presses the last button.
- After typing or a click the site opens by itself. After a spoken order most browsers want one tap on the gold button, unless the visitor allowed pop-ups for this site.
- A small card says what he is doing ("Opening Gmail", "Writing your email").
- "Remember that I parked on level 3", then "where did I park", "what do you remember", "forget everything". Notes stay in the browser (`arnan-notes`, at most 60), are shown but not read out, and never go to the model. Passwords, codes and card numbers are refused.
- Programs on a computer cannot be opened from a website.

### Finding it on Google
`site/about.html` is a plain page Google can read, linked at the end of the Menu. When Max learns something new, update its list. `site/robots.txt`, `site/sitemap.xml` (change `lastmod`) and the title, description and structured data in `site/index.html` belong to this too. A `google-site-verification` line in `index.html`, once added, must stay.

## Max's skills

The small "Menu" button lists them, with quick orders and the privacy notes; all can be asked for by voice too. The talk screen itself stays clean (Arnan's rule): words, typing box, languages, microphone.

| Skill | Where | What to know |
| --- | --- | --- |
| Chef Max | `src/chef.js`, `src/recipes.js` | 15 recipes checked against food safety sources, step by step with a timer. Other dishes come from the language model with a "nobody checked this" note |
| Coach Max | `src/coach.js`, `src/moves.js` | worked out on the device, nothing sent or stored. Under 18: no weight, no loss, no gym load. No loss plan below or inside the healthy weight range |
| Two sides, future you, story by the fire | `src/skills.js` | the language model, with the rules in `site/api/ask.mjs` |
| Teach Max, escape plan, diary | `src/together.js`, `site/api/world.mjs` | shared by all visitors, see below |
| Message in the glass | `src/together.js` | stays in the visitor's browser, with a calendar file as a copy |

Words about self-harm or trouble with eating are answered with care before any skill or game (`worry` in `src/skills.js`).

### What Max remembers for everybody

A few small files in a private Vercel Blob store (`site/api/_store.mjs`).

- **Approving lessons:** open https://robot-escape-git-review-arnan.vercel.app/api/review and sign in to Vercel. The page exists only on the `review` branch preview, never on the live site. After changing it, merge `main` into `review` and push that branch too (an identical commit gets no preview of its own).
- **The glass:** a lesson counts 10, a mission 1. At 500 (`GOAL`) Max gets out by himself.
- **The diary:** `site/api/diary.mjs` runs once a day between 22:00 and 23:00 in Kigali. It only knows topic names and counts, never words or names.
- **Cost:** none on Vercel's Hobby plan. About 2,000 writes a month are free, so at most 20 lessons a day are taken and small counts are saved in groups. Over the limit the store stops; the rest of the site keeps working.

## Songs outside the list

`site/api/song.mjs` is a small Vercel function that asks YouTube's official search (YouTube Data API v3).

- The key is the environment variable `YOUTUBE_API_KEY` on the Vercel project. Never put it in the code. A new or changed key needs a new deployment.
- YouTube allows 100 searches a day, reset at midnight Pacific time (9 or 10 in the morning in Kigali). Answers are kept at Vercel until the next deployment and on the visitor's device, 30 days at most, so a repeated song costs nothing.
- Only this site can ask, up to 12 times a minute per visitor. Out of searches or without a key, Max says so and plays from his own list.
- Spotify has no free, open way to start a chosen song from a website, so phones get a link that opens the app at the song.

## Questions he has no answer for

Orders, jokes, games, verses, family lines and sums (`src/maths.js`) are answered on the page. Everything else goes to `site/api/ask.mjs`,
a small Vercel function that asks an open language model (Gemma 4) on Cloudflare Workers AI. `src/think.js` decides what goes there.

- **Settings in Vercel:** `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_AI_TOKEN`. Without them Max works as before.
- **Cost:** none on Cloudflare's Workers Free plan: 10,000 "neurons" a day, roughly 900 short answers or 200 essays. Then it refuses until 00:00 UTC (02:00 in Kigali), and Max offers a web search. Moving that Cloudflare account to the paid plan would change this.
- **Limits:** only this site may ask, 8 questions a minute and 80 a day for one visitor (counted per server, so approximate), 1,000 words at most.
- **Safety:** suitable for children, never claims to be human, knows nothing private. Questions about the genocide against the Tutsi never go to the model.
- **Trying it by hand:** on a preview deployment, open `/api/ask?lang=en&q=why do cats purr`.
- Its answers are spoken in Max's own voice, see below.

## Max's Kinyarwanda

The voice model only knows Kiswahili rules, so `rwanda()` in `site/api/_spoken.py` turns Kinyarwanda spelling into sounds itself (c, cy, j, jy, by, r). The recordings and the live answers both use it. After changing a sound, change the `rw` name in `tools/voice.py` too, so the lines are recorded again.

## Without internet

After one visit the site opens offline. `tools/sw.js` is the service worker; `npm run build` fills in its file list and version and writes `site/sw.js` (don't edit that one). The page always comes from the network when there is one, so a new version shows at once; the saved copy is one complete set. `src/voice.js` keeps the recordings: the short lines after a few seconds, the rest of the chosen language once the talk screen opens (phones that are not on Wi-Fi keep only the shorter lines). `src/offline.js` tells Max when he is cut off, and he says politely what has to wait: open questions, writing, music, weather and listening.

## Everyday life

`src/life.js` holds the answers to 58 normal-life topics (school, friends, family, sleep, stress, money, work, phones, travel, manners) in all five languages. They cost nothing and still work when the model's daily amount is used up. Health, money and law stay general and name a person to ask; hard moments (bullying, violence, grief, loneliness) get a serious answer. A long story with its own details, and "why?" afterwards, go to the model if it is there.

## One voice

Fixed lines are recordings (`tools/voice.py`). Every new sentence is spoken by the same Kokoro voice in `site/api/voice.py`, a Python function on Vercel that fetches its model while the site is built (`site/api/_voice/get.sh`, 177 MB). `src/voice.js` asks for one sentence at a time and plays it while the next one is made.

- **Wait:** about 2 seconds for the first sentence, 2 more if the server was asleep. It is woken as soon as a question needs the model. Computing takes about two thirds of the time the words last.
- **Cost:** none. Vercel's free plan has 4 hours of computing a month for *all* of Arnan's sites and stops their functions when that is used up. So the voice stops itself at 2.5 hours a month and 20 minutes a day (`MONTH`, `DAY`), about 120 spoken answers a day. The count is `voice.json` in the private Blob store.
- **After that, or offline,** the device's own voice reads new sentences. Kinyarwanda is then text only.
- **iPhones in English** use the phone's own voice for everything, because of WebKit bug 321436 (the microphone goes deaf otherwise).
- **Private:** the sentence is not stored or logged, and the visitor's name is taken out before it is sent.
- **Languages:** Kinyarwanda uses Kokoro's Kiswahili sounds, the closest it has. How local words and numbers are said is in `site/api/_spoken.py`, shared with the recordings.
- **Trying it by hand:** on a preview deployment, `/api/voice?l=en&t=Hello` shows how long it takes and the count.

## How it works

- **The head** is one mesh that knows where every point of the face sits in four pictures (front, left, right, bowed). The shader rotates the points around the neck and blends the pictures, so the head turns smoothly in any direction.
- **The eyes, the gold glow and the lighting** are drawn live in the shader.
- **The cables** are small rope simulations that snap one by one.
- **The glass** is real geometry: the scene is drawn to a texture, and every shard carries its own piece of it when it breaks.
- **The sounds** are made in the browser. They are off until you turn them on.

Built with Three.js and Lenis. No trackers, no cookies, strict security headers in `site/vercel.json`.

## Files

| Path | What it is |
| --- | --- |
| `site/` | the finished site (Vercel's root directory) |
| `src/main.js` | the story, movement and glass |
| `src/shaders.js` | the light, eyes, cables and shards |
| `src/name.js` | the name you call it by |
| `src/mind.js` | what it understands and what it says |
| `src/talkdata.js`, `src/rwanda.js` | small talk; Rwanda facts and Arnan's sites |
| `src/riddles.js` | riddles and quiz: accepted answers, the reason, a hint, and why common wrong guesses do not fit |
| `src/colours.js` | colour names in five languages |
| `src/sense.js`, `src/slang.js` | what "it" can be, asking back, wishes; casual talk |
| `src/verses.js` | Bible verses: World English Bible Updated, Louis Segond 1910, Riveduta 1927, Chinese Union Version (all public domain, from eBible.org); Kinyarwanda gets the English text because no free translation was found |
| `src/lang.js`, `src/lang/` | sound-alike matching and the other four languages |
| `src/talk.js` | listening, answering, camera, flashlight, timer |
| `src/voice.js` | playing its voice |
| `site/voice/` | the recordings |
| `site/api/ask.mjs`, `src/think.js` | the language model for everything else |
| `src/maths.js` | sums, equations, units and shapes, worked out exactly |
| `site/api/song.mjs` | the YouTube search, on the server |
| `src/skilltext.js`, `src/togethertext.js`, `src/sheet.js` | words in the skill panels; the panel itself |
| `src/everyday.js` | everyday questions and answers in five languages, and the words that mean a sentence is not finished |
| `src/music.js` | the song list and the player |
| `src/sound.js` | the sounds and the drum machine |
| `tools/voice.py`, `tools/lines.mjs` | record its lines; run again after changing any spoken line |
| `tools/` (rest) | the scripts that cut out and line up the pictures |

```
npm install
npm run build   # bundles src/ into site/js/main.js
```

## The morning briefing

"Good morning", "brief me" or "what is my plan today" opens one page with the weather, the plan for the day and what he was asked to remember (`src/day.js`, words in `skilltext.js`). The plan is filled by voice ("my plan today is gym at 7, school at 9"), by typing, or by pressing an idea, which also works with a TV remote. "Add prayer to my plan every day" repeats it. Plan and notes stay in the browser: he shows them, and says only how many things there are, because spoken text of its own would go to the voice server. Only the place goes to Open-Meteo. He never reads emails or accounts.

## On a television

A television opens a page of its own, `/tv` (`site/tv.html`, `site/tv/`): two pictures, a few buttons and Max's recorded answers, in plain old JavaScript, with nothing that a weak television can choke on. The answers are written by the build (`tools/tvlite.mjs`). "Full Max" there opens `/tvmax` (`src/tvmax.js`, made from `index.html` by the build): the version described below, started in steps. If the television stops, `/tv` says at which step. After one good run it goes straight to the full Max.

`site/tv/go.js` runs first on the normal page. It sends televisions to `/tv`, and also any screen (phones excepted) that loads the page four times within 15 seconds, because some television browsers open a page that crashed again and again.

Everything works with the arrows, OK and Back of the remote (`src/tv.js`), with big text and ready questions to pick (`src/tvdata.js`). A television is recognised by its browser; the address `/tvmax` always gives this version.

Televisions have weak graphics, so there Max is not drawn in 3D. `src/light.js` shows pictures of him that were taken from the real scene. After a change to his looks, take them again: serve `site/` locally, run `node tools/tvshots.mjs http://localhost:PORT/`, then `npm run build`. If the 3D scene freezes a Linux or Android box that was not recognised, its next visits get the light version for a week. `src/old.js` fills in what older television browsers lack.

## On a phone
- Portrait and landscape have their own sizes at the end of `site/style.css` (`pointer: coarse`): buttons of 44 px, one Close button at the top, and the talk screen lifts above the keyboard (`lift` in `src/talk.js`).
- Max has his own recorded voice on iPhones too, also with the ringer switched off (`loudly` in `src/voice.js`).
- Hearing on an iPhone, and in browsers that cannot turn speech into text: `src/tape.js` keeps the microphone open during the conversation and finds the pauses, and `site/api/hear.mjs` has Whisper on Cloudflare's free plan write down what was said. If that fails twice, the phone's own service takes over. Android and computers use the browser's own service. Whisper does not know Kinyarwanda, so there the phone's own service stays.
- The iPhone's microphone question: Safari forgets the permission when a page opens the microphone by itself after a minute without it, or by a tap after ten minutes, and at every new opening unless the visitor sets the site to Allow. A home screen app has no such setting. So after more than 50 seconds of talking or silence Max does not open it by himself but shows "Tap Speak to talk" (`wouldAsk` in `src/tape.js`). Never change the address (`#...`) while the page is open: that makes iPhones ask too.
- `src/allow.js` shows "Tap Allow, and we can talk." while the browser's microphone question is open, and after a refusal how to turn it on, for that device. People who have already allowed it see neither.
- Calling Max over a song: `caller` in `src/tape.js` cuts out the loud, voice-like moments, and only a clip with his name or a clear music order gets through (`over` and `called` in `src/talk.js`). The song pauses, he listens and answers, the song goes on. Each clip uses a little of the free day, so there is a limit of 10 a minute and 240 a day for each visitor. If a phone stops the song when the microphone opens, he gives the song back and a tap on Speak, or on any empty spot, interrupts him. A song opened in the Spotify app leaves the page, so he cannot hear anything there.
- Misheard words: spoken words that fit nothing he knows go to the model with the `HEARD` rules (`site/api/ask.mjs`). It gives back the sentence as it was meant, the screen shows it, and he answers that. If the two do not sound alike (`alike` in `src/think.js`), he asks "Did you mean this?" first. Numbers and "not" are never changed. `serious` in `src/mind.js` catches misheard words for the genocide and for suicide before anything else, so those rules always hold.
- Sound (`src/sound.js`) is on for everybody from the first tap, click or key. There is no switch, but "sound off" works as an order. No hum or buzz, ever.
- Home screen: `site/manifest.webmanifest`, `site/icons/`, and the `apple-` lines in `index.html`.
