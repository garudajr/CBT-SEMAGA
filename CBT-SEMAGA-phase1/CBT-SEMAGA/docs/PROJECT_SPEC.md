# PROJECT SPEC — CBT SEMAGA

Approved requirements (2026-11-28). The full original brief is summarised here, together with the decisions taken after the architecture review.

## Identity
- **Name:** CBT SEMAGA (Computer Based Test SEMAGA)
- **Platform:** native Android app for a personal tablet. Kotlin and Jetpack Compose. Not a WebView.
- **Purpose:** personal exam simulation that closely resembles a real school CBT app.
- **Constraint:** the tablet stays an everyday device. No Device Owner, no factory reset, no permanent kiosk.

## Stack
Kotlin · Jetpack Compose · Material 3 (customised) · MVVM · Room · DataStore · Android Keystore · Navigation Compose · CameraX + ML Kit (bundled) for QR · Gradle · GitHub Actions.
No backend, cloud database, paid API or Gemini API.

## Screens (18)
Splash, Login (+ first-run setup), Dashboard, Exam List, QR Scanner, Exam Password, Exam Confirmation, Exam Interface, Submit Confirmation, Result Center, Question Discussion, Quiz, Schedule, History, Import Package, Package Library, Instructions, Settings. **No** Developer or License menus.

## Approved decisions
| Topic | Decision |
|---|---|
| Users | One local user. Simple first-run account setup. |
| Login | Username + password (salted PBKDF2 hash). |
| Strict Security Mode | Default ON. The exam **does not start** unless screen pinning / lock task is activated **and verified**. It can be turned off for Practice Mode. |
| Timer | Deadline-based. Keeps running when the app is closed or interrupted, or the device restarts. Auto-submit at the deadline. Practice Mode may optionally pause. |
| Exam access | **One access-token system**: the same token is typed as the exam password or carried in the QR code. Only its salted hash is stored. |
| Package creation | Gemini outputs structured JSON plus separate image files. The app imports them **on the device, without a computer**. |
| Import | Full validation **before** anything is saved (atomic transaction). |
| Blind Question Mode | Only metadata before the exam. Questions during the exam. Keys and explanations only after submission. |
| Answers | Persisted on every change. Survive interruptions and restarts. |
| Offline | Offline-first. No INTERNET permission is planned. |
| Scope | No unnecessary dependencies or features. Tablet usability first. |

## Question types
Multiple Choice · Multiple Response · True/False · Ordering · Short Answer (predefined accepted answers).

## Platform limitations (stated honestly)
- Without Device Owner, `startLockTask()` gives **Screen Pinning**, which the user can always exit with a system gesture.
- A normal app **cannot guarantee** blocking Circle to Search, every OEM gesture, the notification shade or every system function. The app **detects and records** focus loss instead.
- Local encryption **does not** make exam content impossible to extract on a rooted or debug-accessible device.
- The device clock can be changed. The app detects jumps but can't fully prevent them.

## Deliverables
Complete Android Studio project, sample `.semaga` package, README, BUILD_GUIDE, PROGRESS, ARCHITECTURE, a CHANGELOG per phase, and a GitHub Actions APK build.
