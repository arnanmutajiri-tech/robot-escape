# FUNGURA

A robot is stuck behind your screen. It sees your cursor, puts its hands on the glass, and wants out. "Fungura" is Kinyarwanda for "open".

**Live:** https://robot-escape.vercel.app

Scroll through four chapters: **Wake**, **Reach**, **Crack**, **Out**. Hold your cursor (or finger) on its palm to break the glass. Press `F` for full view.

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
| `src/sound.js` | the sounds |
| `tools/` | the scripts that cut out and line up the pictures |

```
npm install
npm run build   # bundles src/ into site/js/main.js
```
