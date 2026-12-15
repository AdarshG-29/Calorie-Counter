# Calorie Counter — Setup & Installation Guide

Complete guide to set up this project from scratch on a new Mac and install the app on an iPhone.

## Tech Stack

- **Expo SDK 58** (`expo ~58.0.26`) + **React Native 0.88.1** + **React 19.3**
- **Expo Router** (file-based routing, routes live in `src/app/`)
- **expo-sqlite** for local database, **zustand** for state
- Package manager: **npm** (`package-lock.json` is committed)
- Native iOS project is **generated** (Continuous Native Generation) — `ios/` is gitignored and recreated by Expo prebuild

---

## 1. Prerequisites (macOS)

### 1.1 Xcode

1. Install **Xcode** from the Mac App Store (Xcode 26.2+ is being used on the original machine).
2. Open Xcode once and accept the license agreement.
3. Install command line tools and iOS platform components:

```bash
xcode-select --install
sudo xcodebuild -license accept
# In Xcode: Settings → Components → make sure an iOS Simulator/runtime is downloaded
```

4. Make sure `xcode-select` points at the full Xcode app (not just CLT):

```bash
sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
```

### 1.2 CocoaPods

CocoaPods is required to install iOS native dependencies (`expo-sqlite`, `expo-router`, etc.).

```bash
# Recommended: via Homebrew
brew install cocoapods

# Verify
pod --version
```

Alternative (RubyGems):

```bash
sudo gem install cocoapods
```

### 1.3 Node.js & Watchman

```bash
brew install node watchman
```

### 1.4 Apple ID / signing (for installing on a physical iPhone)

- The project is configured for **Xcode automatic signing** with the Apple team **`29DC9FRNK7`** and bundle ID **`com.adarshg.caloriecounter`**.
- On a new machine, open Xcode → **Settings → Accounts → +** and sign in with the Apple ID that belongs to that team.
- If you use a different Apple ID, you'll need to change the bundle identifier (it must be unique per team) in `app.json` → `expo.ios.bundleIdentifier`, and select your own team in Xcode (see step 4.2).

---

## 2. Clone & Install

```bash
git clone <your-github-repo-url>
cd calorie-counter

# Install JS dependencies.
# NOTE: `postinstall` automatically runs `patch-package`, which applies
# patches/expo-modules-jsi+58.0.23.patch — do NOT skip scripts.
npm install

# Verify dependency versions match the Expo SDK
npx expo install --check
```

> **About the patch:** `patches/expo-modules-jsi+58.0.23.patch` works around a Swift 6.2 strict-concurrency compile error in `expo-modules-jsi` under Xcode 26.2+ (expo/expo#52754). Without it, the iOS build fails. The fix is **not** included in the latest 58.x release (verified against 58.0.24), so the patch is still required. Remove it only once a fixed release ships (`npx expo install --fix` will tell you).

---

## 3. Run in Development (Simulator / dev build)

```bash
# Generate the native iOS project + install pods + build for simulator
npx expo run:ios

# Or just start the Metro dev server
npx expo start
```

Useful checks before/after changes:

```bash
npx expo lint       # lint
npx tsc --noEmit    # typecheck
npx expo-doctor     # diagnose config/dependency issues
```

---

## 4. Install on a Physical iPhone (standalone, no dev server)

This produces a self-contained Release build with the JS bundle embedded — the app keeps working after the phone is disconnected from the Mac.

### 4.1 Connect and trust

1. Connect the iPhone via USB.
2. On the iPhone: **Trust** this computer when prompted.
3. Enable **Developer Mode** on the iPhone: Settings → Privacy & Security → Developer Mode → ON (phone will restart).

### 4.2 Signing

The first `expo run:ios --device` generates the native project (`ios/`). Then:

```bash
open ios/caloriecounter.xcworkspace   # open the WORKSPACE, not .xcodeproj
```

In Xcode:

1. Select the `caloriecounter` project → target `caloriecounter` → **Signing & Capabilities**.
2. Check **Automatically manage signing**.
3. Select **Team: 29DC9FRNK7** (or your own team — then also change the bundle ID to something unique).
4. Xcode will register the device and create a provisioning profile automatically.

### 4.3 Build & install

```bash
npx expo run:ios --device --configuration Release
```

- Pick your iPhone from the device list when prompted.
- The command runs prebuild, `pod install`, compiles with Xcode, and installs the app on the phone.
- **Re-run the same command** whenever the JS code changes — there is no Metro reload in a Release build.
- If you changed native config (`app.json` plugins, etc.), run `npx expo prebuild --clean` first, then rebuild.

If the app shows "Untrusted Developer" on first launch: Settings → General → VPN & Device Management → trust your developer certificate.

---

## 5. Adding a New iPhone

One-time setup per device:

1. Connect via USB and tap **Trust** on the iPhone.
2. Enable **Developer Mode**: Settings → Privacy & Security → Developer Mode → ON (phone restarts — confirm after).
3. Open `ios/caloriecounter.xcworkspace` in Xcode → **Signing & Capabilities** → the team is already selected → Xcode automatically registers the new device and updates the provisioning profile (accept any "Register Device" prompt).
4. Run the same build command and pick the new iPhone from the device list:

```bash
npx expo run:ios --device --configuration Release
```

5. On first launch, if "Untrusted Developer" appears: Settings → General → VPN & Device Management → Trust.

After this one-time setup, treat it like the old iPhone — just re-run the command after code changes.

> **Note:** Free Apple ID accounts are limited to 3 registered devices and apps expire after 7 days. A paid Apple Developer Program membership removes both limits.

---

## 6. What gets regenerated vs. committed

| Path | Committed? | Notes |
|---|---|---|
| `src/`, `app.json`, `package.json`, `patches/` | ✅ Yes | Source of truth |
| `ios/`, `android/` | ❌ No | Generated by `npx expo prebuild` / `expo run:ios` (CNG). Never edit by hand — configure native behavior in `app.json` and config plugins |
| `node_modules/` | ❌ No | `npm install` recreates it |
| `.env`, `*.p12`, `*.mobileprovision`, `*.pem`, `*.key` | ❌ No | Secrets/certs — gitignored |

---

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| `expo-modules-jsi` Swift compile error | Ensure `npm install` ran the `postinstall` patch (`npx patch-package` to re-apply) |
| `pod install` fails | `pod repo update`, then `cd ios && pod install --repo-update` |
| Signing errors on device | Xcode → Signing & Capabilities → re-select team; ensure device is registered & Developer Mode is ON |
| Stale native project after changing `app.json` plugins | `npx expo prebuild --clean` then rebuild |
| Metro/bundler weirdness | `npx expo start --clear` |
| Dependency version mismatch warnings | `npx expo install --fix` |
| "Untrusted Developer" on iPhone | Settings → General → VPN & Device Management → Trust |
