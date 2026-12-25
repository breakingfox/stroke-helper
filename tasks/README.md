# Adding Task Examples

Each task has a separate JavaScript data file. Add examples to the matching file; do not edit `app.js` or `index.html` for ordinary content changes. Data is loaded locally from `index.html`; no server or fetch is required.

Every file also owns its hub `title`, `description`, and `icon`. Keep Russian and English text under the existing `ru` and `en` keys.

When a learner enters an activity, shuffle that activity's exercise order for the new session. Keep the shuffled order stable while progressing through the session; do not reshuffle on every render or answer. Answer positions are also shuffled (stably per run), so the correct answer need not be listed first.

Extra Russian content lives in `ru_extra_words.js`, `ru_extra_phrases.js` and `ru_extra_story.js`. They append compact rows to the base arrays and must load after the base files (and before `index.js`). Minimum round count per activity is 12; languages may differ.

## Current Example Counts

- Syllable words: 216 Russian, 60 English.
- Missing-letter words: 208 Russian, 70 English.
- Missing-syllable fill-in: 68 Russian, 12 English.
- Reading stories: 48 Russian, 1 English.
- Longer texts: 3 genres in each language, each with 100/200/400-word versions and a question per level.
- Seasons: 4 seasons and 12 months in each language; choose all 3 matching months from 6/9/12 options.
- Sentence completion: 62 Russian, 12 English.
- Odd one out: 40 Russian, 12 English.
- Shopping: 5 categories, with 6 items in each category.
- Word-symbol matching: 15 bilingual pairs.
- Clock match: 6 examples at each of 3 difficulty levels.
- Body map: 8 body parts; 3 gentle rounds and 8 rounds at the other levels.
- Finger maze: 5 route shapes.

## Syllables: `syllables.js`

Add a record to the correct language array:

```js
{
  "word": "СЕМЬЯ",
  "syllables": ["СЕМЬ", "Я"],
  "hintIcon": "👨‍👩‍👧",
  "audioPrompt": "Семья"
}
```

The syllables must join exactly to `word`, in order. Keep words familiar and spell the answer in the same case as its syllables.

## Missing Letters: `letters.js`

```js
{
  "wordMask": "СЕМ_Я",
  "targetLetter": "Ь",
  "fullWord": "СЕМЬЯ",
  "hintIcon": "👨‍👩‍👧",
  "deck": ["Е", "Ь", "Я", "И"]
}
```

Use exactly one `_`. Replacing it with `targetLetter` must produce `fullWord`; include the answer once in the deck and use plausible distractors.

## Fill in a Syllable: `fill_syllables.js`

Each language contains 12 rounds. `parts` lists the word's syllables in order; `missingIndex` identifies the syllable to fill. Each round provides three base choices and one extra challenge distractor. The activity's three levels display 2, 3, or 4 choices.

```js
{
  parts: ["КО", "РО", "ВА"],
  missingIndex: 1,
  choices: [
    { text: "РО", correct: true },
    { text: "БА", correct: false },
    { text: "ЛО", correct: false }
  ],
  challengeChoice: "ШИ"
}
```

The single correct choice must exactly match `parts[missingIndex]`. Use natural syllable breaks and familiar words in both languages.

## Reading Stories: `story.js`

Russian stories are stored in `ru.rounds`. Add one object per short story:

```js
{
  "text": "Петя надел куртку и взял зонт. На улице начинался дождь.",
  "question": "Что Петя взял с собой?",
  "answers": [
    { "text": "Зонт", "icon": "☂️", "correct": true },
    { "text": "Мяч", "icon": "⚽", "correct": false },
    { "text": "Чашку", "icon": "☕", "correct": false }
  ]
}
```

Use two brief sentences and exactly three picture answers, with exactly one `correct: true`. English currently uses one `en` story object; it can be converted to the same `rounds` array when more English stories are added.

## Longer Texts: `complex_text.js`

`window.REHAB_COMPLEX_TEXT` owns localized `listen` and `wordCount` labels and three genres under `ru.rounds` and `en.rounds`: a story, information and a letter with instructions. Each round has `title`, `genre`, three `paragraphs` and three `questions`. The paragraphs contain exactly 100, 100 and 200 whitespace-separated words: levels join the first one, two or three paragraphs for totals of 100, 200 and 400 words. Titles and questions are excluded from the count.

Each level's question has `question`, four distinct answer strings (the first is correct), and `explanation`. The data file converts strings to `{ text, correct }` objects; the renderer shuffles them once per round. Ask about facts at the first level, causes or connections at the second, and conclusions at the third. Ensure each answer follows from the sections visible at that level. Changing difficulty restarts the activity at the selected text length.

## Seasons: `seasons.js`

`window.REHAB_SEASONS` owns bilingual labels, a January-to-December `months` array and four `rounds` per language. Each round has `name`, `icon`, and three zero-based month indexes in seasonal order. Use the Northern Hemisphere calendar: winter `[11, 0, 1]`, spring `[2, 3, 4]`, summer `[5, 6, 7]`, autumn `[8, 9, 10]`.

