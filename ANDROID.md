# Black Sirocco — real Android APK

This is a **native Android app** (Capacitor + WebView). You get a real `.apk` you sideload — not a browser bookmark or PWA.

## Requirements (on your PC)

- Node.js 20+
- [Android Studio](https://developer.android.com/studio) (SDK + Gradle)
- Phone with USB debugging, or just copy the APK file

## Build the APK

```bash
# 1. Full source (merge black-sirocco-android.zip if files are missing)
cd black-sirocco-clean

# 2. Install deps
npm install

# 3. Build web game → dist/
npm run build

# 4. Create Android project (first time only)
npx cap add android

# 5. Sync web assets into Android
npx cap sync android

# 6. Open Android Studio
npx cap open android
```

In **Android Studio**:

1. Wait for Gradle sync.
2. **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
3. Click **locate** when done.

APK path:

`android/app/build/outputs/apk/debug/app-debug.apk`

### Terminal (with Android SDK)

```bash
cd android
./gradlew assembleDebug
```

## Install on phone

1. Copy `app-debug.apk` to the phone.
2. Open the file → **Install**.
3. If blocked: Settings → allow install from that app/source.
4. Launch **Black Sirocco** from the app drawer.

App ID: `com.blacksirocco.game`
