# UPLOAD GUIDE: putting a phase on GitHub

Each phase ZIP contains the **complete project**. Upload it so that the repository root holds `settings.gradle.kts`, `gradlew` and `app/` directly, **not** inside an extra `CBT-SEMAGA/` folder.

## Option A: Git command line (recommended; keeps hidden files and permissions)
**First upload (Phase 1):**
```bash
unzip CBT-SEMAGA-phase1.zip          # creates CBT-SEMAGA/
cd CBT-SEMAGA
git init -b main
git add .
git commit -m "Phase 1: project foundation"
git remote add origin https://github.com/<your-username>/CBT-SEMAGA.git
git push -u origin main
```
**Later phases:** unzip the new ZIP over your local clone, replacing files, then:
```bash
git add -A
git commit -m "Phase N: <title>"
git push
```

## Option B: GitHub Desktop
1. Unzip the file.
2. File → Add local repository → choose the `CBT-SEMAGA` folder (accept "create a repository" on the first upload).
3. Commit to `main`, then **Publish repository** (keep it **Private**) or **Push origin**.

## Option C: GitHub website (browser, including on a tablet)
1. Unzip the file.
2. Repository → **Add file → Upload files**.
3. Drag in **the contents of** the `CBT-SEMAGA` folder, not the folder itself.
4. ⚠️ Make sure hidden items are included: **`.github/`**, **`.gitignore`**, **`.gitattributes`**. Some file pickers hide names starting with a dot. If `.github/workflows/android.yml` is missing, CI won't run. In that case create it with *Add file → Create new file*, type the path `.github/workflows/android.yml` and paste the content.
5. Commit directly to `main`.
- The browser drops the executable bit on `gradlew`. The CI workflow fixes this automatically.
- The browser limits each upload to 100 files. Phase 1 has fewer, but later phases may need two uploads (for example `app/` first, then the rest).

## After uploading: check CI
1. Open the **Actions** tab, then the **Android CI** run for your commit.
2. ✅ Green: download `cbt-semaga-debug-apk` and `room-schema` from *Artifacts*.
3. ❌ Red: open the failed step and copy the **first error** (the lines starting with `e:` or `FAILURE:`) into the chat.

## Phase 1 one-time step
After the first green build, download the `room-schema` artifact and commit the file as `app/schemas/id.semaga.cbt.data.db.SemagaDatabase/1.json`. This lets later phases verify database migrations.
