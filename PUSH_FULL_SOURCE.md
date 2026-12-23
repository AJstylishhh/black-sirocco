# Put the full game on this repo (one-time)

This repo is missing the large engine files until you push them once from your PC.

1. Download `black-sirocco-android.zip` from the Grok chat (or use the copy you already have).
2. On your computer:

```bash
git clone https://github.com/AJstylishhh/black-sirocco.git
cd black-sirocco
unzip -o /path/to/black-sirocco-android.zip
# if unzip made a subfolder:
cp -r black-sirocco-clean/* .
cp -r black-sirocco-clean/.[!.]* . 2>/dev/null || true

git add -A
git status   # should list Game.ts, audio.ts, sirocco-game.tsx, styles.css, etc.
git commit -m "Add full Black Sirocco game source"
git push
```

3. On GitHub: **Actions** → **Build Android APK** → **Run workflow**.
4. When it finishes, download the **black-sirocco-apk** artifact (the real `.apk`).
5. Copy that APK to your phone and install it.

That is a real Android app (`com.blacksirocco.game`), not a browser shortcut.
