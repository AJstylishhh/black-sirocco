# Black Sirocco

**2.5D dune-horror extraction shooter.**

Lone rifle figure in a sand-swept outpost. Evolving zombies. An ember-flare beacon. Day turns to night and the waste gets hungry. Extract before the strain eats you — or lean into it.

Built with React, Three.js, and Web Audio.

## Status of this repo

Scaffold is ready (`package.json`, Vite, `index.html`, `src/main.tsx`, `src/game/world.ts`, favicon). The large game engine files (`src/game/Game.ts`, `src/game/audio.ts`, `src/components/sirocco-game.tsx`, `src/styles.css`) ship in the **black-sirocco-source.zip** from the Grok session that opened this project — copy them into place, then:

```bash
npm install
npm run dev
```

Or clone this repo and merge the zip over it so everything lives on GitHub.

```bash
git clone https://github.com/AJstylishhh/black-sirocco.git
cd black-sirocco
# unzip black-sirocco-source.zip and copy missing src files
npm install
npm run dev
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
