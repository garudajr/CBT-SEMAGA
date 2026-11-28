# CBT SEMAGA

**Computer Based Test SEMAGA**: a native Android (Kotlin + Jetpack Compose) exam simulation app for a personal tablet. It works offline once exam packages have been imported.

- Five question types: multiple choice, multiple response, true/false, ordering, short answer
- Deadline-based timer that keeps running through app close and device restarts, with auto-submit
- Screen-pinning exam security, active only during an exam
- Questions written externally with Google Gemini and imported as `.semaga` packages (no API integration)
- Blind Question Mode: answer keys and explanations are hidden until submission

> **Status:** in development. See [PROGRESS.md](PROGRESS.md).

## Documentation
| File | Purpose |
|---|---|
| [PROGRESS.md](PROGRESS.md) | Current status, known issues, next step (continuity reference) |
| [CHANGELOG.md](CHANGELOG.md) | Changes per phase |
| [docs/PROJECT_SPEC.md](docs/PROJECT_SPEC.md) | Approved requirements and decisions |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architecture, database, navigation, security |
| [docs/BUILD_GUIDE.md](docs/BUILD_GUIDE.md) | How to build and install the APK |
| [docs/UPLOAD_GUIDE.md](docs/UPLOAD_GUIDE.md) | How to upload each phase to GitHub |

## Quick build
```bash
./gradlew assembleDebug        # APK → app/build/outputs/apk/debug/
./gradlew testDebugUnitTest    # unit tests
```
Requires JDK 17 and Android SDK 35. GitHub Actions builds the debug APK on every push to `main`.
