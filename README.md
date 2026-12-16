# IFRS Course

A free study app for IFRS and the ACCA DipIFR exam. It runs on an iPad, a phone or a computer, works offline,
and keeps your progress private on your own device.

## Open the app

**https://saifallam99.github.io/IFRS-Course/**

<img src="docs/qr.png" alt="QR code for the app address" width="180">

Scan the code with your phone's camera, or tap the link.

## Install it (about 30 seconds)

| Device | Steps |
|---|---|
| **iPad or iPhone** | Open the link in **Safari** → tap the **Share** button → **Add to Home Screen** → **Add** |
| **Android** | Open the link in **Chrome** → tap **⋮** → **Add to Home screen** (or **Install app**) |
| **Computer** | Open the link in **Chrome** or **Edge** → click the install icon at the right of the address bar (or just bookmark it) |

Open it once while you're online. After that it works without internet. When a new version is published,
an **Update** button appears at the bottom of the screen: tap it.

## What's inside

- **49 lessons**, one for each standard, in 9 modules: short screens, diagrams, check-yourself questions,
  a worked example and a quiz
- **Standards library**: search any standard by number, name or topic and read it in full, with
  122 worked cases and journal entries showing how each standard is applied
- **Practice**: flashcards with spaced repetition, a list of your mistakes, and a glossary
- **Exam**: timed mock exams, 62 written questions with model answers, long group-accounting questions with
  step-by-step workings, and an exam guide
- **Your tools**: study plan, daily goal, streaks, highlights, notes, bookmarks and search

## Your data stays on your device

Your progress, notes and highlights are saved only in the app on your own device. Nothing is uploaded and
nobody else can see it. Removing the app (or clearing the browser's website data) deletes your progress, so use
**Settings → Save backup file** now and then. The same file moves your progress to another device
(**Settings → Restore from file**).

## Please note

This is an independent study aid. It is not affiliated with or endorsed by the IFRS Foundation or ACCA, and it doesn't
replace the official standards. The DipIFR tags follow ACCA's examinable documents; check ACCA's current list for
your exam session, and check the official texts before relying on the notes for real reporting.

Found a mistake? Open an issue on this repository (**Issues → New issue**).

## For developers

Plain HTML and JavaScript with no build step for the app itself. See `docs/HANDOVER.md`. Run
`node course-src/buildcourse.js` after content changes and `node scripts/stamp.mjs` before every publish.
