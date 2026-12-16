# CAGED Guitar Course

Interactive reference for the **CAGED method** on guitar — major and minor keys, chord shapes, pentatonic overlays, and playable notes.

**Live site:** [https://timmcfarland.github.io/CAGED/](https://timmcfarland.github.io/CAGED/)

## What’s included

- **Tabs:** Review (shape reference) and Practice (I–IV–V jam)
- **Keys:** C, A, G, E, D — major and minor
- **Shapes:** all five CAGED forms per key, listed in neck order
- **Views:** chord tones only, or chord + pentatonic overlay (seamless toggle)
- **Audio:**
  - **Play chord** — strums the full voicing (Web Audio)
  - **Tap any note** — isolate a single pitch on the diagram (chord tones and pentatonic notes)
  - **Practice backing track** — synthesized I–IV–V loop (tempo 60–140 BPM); minor supports natural `i–iv–v` and jam `i–iv–V`
- **Diagram size:** global slider (70%–200%)

## Quick start

Use the [live site](https://timmcfarland.github.io/CAGED/), or run locally:

```bash
# From this folder
python3 -m http.server 8765
```

Then open [http://127.0.0.1:8765/](http://127.0.0.1:8765/).

You can also open `index.html` directly in a browser.

## Data

Structured shape data lives in `data/` for reuse in a later app:

| File | Description |
|------|-------------|
| `data/caged.json` | Major + minor keys and shapes (source of truth for the UI) |
| `data/caged.js` | Same data as `window.CAGED_DATA` |
| `data/caged-major.json` / `.js` | Major-only export |
| `data/caged-minor.json` / `.js` | Minor-only export |

Regenerate after editing shape templates:

```bash
node scripts/generate-caged.mjs
```

## How CAGED works (short version)

1. Learn the five shapes: **C, A, G, E, D** (major or minor forms).
2. Find the key’s root on the low E, A, or D string.
3. Place the matching shape on that root.
4. Move up the neck: **C → A → G → E → D → C** (octave higher).
5. Use chord tones for harmony; overlay pentatonic for melody in position.

- **Major pentatonic:** 1–2–3–5–6  
- **Minor pentatonic:** 1–♭3–4–5–♭7  

## Project layout

```
index.html              # Review UI
scripts/generate-caged.mjs
data/                   # Generated JSON / JS
```

## License

Personal / educational use unless otherwise noted.
