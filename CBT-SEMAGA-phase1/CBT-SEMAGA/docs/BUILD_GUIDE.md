# BUILD GUIDE — CBT SEMAGA

> Phase 1 version. Release signing and full troubleshooting are completed in Phase 9.

## Requirements
- **Android Studio** Ladybug (2024.2) or newer
- **JDK 17** (bundled with Android Studio)
- **Android SDK Platform 35** and Build-Tools 35 (SDK Manager)
- Gradle is downloaded automatically by the wrapper (8.11.1)

## 1. Clone
```bash
git clone https://github.com/<your-username>/CBT-SEMAGA.git
cd CBT-SEMAGA
```

## 2. Open in Android Studio
File → Open → select the `CBT-SEMAGA` folder (the one containing `settings.gradle.kts`).

## 3. SDK components
Tools → SDK Manager → install **Android 15 (API 35)** under SDK Platforms and **Build-Tools 35.x** under SDK Tools.

## 4. Sync Gradle
Android Studio syncs automatically. Otherwise use File → Sync Project with Gradle Files.

## 5. Debug APK
```bash
./gradlew assembleDebug
```
Output: `app/build/outputs/apk/debug/app-debug.apk`

**Without a computer:** GitHub → *Actions* → latest **Android CI** run → *Artifacts* → `cbt-semaga-debug-apk` (a ZIP containing the APK).

## 6. Unit tests
```bash
./gradlew testDebugUnitTest
```

## 7. Install on the tablet
- **USB:** enable Developer options → USB debugging, then run `adb install -r app/build/outputs/apk/debug/app-debug.apk`
- **Direct:** download the APK on the tablet, open it, and allow "Install unknown apps" for your browser or file manager.

## 8. Release APK and signing
Completed in Phase 9 (keystore creation, `signingConfigs`, GitHub secrets).

## Troubleshooting
| Problem | Fix |
|---|---|
| `Permission denied: ./gradlew` | `chmod +x gradlew` (CI already does this) |
| `SDK location not found` | Open the project once in Android Studio, or create `local.properties` with `sdk.dir=/path/to/Android/sdk` |
| `Unsupported class file major version` / JDK errors | Use JDK 17: Settings → Build → Gradle → Gradle JDK = 17 |
| `Failed to find target android-35` | Install API 35 in SDK Manager |
| Room schema warning | Commit `app/schemas/` after the first build |
