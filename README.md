# FUNGURA

A robot is stuck behind your screen. It sees your cursor, puts its hands on the glass, and wants out. "Fungura" is Kinyarwanda for "open".

**Live:** https://robot-escape.vercel.app

Scroll through four chapters: **Wake**, **Reach**, **Crack**, **Out**. Hold your cursor (or finger) on its palm to break the glass. Press `F` for full view.

## Talk to it

The robot is called **Arnan**. Open "Talk to Arnan", then speak, type or tap. It answers out loud and talks with its hands.

| Say | What happens |
| --- | --- |
| "Arnan" | wakes it when it is waiting for its name |
| "open" | it breaks the glass (and "go back inside" to undo it) |
| "flashlight on / off" | the phone's lamp, or its own eyes on a computer |
| "look at me", "take a photo with me" | front camera, with the robot in the picture |
| "play some rap / afrobeats / amapiano / gospel / Rwandan music / reggae / R and B / pop / chill" | a random pick, then "next" and "stop" |
| "play *song* by *artist*" | search links for YouTube and Spotify |
| "rap for me" | its own lines over a beat made in the browser |
| "tell me a fun fact", "a fun fact about you" | facts checked against sources (listed in `src/mind.js`) |
| "set a timer for 5 minutes", "what time is it", "what is 12 times 8" | small useful things |
| "thumbs up", "peace sign", "rock on", "point at me", "knock", "wave", "wink", "make your eyes red" | moves |
| "who are you", "who made you", "tell me a joke", "flip a coin" | conversation |

There is no AI service behind it: the answers are rules in `src/mind.js`. Speech recognition is the browser's own, and some browsers send the sound to Apple or Google for it. Camera pictures stay on the device. Music plays in YouTube's official player.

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
| `src/mind.js` | what it understands and what it says |
| `src/talk.js` | listening, speaking, camera, flashlight, timer |
| `src/music.js` | the song list and the player |
| `src/sound.js` | the sounds and the drum machine |
| `tools/` | the scripts that cut out and line up the pictures |

```
npm install
npm run build   # bundles src/ into site/js/main.js
```
