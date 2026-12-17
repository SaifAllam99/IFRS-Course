# IFRS Course – handover

## What this is
An IFRS study app for the ACCA DipIFR exam, shared publicly: anyone with the link can open it on an iPad, phone or
computer and add it to the Home Screen (a PWA). No outside services, works fully offline, and each person's progress
is saved on their own device only. The owner is not technical: give tap-by-tap steps and ask for screenshots of problems.

History: first built as a Claude artifact; moved to this repository on 14 December 2026 so it works offline.
Shared with other people from 16 December 2026, so keep wording device-neutral and never put personal details in the app.

## Links
- Repository: https://github.com/SaifAllam99/IFRS-Course (public; only the course is public, never anyone's progress)
- App address (GitHub Pages, branch `main`, folder `/ (root)`): https://saifallam99.github.io/IFRS-Course/
- To update the app: change files, run the build and checks below, run `node scripts/stamp.mjs`, commit and push to `main`.
  Pages redeploys in about a minute; every device shows "A new version of the course is ready → Update" the next time the app is opened.

## Folder layout
```
.nojekyll                 tells GitHub Pages to serve the files as they are
icons/share.png           the link preview picture (Open Graph) used when the link is shared in chats
docs/qr.png               QR code for the app address (shown in README)
index.html                The whole app: HTML, CSS and vanilla JS in one file. No framework, no build step.
data/course.json          Generated course data. Don't edit by hand: run the build.
course-src/               Content source:
  src/*.js                  base content for the 49 standards (framework, assets, liabilities, instruments, groups)
  lessons/l1.js … l8.js     one lesson per standard, in the teacher's voice; diagrams.js; quizfix.js
  ref/ref1.js … ref7.js     Standards library: overview points, the requirements in depth, common mistakes, related standards
  lib/lib1.js … lib7.js     Standards library: extra requirement sections and worked applications with journal entries;
                            lib/h.js has the je() and t() table helpers (je() refuses a journal that doesn't balance)
  long.js                   DipIFR Question 1 style long questions with step-by-step workings
  buildcourse.js            merges everything into data/course.json, with checks
sw.js                     Offline copy of the app (service worker). Its file list must include every file the app loads.
manifest.webmanifest, icons/   Home Screen name and icon.
fonts/                    Figtree, stored locally (was Google Fonts).
vendor/purify.min.js      DOMPurify 3.5.0, stored locally (was jsDelivr). Cleans the user's own edits to lesson text.
scripts/stamp.mjs         Puts a fingerprint of the app files into sw.js and the version into index.html.
scripts/check-long.py     Recomputes every long-question answer.
tests/                    Playwright (Python) checks.
```

## Common commands
```bash
node course-src/buildcourse.js         # rebuild data/course.json after any content change
python3 scripts/check-long.py          # check the long-question arithmetic
python3 -m http.server 8765            # serve locally at http://localhost:8765 (run in the repository folder)
node scripts/stamp.mjs                 # before every publish
# tests (run from a scratch folder; they save screenshots in the current folder):
pip install playwright
CHROME=/opt/pw-browsers/chromium python3 tests/test4.py   # full regression: onboarding, all 49 lessons, every page, mock, search, settings
CHROME=/opt/pw-browsers/chromium python3 tests/test5.py   # shuffled answers, quiz resume, highlights, filters, phone menu, keyboard
CHROME=/opt/pw-browsers/chromium python3 tests/audit.py   # labels, tap targets, overflow; 4 screen sizes, light and dark
CHROME=/opt/pw-browsers/chromium python3 tests/shot.py    # all 49 diagrams in one PNG
```
`CHROME` points the Python Playwright at the browser already installed in Claude's cloud container; leave it out elsewhere.

## Course structure
9 modules (order set in buildcourse.js): Foundations; Assets; Liabilities, employees and tax; Revenue and foreign
currency; Financial instruments; Group accounting; Reporting and disclosure; Sustainability (S1, S2);
Specialist standards (IFRS 17, IAS 26, IFRS 14, IFRS 20).
49 standards (38 tagged DipIFR), 256 quiz questions, 54 check-yourself questions, 209 flashcards,
62 short written questions (question bank) and 3 long questions (Question 1 style).

