# Changelog

## [0.1.0-phase1] — 2026-11-28 · Phase 1: Project foundation

### Added
- Android Studio project (single `app` module, package `id.semaga.cbt`, minSdk 26, target/compile SDK 35).
- Gradle 8.11.1 wrapper, version catalog (`gradle/libs.versions.toml`): AGP 8.7.3, Kotlin 2.0.21, KSP, Compose BOM 2024.12.01, Room 2.6.1, DataStore 1.1.1.
- Design system: blue/white/lavender colour palette, typography, shapes, `SemagaTheme` (light only).
- Components: `WaveBackground` (login-style waves), `SemagaPrimaryButton`/`SemagaSecondaryButton`, `PillTextField`, `MenuTile`.
- Placeholder emblem and adaptive launcher icon (vector).
- Full Room schema v1 (12 tables) with foreign keys, indices and schema export to `app/schemas/`.
- `UserDao`, `ExamPackageDao` (other DAOs arrive with their phases).
- `SettingsStore` (DataStore) with Strict Security Mode (default ON), Practice pause (default OFF) and keep-screen-on settings, plus the login session slot.
- `Clock` abstraction (wall clock + monotonic clock) for the Phase 4 timer and tamper detection.
- Manual dependency container (`AppContainer`) and `SemagaApp`.
- Phase 1 foundation screen to check theme, components, Room and DataStore on a device.
- Backups disabled (`allowBackup=false`, data-extraction rules) so exam data never leaves the device.
- No INTERNET permission (offline-first).
- JVM unit tests: `QuestionTypeTest`, `AppSettingsTest`.
- GitHub Actions workflow: unit tests, debug APK build, APK/schema/test-report artifacts.
- Docs: README, PROGRESS, PROJECT_SPEC, ARCHITECTURE, BUILD_GUIDE, UPLOAD_GUIDE.
