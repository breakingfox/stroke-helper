# Project Guidelines

## Project structure

- `index.html`, `style.css`, and `app.js` contain the interface and exercise behavior.
- `tasks/` contains one editable data file per activity. See `tasks/README.md` for each file's inputs and validation rules; edit task data there instead of changing application logic.
- `tasks/index.js` assembles the syllable and letter data into the legacy bilingual word-task interface.
- `DESIGN.md` describes the visual and interaction design in plain language.
- `README.md` describes how to run the app and the manual verification checklist.
- The app is a static, offline site. Keep it usable when opened directly as `index.html`; do not introduce fetch-based data loading or external assets.

## Editing task data

- Syllable exercises use `{ word, syllables, hintIcon, audioPrompt }`. The ordered syllables must join to exactly `word`.
- Letter exercises use `{ wordMask, targetLetter, fullWord, hintIcon, deck }`. `wordMask` must contain exactly one `_`; replacing it with `targetLetter` must produce `fullWord`. Include the correct letter once in `deck` and add plausible distractors.
- Story, shopping, matching, clock, body-map, and maze inputs live in their same-named files under `tasks/`; follow the field guide in `tasks/README.md`.
- Keep words familiar and suitable for gentle reading practice. Use short, clear words before longer ones; avoid duplicates within a language and keep the Russian and English lists natural in their own language.
- Keep the existing object/property names and language keys so the app can load the data without application-code changes.

## Accessibility and interaction

- Preserve the calm, non-competitive experience: no timers, countdowns, penalties, or score pressure.
- Keep controls keyboard-operable and touch targets at least 80 × 80 px. Syllable placement must retain both tap-to-place and drag alternatives.
- Every exercise must provide a working hint at every difficulty level; do not hide or disable hints at lower levels.
- Keep shared UI translations in `app.js` and activity-specific prompts, labels, options, and settings in the activity's `tasks/<name>.js` file.
- Respect `prefers-reduced-motion`; provide accessible labels and status feedback for interactive changes.

## Validation

- Run `node --check app.js` and `node --check` for each changed file under `tasks/` after JavaScript changes.
- Check exercise data: syllables join to their word; each letter mask has one blank, resolves to its full word, and its deck contains the answer.
- Open `index.html` in a browser to verify both languages, both exercise types, incorrect and correct answers, and progression.
- Run `git diff --check` before finishing. There is no build step or package installation.