## How the app works (index.html)
- **Navigation**
  - Wide screens (≥ 1000 px: iPad landscape, 13" iPad portrait): a fixed sidebar (`renderSide()`) lists every page:
    Home, Continue, Course map and the 9 modules with progress, Practice, Exam, Me. Counts show due flashcards and mistakes.
  - iPad portrait: top bar with labelled tabs (labels from 800 px) and a menu button (☰) that opens the same sidebar as a drawer.
  - Phones: bottom tab bar, plus the same menu button.
  - Pages are routed by URL hash: `#home`, `#path`/`#path-mN`, `#cards`, `#review`, `#glossary`, `#mock`, `#long`,
    `#long-<id>`, `#library`, `#std-<id>`, `#bank`, `#guide`, `#me`, `#notebook`, `#bookmarks`, `#plan`, `#settings`, `#help`, `#sources`.
    `#<id>` opens the lesson player, `#<id>-read` the reading view. Search and onboarding are overlays.
- **Lesson player:** `screens(s)` builds the screen list (intro, sections with the diagram and check-yourself screens,
  key terms, worked example and solution, exam tips, real examples, one screen per quiz question, summary).
  Answer options are shuffled by `optsHtml()`; data attributes keep the original index.
- **Standards library** (`#library`, `vLibrary`): all 49 standards as cards, grouped by module, with filters
  (All, DipIFR exam, each module) and a search box. `libSearch(q)` ranks matches: the code ("16", "ias 36") first,
  then definition terms, section headings, then any text in the notes and lesson. Also used by the main Search
  (group "Standards library"). Reached from the sidebar (Learn), the Learn sub-tabs and the reading view ("Full notes").
- **Standard page** (`#std-<id>`, `vStd`): a pure reference page, deliberately different from the course (the user
  asked for no questions, quizzes, exam tips or lesson links there). Header with syllabus tag and dates, "On this page"
  buttons and a numbered list of every requirement and application, then Overview, Objective and scope, Definitions,
  The requirements in full (`ref.secs` + `ref.more`), How it's applied (`ref.apply`: facts, steps, journal entries),
  Points often got wrong, Related standards, Your notes (shared with the lesson). Data: `s.ref` built from ref/ and lib/.
- **Long questions** (`vLong`): scenario, requirements, an answer box, then the workings revealed one step at a time;
  each step is self-marked (Got it = full marks, Partly = half, Missed = 0). State in `M.lq[id] = {ans, shown, g}`.
- **State:** each standard has `S[id]` from `blank()`; app-wide data is `M` from `M0()` (days, plan, xp by date, goal,
  exam date, theme, text size, bookmarks, mocks, lq, lastBackup …).
- **Saving:** `save()` writes the whole `{S, M}` snapshot to IndexedDB (database `ifrs-course`, store `kv`, key `state`)
  400 ms after a change, and straight away when the app goes to the background. A second copy goes to localStorage
  (`ifrs-course-v3`). On start the newer of the two is used. `navigator.storage.persist()` is requested.
- **Backup:** iPadOS Safari has no File System Access API, so a web app can't write to a Files folder by itself;
  saving the file always needs one tap. `backupFile()` shares a file with a fixed name, `IFRS-Course-backup.json`,
  so Save to Files offers "Replace" and one up-to-date file stays in the user's chosen folder. Buttons: Settings,
  the Home reminder and "Save backup" at the bottom of the sidebar (all `data-export`, handled globally).
  `bkDue()`: shown on any day with new progress since the last backup (`bkSig()` = XP, notes, highlights, edits,
  long-question answers) and no backup saved yet that day; "Later" (`M.bkSnooze`) hides it until tomorrow.
- **Updates:** `sw.js` caches every file (cache-first). A new `VERSION` (from stamp.mjs) makes iPads download the new
  files; the app then shows an Update button. Settings shows the app version.
- **Tutor:** "Ask your tutor" needs Claude (`window.claude`), so it is hidden in this version (`html.noclaude`).
- Other parts: SVG diagrams in 7 types (`diagram(spec)`); flashcards with 1/3/7/14/30-day intervals and a cap on
  new cards per day; read aloud with `speechSynthesis`; XP (screen +2, check +5, quiz +10/+2, lesson +50, card +3,
  mock +10 per correct answer, bank question +8, long-question step +5).

## The Claude copy (optional)

The owner can also keep a copy of the app as a Claude artifact. `python3 scripts/claude-build.py` writes it to `claude-build/` (git-ignored) from `index.html` and `data/course.json`:

- no service worker, install tags or Web Share (a Claude page can't use them);
- progress is saved in the artifact's database, one document per standard plus `meta`, under `data/users/<viewer id>/`, the same layout as the first Claude version, so old progress loads;
- the route `#settings` is renamed `#prefs` (Claude reserves `#settings`);
- the backup file goes out through Claude's downloads feature, with no daily reminder;
- fonts and DOMPurify load from Google Fonts and jsDelivr.

The artifact declares `db`, `user`, `sample` (the tutor) and `downloads`. Upload `claude-build/index.html` and `claude-build/data/course.json` to the artifact after a content change.

## Content rules
- Library notes (`course-src/ref/refN.js`): `id: {at:[...], secs:[{h, b(html)}], traps:[...], links:[[id,'why'],...]}`;
  library additions (`course-src/lib/libN.js`): `id: {more:[{h,b}], apply:[{t, s(facts html), w(working html)}]}`.
  The build fails if a standard has no entry in either, a link points to an unknown id, or a journal doesn't balance. IFRS 20 (May 2026) and the
  IFRS for SMEs third edition are new: keep their notes general and check them against the final texts.
- Write in your own words; don't copy text from sources.
- Keep worked-example and long-question arithmetic exact; run `python3 scripts/check-long.py` after any change
  and add new long questions to it.
- Step marks in a long question must add up to its total (the build checks this).
- Every real company example needs `src` and `url`; entries without a URL show as "General illustration".
- Wrong quiz answers must be believable and about the same length as the right one (no right answer more than
  1.5× longer than the longest wrong one).

## Tested (16 December 2026)
In desktop Chromium (Playwright) at iPad and phone sizes: regression tests test4/test5/audit, offline start with
the network switched off, saving and reloading, backup file, sidebar and drawer on 4 screen sizes, long questions, Standards library search and all 49 standard pages.
**Not yet tested on a real iPad.**

## Things to check on the real iPad
- Install from Safari → Share → Add to Home Screen, open once with internet, then try it in Airplane Mode.
- On an Android phone: Chrome → ⋮ → Add to Home screen / Install app.
- Settings → Save backup file: does the share sheet appear with "Save to Files"?
- Progress still there after closing the app from the app switcher.

## Ideas not built yet
- More long questions: consolidated statement of cash flows, disposal of a subsidiary, step acquisition,
  associate plus joint venture in one group. Question 1 in the exam is 50 marks.
- More real company examples from Egypt (EGX-listed companies, FRA-regulated non-bank finance firms).
- Re-check the DipIFR examinable list and exam format against ACCA's documents for June 2027
  (the accaglobal.com site could not be reached from Claude's cloud container).
- Study reminders: a web app can't schedule notifications on iPad reliably; calendar events are the simple option.
