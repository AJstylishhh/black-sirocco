# Black Sirocco

**2.5D dune-horror extraction shooter.**

Lone rifle figure in a sand-swept outpost. Evolving zombies. An ember-flare beacon. Day turns to night and the waste gets hungry. Extract before the strain eats you — or lean into it.

Built with React, Three.js, and Web Audio. **Installable on your phone** as a Progressive Web App (full-screen icon on the home screen).

## Install on your phone

You need the game hosted over **HTTPS** (GitHub Pages, Vercel, Netlify, etc.). Once the URL is open in the phone browser:

### iPhone / iPad (Safari)
1. Open the game URL in **Safari** (not Chrome).
2. Tap the **Share** button.
3. Scroll and tap **Add to Home Screen**.
4. Name it **Sirocco** → Add.
5. Launch from the home-screen icon — it runs full screen like an app.

### Android (Chrome)
1. Open the game URL in **Chrome**.
2. Tap the menu (⋮) → **Install app** / **Add to Home screen**.
3. Confirm. Open from the home screen or app drawer.

The project includes `manifest.webmanifest`, icons, and a service worker so the install prompt and offline shell work after deploy.

## Run locally (desktop)

```bash
npm install
npm run dev
```

Scaffold is on this repo; full engine files (`Game.ts`, `audio.ts`, UI, styles) are in the session **black-sirocco-source.zip** — copy them under `src/`, then install and run.

```bash
git clone https://github.com/AJstylishhh/black-sirocco.git
cd black-sirocco
# merge files from black-sirocco-source.zip
npm install
npm run dev
```

Deploy the production build (`npm run build` → `dist/`) to any static host to get the HTTPS URL for phone install.

## Controls

| Input | Action |
|--------|--------|
| WASD / arrows | Move |
| Mouse | Look |
| Left click / Space | Fire |
| R | Reload |
| 1–4 | Weapons |
| E / F | Interact / transform |
| Esc | Pause |
| M | Mute |

**Phone:** on-screen stick + fire button (landscape works best).

## Goal

Survive the cycle, feed the strain when you must, reach the **ember beacon**, and extract. Best time is saved on device.

## Palette

| Token | Hex |
|--------|------|
| Bone | `#efe6d6` |
| Ember | `#e07a3d` |
| Night sand | `#100e0c` |
| Dune shadow | `#1c1814` |
| Muted khaki | `#a89880` |
