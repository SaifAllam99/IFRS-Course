# IFRS Course

Read `docs/HANDOVER.md` first: it has the links, folder layout, commands, how the app works and the content rules.

- The owner is not technical: give exact tap-by-tap steps and short, direct answers.
- The app is shared publicly: keep its wording device-neutral and keep personal details out of the app and the repository.
- After any content change: `node course-src/buildcourse.js` and `python3 scripts/check-long.py`.
- Before every publish: `node scripts/stamp.mjs`, then commit and push to `main` (GitHub Pages serves the root folder).
- Keep `docs/HANDOVER.md` up to date when something changes.
