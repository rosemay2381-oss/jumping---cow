# JUMPING COW 2.1: Android project

Developed and owned by Rose May A. Arellano. (c) 2026. All rights reserved.

**Permanent Application ID: `com.jumpingcow.game`**  
Never change it. Google Play treats a different ID as a different app.

## What is in this folder
| Path | What it is |
|---|---|
| `src/game.html` | The game source (edit this one) |
| `www/index.html` | Built game that goes into the app (generated, do not edit) |
| `tools/build.js` | Builds `www/index.html` |
| `assets/`, `licenses/` | Fonts and their licenses |
| `capacitor.config.json` | Capacitor settings |
| `android/` | The Android Studio project |
| `store-assets/` | 512 px icon for Google Play |

## 1. Install (once)
- Node.js 24 or newer: https://nodejs.org
- Android Studio **Quail 4 (2026.1.4) or newer**: https://developer.android.com/studio
  (older versions cannot open this project)

## 2. Open in Android Studio
1. Unzip to a short path, for example `C:\Projects\JumpingCow`.
2. Open a terminal in that folder and run:

       npm install
       npm run sync

3. Run `npm run open`, or in Android Studio choose **File > Open** and select the **android** folder
   (not the top folder).
4. Wait for Gradle sync to finish. The first time needs internet and can take many minutes.
   Accept any prompt to install SDK Platform 37 or build tools.

Do step 2 before opening Android Studio, because the project uses files from `node_modules`.

## 3. Make a test APK
1. **Build > Generate Bundle(s) / APK(s) > Generate APK(s)**
2. When it finishes, click **locate** in the notification. The file is
   `android/app/build/outputs/apk/debug/app-debug.apk`
3. Copy it to your phone (USB, Google Drive or messaging it to yourself), tap it, and allow
   "Install unknown apps" for the app you opened it from.

Or, with the phone connected by USB and **USB debugging** on, press the green **Run** button.
(To turn it on: Settings > About phone, tap Build number 7 times, then Developer options.)

The phone needs Android 8.0 or newer. If the game shows a blank screen, update
"Android System WebView" in the Play Store.

## 4. Phone test checklist
- [ ] Icon and splash screen show the cow
- [ ] Tapping the field jumps without delay
- [ ] Music, jump, score, crash and game-over sounds play; Sound Off silences them
- [ ] Music stops when you leave the app
- [ ] Back button: pauses and resumes a game, returns from submenus, exits from the main menu
- [ ] High scores remain after fully closing and reopening the app
- [ ] Portrait and landscape both work (rotating during a run pauses it)
- [ ] Nothing hides behind the notch or navigation bar
- [ ] Easy, Normal and Hard feel right

## Changing the game later
Edit `src/game.html`, then run `npm run sync` and rebuild in Android Studio.

## Google Play (later, after testing)
- Use **Build > Generate Signed App Bundle or APK** and choose **Android App Bundle**.
- Create a keystore once. Back up the file and passwords; you need them for updates.
- Raise `versionCode` in `android/app/build.gradle` for every upload (now 1, version name 2.1).
- Test APKs are signed differently from Play releases. Uninstall the test app before installing
  the Play version; this removes its saved scores.
