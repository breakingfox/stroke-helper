// Run with: node tests/activities.cjs (no packages required).
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const context = vm.createContext({ window: {} });
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const [, file] of html.matchAll(/<script src="(tasks\/[^\"]+)"/g)) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
}
const seasons = context.window.REHAB_SEASONS;
const texts = context.window.REHAB_COMPLEX_TEXT;
for (const language of ["ru", "en"]) {
  const data = seasons[language];
  assert.equal(data.months.length, 12);
  assert.equal(new Set(data.months).size, 12);
  assert.equal(data.rounds.length, 4);
  const months = data.rounds.flatMap((round) => {
    assert.equal(round.months.length, 3);
    assert.equal(new Set(round.months).size, 3);
    return round.months;
  });
  assert.equal([...months].sort((a, b) => a - b).join(","), "0,1,2,3,4,5,6,7,8,9,10,11");
  assert.equal(data.rounds[0].months.join(","), "11,0,1");
  assert.equal(data.rounds[1].months.join(","), "2,3,4");
  assert.equal(data.rounds[2].months.join(","), "5,6,7");
  assert.equal(data.rounds[3].months.join(","), "8,9,10");
  assert.equal(texts[language].rounds.length, 3);
  assert.equal(new Set(texts[language].rounds.map((round) => round.genre)).size, 3);
  for (const round of texts[language].rounds) {
    for (const level of [1, 2, 3]) {
      const text = round.paragraphs.slice(0, level).join("\n\n");
      assert.equal(text.trim().split(/\s+/u).length, texts.levels[level].wordCount, `${language}: ${round.title}, level ${level}`);
      const question = round.questions[level - 1];
      assert.ok(question.question && question.explanation);
      assert.equal(question.answers.length, 4);
      assert.equal(question.answers.filter((answer) => answer.correct).length, 1);
      assert.equal(new Set(question.answers.map((answer) => answer.text)).size, 4);
    }
  }
  for (const exercise of context.window.REHAB_EXERCISES[language].syllables) {
    assert.equal(exercise.syllables.join(""), exercise.word);
  }
  for (const exercise of context.window.REHAB_EXERCISES[language].letters) {
    assert.equal(exercise.wordMask.split("_").length, 2);
    assert.equal(exercise.wordMask.replace("_", exercise.targetLetter), exercise.fullWord);
    assert.equal(exercise.deck.filter((letter) => letter === exercise.targetLetter).length, 1);
  }
}
assert.equal([1, 2, 3].map((level) => seasons.levels[level].choiceCount).join(","), "6,9,12");
console.log("Activity data OK: both languages, all levels, 100/200/400 words and word banks.");
