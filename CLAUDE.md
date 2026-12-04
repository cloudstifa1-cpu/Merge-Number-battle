# Merge Titans — rules and map for Claude

Read this first in any new chat. Update "Done" and "Next" at the end of every work session.
Raven works from an Android phone (2 GB RAM, Android 12) by voice and doesn't write code. Claude writes, tests, pushes.

## What it is
Merge Titans: Merge-number battle game for Android (APK). 1 player vs computer, or 2 players on one phone.

## Rules
- Add features, never remove existing ones (unless Raven says so).
- Every feature gets tests.
- Edit only the parts that need changing; don't reread whole files.
- Text bright and high contrast.
- Built-in AI assistant in every app.
- Avoid passwords; no paid services without warning Raven first with the cost.
- This repo is public on purpose. Don't make it private.

## How builds work
Push to `main` → GitHub Actions runs the checks and `tests/run-tests.js`, then builds the APK (test key in `android/testkey/`) and puts it on the **"latest" release**. It's a phone app (APK), not a website. For Google Play, a separate upload key is made at first upload.
Run `python3 .github/basic_checks.py` before pushing.

## More detail
- `README.md` (features and status)

## Done
- See README / blueprint files.

## Next
- (Raven to fill in)
