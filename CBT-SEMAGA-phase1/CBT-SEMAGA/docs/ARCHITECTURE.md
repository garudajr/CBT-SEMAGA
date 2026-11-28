# ARCHITECTURE — CBT SEMAGA

## Overview
Single Gradle module, **package-by-feature MVVM**, manual dependency injection.

```
Compose screen ──StateFlow<UiState>── ViewModel ── Repository ── Room / DataStore / files / Keystore
                                          │
                                   Domain (pure Kotlin): ExamEngine, ExamTimer, Scorer,
                                   AnswerNormalizer, PackageValidator, AccessTokenVerifier
```
- **`AppContainer`** (created in `SemagaApp`) owns the database, settings, clock and, later, the repositories.
- The **domain layer has no Android imports**, so JVM unit tests cover it.
- **`MainActivity`** hosts every non-exam screen. **`ExamActivity`** (Phase 5) hosts only the running exam, which keeps pinning, `FLAG_SECURE`, immersive mode and focus monitoring isolated.

## Package layout (`id.semaga.cbt`)
```
SemagaApp.kt · AppContainer.kt · MainActivity.kt
core/designsystem/        theme, colours, type, components
core/navigation/          routes + NavHost (Phase 2)
core/security/            PasswordHasher, KeystoreCipher, LockTaskController (Phases 2/5/7)
core/time/                Clock (wall + monotonic)
data/db/                  SemagaDatabase, entity/, dao/
data/datastore/           SettingsStore, AppSettings
data/files/               MediaStorage (Phase 4)
data/repository/          per-feature repositories
domain/model/             enums + domain models
domain/engine/            ExamEngine, ExamTimer, AvailabilityChecker
domain/scoring/           Scorer, AnswerNormalizer
domain/packageformat/     SemagaParser, PackageValidator
feature/<screen>/         Screen + ViewModel per feature
```

## Database (Room, schema v1)
| Table | Purpose | Key relations |
|---|---|---|
| `users` | Single local user, PBKDF2 hash and salt | unique `username` |
| `exam_packages` | Imported packages | unique `package_uuid` |
| `exams` | Exam metadata, availability window, access-token hash and salt, scoring config | → package (CASCADE), unique `exam_code` |
| `questions` | Stem, type, difficulty, weight, explanation (encryptable) | → exam (CASCADE) |
| `question_options` | Options / ordering items | → question |
| `question_media` | Private image files (stem or option) | → question, → option |
| `answer_keys` | Keys in a **separate table** so blind screens never load them | PK = question |
| `exam_sessions` | Attempt: mode, status, strict flag, deadline, tamper fields, shuffled order | → exam, → user |
| `session_answers` | Autosaved answer JSON plus review flag | PK (session, question) |
| `results` | Totals and 0–100 score, frozen scoring snapshot | PK = session |
| `question_results` | Per-question outcome and points | PK (session, question) |
| `violations` | Focus loss, pin exit, clock jumps, etc. | → session |

Enums are stored as strings. **Schema changes require an explicit Migration.** There is no destructive fallback.
History = `exam_sessions ⨝ results ⨝ exams`. Schedule = `exams.available_from/until`.

## Navigation
```
Splash → (no user) Setup → Login → Dashboard        (active session) → Resume → ExamActivity
Dashboard → Exam List → [Password | QR] → Confirmation → ExamActivity → Submit → Result → Discussion
         → Quiz → Result · Schedule → Confirmation · History → Result → Discussion
         → Instructions · Settings → Import / Library · Logout → Login
```
Back is disabled inside the exam. Submitting clears the exam back stack.

## Unified access token
- The package defines an optional `accessToken` per exam. At import, only `PBKDF2(token, salt)` is stored.
- **Password screen:** the typed text goes to `AccessTokenVerifier`.
- **QR screen:** the payload `semaga://access?exam=<examCode>&token=<token>` is parsed and sent to the same verifier.
- One verification path, constant-time comparison.

## Timer model
- At start: `deadline_wall = start + duration`, persisted immediately.
- Remaining time = `deadline_wall − now`. It is never a decrementing counter, so time keeps running while the app is closed or after a reboot.
- On resume past the deadline the exam auto-submits.
- **Tamper check:** compare the change in wall-clock time with the change in `elapsedRealtime` since the last save (same `BOOT_COUNT`). A mismatch is logged as `CLOCK_JUMP` and the stored deadline is never extended.
- Practice Mode with pause enabled stores `paused_remaining_ms`. Strict exams never pause.

## Exam security (Phase 5)
| Layer | Mechanism | Reality |
|---|---|---|
| Pinning | `startLockTask()` gives Screen Pinning (or true Lock Task if the device is ever allow-listed) | User-exitable by system gesture |
| Strict check | `ActivityManager.lockTaskModeState` must be ≠ NONE before start | Exam won't start unpinned in strict mode |
| Capture | `FLAG_SECURE` | Blocks screenshots, recording and the Recents preview |
| Immersive | Hide system bars (sticky) | Cosmetic. Bars can still be revealed briefly |
| Monitoring | Window focus, lifecycle, multi-window, screen-off | Logged as violations |
| Release | `stopLockTask()` and flags cleared on submit, auto-submit or abandon | Tablet back to normal |

Circle to Search, OEM gestures and assistant triggers **can't be guaranteed blocked**. They usually appear as `FOCUS_LOST`.

## `.semaga` package (Phase 7)
A ZIP containing `manifest.json`, `exam.json` and `images/*`. It can be built **on the tablet** with the in-app builder (pick the Gemini JSON plus the images), so no computer is needed. The validator checks the schema, IDs, keys per question type, image references and MIME types, and weights. Nothing is saved if validation fails. Optional password-based encryption (AES-GCM, PBKDF2). Keys and explanations are stored encrypted with a Keystore key. This deters casual access but is not tamper-proof.

## Scoring (Phase 6)
MC/TF all-or-nothing. MR all-or-nothing, proportional, or proportional with penalty. Ordering exact or per-position. Short answer uses normalised matching against accepted answers (case, whitespace, punctuation, numeric tolerance). Optional negative marking. Final score shown as raw/max and 0–100.
