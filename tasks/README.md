# Editable Task Inputs

Each activity has its own plain JavaScript data file. Edit the values in the matching file; leave `app.js` and `index.html` alone for normal content changes. Every task file owns its localized hub title and description and its icon. Keep both `ru` and `en` values where both languages are provided. The app loads these files from `index.html` in this order; `index.js` assembles the two word banks for the app.

- `syllables.js`: word, syllable tiles, picture cue, and spoken word. The syllables must join to exactly the word.
- `letters.js`: masked word, correct letter, full word, picture cue, and letter cards. The mask must contain one `_`, and filling it must produce the full word.
- `story.js`: story text, comprehension question, answer text, answer picture, and the `correct` flag. Keep three answer objects per language.
- `shopping.js`: vegetable and first-aid item lists, each item's key, icon, bilingual name, and `target` flag; edit the prompts and basket labels in `prompts`.
- `matching.js`: instruction and word/icon pairs. Keep keys unique and provide both `ru` and `en` labels.
- `clock.js`: instruction and each level's target time and three displayed choices. The target time must be one of the choices.
- `body.js`: screen title, both prompts, body-part keys and bilingual labels, and number of rounds.
- `maze.js`: prompt and endpoint labels, canvas dimensions, road width, token size, pickup tolerance, path tolerance, and keyboard step.
- `index.js`: loader only. It connects the Russian and English syllable and letter arrays to the existing word-task API.

The scripts attach data to `window.REHAB_TASK_DATA`; no fetch or server is used, so the project continues to work by opening `index.html` directly. After editing, run `node --check tasks/<file>.js` and open the affected activity in both languages.
