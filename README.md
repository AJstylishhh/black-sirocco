# Black Sirocco

**2.5D dune-horror extraction shooter.**

Lone rifle figure in a sand-swept outpost. Evolving zombies. An ember-flare beacon. Day turns to night and the waste gets hungry. Extract before the strain eats you — or lean into it.

Built with React, Three.js, and Web Audio.

## Play locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

```bash
npm run build   # production build → dist/
npm run preview # serve the build
```

## Controls

| Input | Action |
|--------|--------|
| WASD / arrows | Move |
| Mouse | Look |
| Left click / Space | Fire |
| R | Reload |
| 1–4 | Weapons |
| E / F | Interact / transform (when available) |
| Esc | Pause |
| M | Mute |

Touch: virtual stick + fire button on mobile.

## Goal

Survive the cycle, feed the strain when you must, reach the **ember beacon**, and extract. Best extraction time is saved in `localStorage`.

## Palette

| Token | Hex |
|--------|------|
| Bone | `#efe6d6` |
| Ember | `#e07a3d` |
| Night sand | `#100e0c` |
| Dune shadow | `#1c1814` |
| Muted khaki | `#a89880` |

## Stack

- React 19 + Vite 7
- Three.js (procedural dunes, outpost, entities)
- Web Audio API (original score + SFX)
- No backend — high scores stay on device

## License

Source for this project is provided as-is for personal use and iteration. Game concept and original audio/code authored for Black Sirocco.