All three matching months appear at every level. `levels` sets 6, 9 or 12 total choices. Correct selections remain checked; incorrect selections open guidance and allow a retry. Success opens only after three distinct correct months, repeats the season and all its months, and advances on the dialog button. A hint highlights a correct month that has not yet been selected.

Run `node tests/activities.cjs` to check both new data files at every level, exact text lengths and the existing word banks without installing packages.

## Sentence Completion: `phrases.js`

Each language contains 12 rounds with a stem, its completed phrase, and three base pictured choices. The activity defines three difficulty levels: gentle shows 2 choices, standard shows 3, and challenge shows 4. Add this top-level setting to the activity:

```js
levels: {
  1: { choiceCount: 2 },
  2: { choiceCount: 3 },
  3: { choiceCount: 4 }
}
```

Each round's `challengeChoices` entry provides the additional localized option for challenge level; its array index must match the corresponding round.

```js
{
  "stem": "Утром я чищу...",
  "fullPhrase": "Утром я чищу зубы",
  "choices": [
    { "text": "ЗУБЫ", "icon": "🪥", "correct": true },
    { "text": "БОТИНКИ", "icon": "👞", "correct": false },
    { "text": "СТОЛ", "icon": "🪑", "correct": false }
  ]
}
```

Provide exactly three base choices and one correct answer, plus one unambiguous `challengeChoices` distractor per round. Keep the completion natural in that language; speech prompts are read slowly. The renderer retains the correct choice at every level and increases the choice count with difficulty.

## Odd One Out: `odd_one_out.js`

Each language contains 12 rounds with four pictured items and a short explanation:

```js
{
  "items": [
    { "text": "ЯБЛОКО", "icon": "🍎", "isOdd": false },
    { "text": "БАНАН", "icon": "🍌", "isOdd": false },
    { "text": "ГРУША", "icon": "🍐", "isOdd": false },
    { "text": "СТУЛ", "icon": "🪑", "isOdd": true }
  ],
  "explanation": "Стул — это мебель, а остальное — фрукты"
}
```

Provide exactly four items, exactly one `isOdd: true`, and a clear bilingual explanation. Use the same top-level `levels` count configuration as the phrase activity. Gentle level shows the odd item and one category item, standard shows the odd item and two category items, and challenge shows all four. The category relationship should be familiar and unambiguous.

## Shopping and First Aid: `shopping.js`

Add a category name to `rounds`, its bilingual prompt to `prompts`, and six objects in an array named for that category:

```js
rounds: ["fruit"],
prompts: {
  ru: { fruit: "Выберите только фрукты", basket: "Корзина" },
  en: { fruit: "Choose only fruit", basket: "Basket" }
},
fruit: [
  { "key": "pear", "icon": "🍐", "name": { "ru": "Груша", "en": "Pear" }, "target": true },
  { "key": "bread", "icon": "🍞", "name": { "ru": "Хлеб", "en": "Bread" }, "target": false }
]
```

The example is abbreviated; provide six items in each category. Use unique keys within the category and mark the correct category membership with `target`.

## Word and Symbol: `matching.js`

```js
{ "key": "bus", "ru": "АВТОБУС", "en": "BUS", "icon": "🚌" }
```

Add objects to `pairs`. Keys must be unique; both language labels and one recognizable icon are required. The app serves the pairs in groups of 3, 4, or 6 according to difficulty.

## Clock Match: `clock.js`

Each level contains a `rounds` array:

```js
{
  "target": "03:00",
  "spoken": { "ru": "Три часа", "en": "Three o'clock" },
  "choices": ["03:00", "06:00", "09:00"]
}
```

Keep exactly three choices and include `target` in the list. Level 1 uses exact hours, level 2 half-hours, and level 3 quarter-hours. Provide both spoken phrases; the interface reads them slowly.

## Body Map: `body.js`

```js
{ "key": "hand", "ru": "Кисть", "en": "Hand" }
```

Add to `parts`. Current hotspot layout supports `head`, `arm`, `leg`, `shoulder`, `hand`, `foot`, `eye`, and `chest`. Adding a new key requires adding its hotspot position in `style.css`. Gentle sessions use `roundsAtGentleLevel`; standard and challenge sessions use `roundsAtOtherLevels`.

## Finger Maze: `maze.js`

```js
{ "name": { "ru": "Две волны", "en": "Two waves" }, "cycles": 2, "waveHeight": 0.14 }
```

Add routes to `routes`. `cycles` controls how many bends the path makes; `waveHeight` controls their height. Keep the path inside the canvas and use a `waveHeight` no greater than `0.25` so the road remains reachable.

## Loader and Checks

`index.js` only assembles the Russian and English word banks. Do not add task content there. After editing a data file, run:

```powershell
node --check tasks/<name>.js
```

For word banks, also verify syllables join their word and each letter mask has one blank that resolves to its answer. For each new story, check three answers and one correct choice; for each clock round, check three choices including its target.
