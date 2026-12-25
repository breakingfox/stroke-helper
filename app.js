const I18N = {
  currentLang: localStorage.getItem("rehab_lang") === "en" ? "en" : "ru",
  translations: {
    ru: {
      appName: "Занятия для восстановления",
      hubTitle: "Какое занятие выберем сегодня?",
      hubIntro: "Выберите спокойное занятие. Можно заниматься в своём темпе.",
      backToMenu: "← В меню",
      listenWord: "🔊 Послушать слово",
      listenTime: "🔊 Послушать",
      nextExercise: "Дальше ➔",
      finishExercises: "К занятиям",
      syllablesInstruction: "Нажмите на слог или перетащите его в пустое окошко.",
      lettersInstruction: "Выберите букву, которой не хватает в слове.",
      syllablesSlotsLabel: "Место для слога",
      syllableTilesLabel: "Плитки со слогами",
      letterCardsLabel: "Карточки с буквами",
      moduleListLabel: "Упражнения",
      letterSlotLabel: "Место для пропущенной буквы",
      syllablesProgress: "Прогресс в упражнении со слогами",
      lettersProgress: "Прогресс в упражнении с буквами",
      progressCount: "{current} из {total}",
      correct: "Правильно! Отлично получается.",
      tryAgain: "Попробуем ещё раз. Слоги вернулись на место.",
      completedModule: "Все задания выполнены. Отличная работа!",
      audioUnavailable: "Не удалось воспроизвести звук на этом устройстве.",
      speechUnavailable: "Озвучивание недоступно в этом браузере.",
      languageSwitcher: "Сменить язык на английский",
      missingWord: "Слово с пропущенной буквой"
      ,speechCategory: "Речь и буквы"
      ,dailyCategory: "Жизнь и быт"
      ,phrasesInstruction: "Выберите слово, которое закончит фразу."
      ,fillSyllablesInstruction: "Выберите слог, которого не хватает в слове."
      ,missingSyllableLabel: "Место для пропущенного слога"
      ,listenPhrase: "🔊 Послушать"
      ,oddPrompt: "Что здесь лишнее?"
      ,levelLabel: "Уровень сложности"
      ,levelNames: ["Легкий", "Обычный", "Сложный"]
      ,muteAudio: "Выключить звук"
      ,unmuteAudio: "Включить звук"
      ,wonderful: "Отлично получилось!"
      ,clockSuccess: "Отлично получилось! 🎉"
      ,tryAnother: "Давайте попробуем другую карточку"
      ,continue: "Дальше ➔"
      ,closeFeedback: "Продолжить"
      ,activityDone: "Занятие завершено. Спасибо за внимание и старание."
      ,choiceLabel: "Вариант ответа"
      ,readStory: "🔊 Прочитать историю"
      ,hintToggle: "Показать подсказку"
      ,hideHint: "Скрыть подсказку"
      ,missingSyllableLabel: "Место для пропущенного слога"
    },
    en: {
      appName: "Rehabilitation practice",
      hubTitle: "Which exercise shall we do today?",
      hubIntro: "Choose a gentle activity. Go at your own pace.",
      backToMenu: "← Menu",
      listenWord: "🔊 Listen to the word",
      listenTime: "🔊 Listen",
      nextExercise: "Next ➔",
      finishExercises: "Back to activities",
      syllablesInstruction: "Tap a syllable or drag it into an empty space.",
      lettersInstruction: "Choose the missing letter to complete the word.",
      syllablesSlotsLabel: "Syllable slots",
      syllableTilesLabel: "Syllable tiles",
      letterCardsLabel: "Letter cards",
      moduleListLabel: "Exercises",
      letterSlotLabel: "Missing letter slot",
      syllablesProgress: "Syllable exercise progress",
      lettersProgress: "Letter exercise progress",
      progressCount: "{current} of {total}",
      correct: "That's right! Well done.",
      tryAgain: "Let's try again. The syllables are back in place.",
      completedModule: "All exercises complete. Great work!",
      audioUnavailable: "Sound could not be played on this device.",
      speechUnavailable: "Speech is not available in this browser.",
      languageSwitcher: "Switch language to Russian",
      missingWord: "Word with a missing letter"
      ,speechCategory: "Speech & Words"
      ,dailyCategory: "Everyday Life"
      ,phrasesInstruction: "Choose the word that completes the phrase."
      ,fillSyllablesInstruction: "Choose the missing syllable to complete the word."
      ,missingSyllableLabel: "Missing syllable"
      ,listenPhrase: "🔊 Listen"
      ,oddPrompt: "Which one does not belong?"
      ,levelLabel: "Difficulty level"
      ,levelNames: ["Gentle", "Standard", "Challenge"]
      ,muteAudio: "Mute audio"
      ,unmuteAudio: "Turn audio on"
      ,wonderful: "Wonderful job!"
      ,clockSuccess: "Wonderful job! 🎉"
      ,tryAnother: "Let's try another card"
      ,continue: "Next ➔"
      ,closeFeedback: "Continue"
      ,activityDone: "Activity complete. Thank you for your care and effort."
      ,choiceLabel: "Answer choice"
      ,readStory: "🔊 Read the story"
      ,hintToggle: "Show a hint"
      ,hideHint: "Hide hint"
      ,missingSyllableLabel: "Missing syllable"
    }
  }
};

const TASK_DATA = {
  ...window.REHAB_TASK_DATA,
  fill_syllables: window.REHAB_FILL_SYLLABLES,
  phrases: window.REHAB_PHRASES,
  odd_one_out: window.REHAB_ODD_ONE_OUT,
  seasons: window.REHAB_SEASONS,
  complex_text: window.REHAB_COMPLEX_TEXT
};

function validateExerciseData() {
  Object.entries(window.REHAB_EXERCISES).forEach(([language, modules]) => {
    ["syllables", "letters"].forEach((module) => {
      const exercises = modules[module];
      if (!Array.isArray(exercises) || exercises.length === 0) {
        throw new Error(`Exercise data for ${language}.${module} must be a non-empty list.`);
      }

      const words = new Set();
      exercises.forEach((exercise, index) => {
        if (words.has(exercise.word || exercise.fullWord)) {
          throw new Error(`Duplicate word in ${language}.${module} at item ${index + 1}.`);
        }
        words.add(exercise.word || exercise.fullWord);

        if (module === "syllables" && exercise.syllables.join("") !== exercise.word) {
          throw new Error(`Syllables do not form the word in ${language}.${module} at item ${index + 1}.`);
        }
        if (module === "letters") {
          const blanks = exercise.wordMask.split("_").length - 1;
          if (blanks !== 1 || exercise.wordMask.replace("_", exercise.targetLetter) !== exercise.fullWord) {
            throw new Error(`Letter mask does not form the word in ${language}.${module} at item ${index + 1}.`);
          }
          if (!exercise.deck.includes(exercise.targetLetter)) {
            throw new Error(`Correct letter is missing from the deck in ${language}.${module} at item ${index + 1}.`);
          }
        }
      });
    });
  });
}

function validateNewActivityData() {
  const levels = [1, 2, 3];
  [TASK_DATA.phrases, TASK_DATA.odd_one_out, TASK_DATA.fill_syllables].forEach((activity) => {
    levels.forEach((level) => {
      if (!activity.levels[level] || activity.levels[level].choiceCount !== level + 1) {
        throw new Error(`Activity ${activity.id} must define ${level + 1} choices for difficulty level ${level}.`);
      }
    });
  });

  ["ru", "en"].forEach((language) => {
    const phraseData = TASK_DATA.phrases[language];
    const oddData = TASK_DATA.odd_one_out[language];
    const phraseRounds = phraseData.rounds;
    const oddRounds = oddData.rounds;
    const fillData = TASK_DATA.fill_syllables[language];
    const fillRounds = fillData.rounds;
    if (phraseRounds.length < 12 || oddRounds.length < 12) {
      throw new Error(`New activity data for ${language} must contain at least 12 rounds per activity.`);
    }
    if (!Array.isArray(phraseData.challengeChoices) || phraseData.challengeChoices.length !== phraseRounds.length) {
      throw new Error(`Phrase challenge choices for ${language} must match its round count.`);
    }
    phraseRounds.forEach((round, index) => {
      if (round.choices.length !== 3 || round.choices.filter((choice) => choice.correct).length !== 1) {
        throw new Error(`Phrase round ${index + 1} for ${language} must have three base choices and one answer.`);
      }
      levels.forEach((level) => {
        const choices = getPhraseChoices(phraseData, round, index, level);
        if (choices.length !== TASK_DATA.phrases.levels[level].choiceCount || choices.some((choice) => !choice?.text || !choice.icon) || choices.filter((choice) => choice.correct).length !== 1) {
          throw new Error(`Phrase round ${index + 1} for ${language} has invalid choices at level ${level}.`);
        }
      });
    });
    oddRounds.forEach((round, index) => {
      if (round.items.length !== 4 || round.items.filter((item) => item.isOdd).length !== 1) {
        throw new Error(`Odd-one-out round ${index + 1} for ${language} must have four base items and one odd item.`);
      }
      levels.forEach((level) => {
        const items = getOddOneOutItems(round, level);
        if (items.length !== TASK_DATA.odd_one_out.levels[level].choiceCount || items.some((item) => !item?.text || !item.icon) || items.filter((item) => item.isOdd).length !== 1) {
          throw new Error(`Odd-one-out round ${index + 1} for ${language} has invalid items at level ${level}.`);
        }
      });
    });
    if (fillRounds.length < 12) {
      throw new Error(`Missing-syllable activity data for ${language} must contain at least 12 rounds.`);
    }
    fillRounds.forEach((round, index) => {
      if (!Array.isArray(round.parts) || round.parts.length < 2 || !Number.isInteger(round.missingIndex) ||
        round.missingIndex < 0 || round.missingIndex >= round.parts.length || round.choices.length !== 3 ||
        round.choices.filter((choice) => choice.correct).length !== 1) {
        throw new Error(`Missing-syllable round ${index + 1} for ${language} has an invalid word or choice set.`);
      }
      levels.forEach((level) => {
        const choices = getFillSyllableChoices(fillData, index, level);
        if (choices.length !== TASK_DATA.fill_syllables.levels[level].choiceCount ||
          choices.some((choice) => !choice?.text) || choices.filter((choice) => choice.correct).length !== 1 ||
          choices.find((choice) => choice.correct).text !== round.parts[round.missingIndex] ||
          choices.some((choice, choiceIndex) => choices.some((other, otherIndex) => choiceIndex !== otherIndex && choice.text === other.text))) {
          throw new Error(`Missing-syllable round ${index + 1} for ${language} has invalid choices at level ${level}.`);
        }
      });
    });
  });
}

// Keeps the correct answer from always being first; stable within a practice run so hints match the render.
function stableShuffle(key, items) {
  if (!practicalRun) return items;
  practicalRun.choiceOrders = practicalRun.choiceOrders || {};
  const fullKey = `${I18N.currentLang}:${key}:${items.length}`;
  if (!practicalRun.choiceOrders[fullKey]) practicalRun.choiceOrders[fullKey] = shuffledIndexes(items.length);
  return practicalRun.choiceOrders[fullKey].map((index) => items[index]);
}

function getPhraseChoices(languageData, round, roundIndex, level = difficulty) {
  const correct = round.choices.find((choice) => choice.correct);
  const distractors = round.choices.filter((choice) => !choice.correct);
  const choices = [correct, ...distractors].slice(0, TASK_DATA.phrases.levels[level].choiceCount);
  if (level === 3) choices.push(languageData.challengeChoices[roundIndex]);
  return stableShuffle(`phrase${roundIndex}`, choices);
}

function getOddOneOutItems(round, level = difficulty) {
  const count = TASK_DATA.odd_one_out.levels[level].choiceCount;
  const oddItem = round.items.find((item) => item.isOdd);
  const regularItems = round.items.filter((item) => !item.isOdd).slice(0, count - 1);
  return stableShuffle(`odd${round.items[0].text}`, [...regularItems, oddItem]);
}

function getFillSyllableChoices(languageData, roundIndex, level = difficulty) {
  const round = languageData.rounds[roundIndex];
  const correct = round.choices.find((choice) => choice.correct);
  const distractors = round.choices.filter((choice) => !choice.correct);
  const choices = [correct, ...distractors].slice(0, TASK_DATA.fill_syllables.levels[level].choiceCount);
  if (level === 3) choices.push({ text: round.challengeChoice, correct: false });
  return stableShuffle(`fill${roundIndex}`, choices);
}

function getSeasonChoices(round, level = difficulty) {
  const distractors = Array.from({ length: 12 }, (_, index) => index).filter((month) => !round.months.includes(month));
  return stableShuffle(`seasons${round.name}`, [
    ...round.months,
    ...distractors.slice(0, TASK_DATA.seasons.levels[level].choiceCount - 3)
  ]);
}

const elements = {
  hub: document.getElementById("screen-hub"),
  syllablesScreen: document.getElementById("screen-syllables"),
  lettersScreen: document.getElementById("screen-letters"),
  liveMessage: document.getElementById("live-message"),
  syllablesSlots: document.getElementById("target-slots-syllables"),
  syllableTiles: document.getElementById("syllable-tiles-syllables"),
  letterDeck: document.getElementById("letter-deck-letters"),
  wordMask: document.getElementById("word-mask-letters"),
  nextSyllables: document.getElementById("next-syllables"),
  nextLetters: document.getElementById("next-letters"),
  practicalScreen: document.getElementById("screen-practical"),
  practicalContent: document.getElementById("practical-content"),
  feedbackOverlay: document.getElementById("feedback-overlay"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackAnswer: document.getElementById("feedback-answer"),
  feedbackMessage: document.getElementById("feedback-message"),
  feedbackAction: document.getElementById("feedback-action")
};

const progress = { syllables: 0, letters: 0 };
const exerciseOrder = { syllables: [], letters: [] };
let syllableRun = null;
let letterRun = null;
let messageTimer = 0;
let audioContext = null;
let difficulty = Math.max(1, Math.min(3, Number(localStorage.getItem("rehab_level")) || 1));
let audioMuted = localStorage.getItem("rehab_muted") === "true";
let practicalRun = null;
let feedbackContinuation = null;
let feedbackReturnFocus = null;

function translations() {
  return I18N.translations[I18N.currentLang];
}

function showMessage(message) {
  elements.liveMessage.textContent = message;
  elements.liveMessage.classList.add("visible");
  window.clearTimeout(messageTimer);
  messageTimer = window.setTimeout(() => {
    elements.liveMessage.classList.remove("visible");
  }, 2800);
}

function clearHintHighlights() {
  document.querySelectorAll(".hint-highlight").forEach((item) => item.classList.remove("hint-highlight"));
}

function setInlineHint(button, targets) {
  const showing = button.dataset.showingHint !== "true";
  button.dataset.showingHint = String(showing);
  button.setAttribute("aria-expanded", String(showing));
  button.textContent = showing ? translations().hideHint : translations().hintToggle;
  clearHintHighlights();
  if (showing) targets.filter(Boolean).forEach((target) => target.classList.add("hint-highlight"));
}

function resetInlineHint(button) {
  button.dataset.showingHint = "false";
  button.setAttribute("aria-expanded", "false");
  button.textContent = translations().hintToggle;
  clearHintHighlights();
}

function updateUI() {
  const text = translations();
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = text[element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.documentElement.lang = I18N.currentLang;
  document.title = text.appName;
  document.getElementById("greeting").textContent = text.hubTitle;
  document.querySelector(".hub-intro").textContent = text.hubIntro;
  ["syllables", "fill_syllables", "letters", "story", "shopping", "matching", "clock", "body", "maze", "phrases", "odd_one_out", "seasons", "complex_text"].forEach((task) => {
    const data = TASK_DATA[task];
    const card = document.getElementById(`module-${task}`);
    const title = data.title[I18N.currentLang];
    card.querySelector(".module-icon").textContent = data.icon;
    card.querySelector(".module-card-title").textContent = title;
    card.querySelector(".module-card-description").textContent = data.description[I18N.currentLang];
    card.setAttribute("aria-label", title);
  });
  document.getElementById("back-to-menu-syllables").textContent = text.backToMenu;
  document.getElementById("back-to-menu-letters").textContent = text.backToMenu;
  document.getElementById("back-to-menu-practical").textContent = text.backToMenu;
  document.getElementById("syllables-title").textContent = TASK_DATA.syllables.title[I18N.currentLang];
  document.getElementById("letters-title").textContent = TASK_DATA.letters.title[I18N.currentLang];
  document.getElementById("listen-word-syllables").textContent = text.listenWord;
  document.getElementById("listen-word-letters").textContent = text.listenWord;
  document.getElementById("hint-syllables").textContent = document.getElementById("hint-syllables").dataset.showingHint === "true" ? text.hideHint : text.hintToggle;
  document.getElementById("hint-letters").textContent = document.getElementById("hint-letters").dataset.showingHint === "true" ? text.hideHint : text.hintToggle;
  document.getElementById("syllables-instruction").textContent = text.syllablesInstruction;
  document.getElementById("letters-instruction").textContent = text.lettersInstruction;
  document.getElementById("lang-switcher").textContent = I18N.currentLang === "ru" ? "RU | EN" : "EN | RU";
  document.getElementById("lang-switcher").setAttribute("aria-label", text.languageSwitcher);
  document.querySelectorAll(".hint-toggle[data-hint-for]").forEach((button) => {
    button.textContent = button.dataset.showingHint === "true" ? text.hideHint : text.hintToggle;
  });
  document.getElementById("module-grid").setAttribute("aria-label", text.moduleListLabel);
  elements.syllablesSlots.setAttribute("aria-label", text.syllablesSlotsLabel);
  elements.syllableTiles.setAttribute("aria-label", text.syllableTilesLabel);
  elements.letterDeck.setAttribute("aria-label", text.letterCardsLabel);
  elements.wordMask.setAttribute("aria-label", text.missingWord);
  document.getElementById("progress-indicators-syllables").setAttribute("aria-label", text.syllablesProgress);
  document.getElementById("progress-indicators-letters").setAttribute("aria-label", text.lettersProgress);
  renderProgress("syllables");
  renderProgress("letters");
  updateDifficultyControls();
  if (practicalRun) renderPractical();
  if (syllableRun) {
    document.getElementById("listen-word-syllables").onclick = () => speak(syllableRun.exercise.audioPrompt);
  }
  if (letterRun) {
    document.getElementById("listen-word-letters").onclick = () => speak(letterRun.exercise.fullWord);
  }
}

function setLanguage(lang) {
  I18N.currentLang = lang;
  localStorage.setItem("rehab_lang", lang);
  progress.syllables = 0;
  progress.letters = 0;
  exerciseOrder.syllables = shuffledIndexes(window.REHAB_EXERCISES[lang].syllables.length);
  exerciseOrder.letters = shuffledIndexes(window.REHAB_EXERCISES[lang].letters.length);
  syllableRun = null;
  letterRun = null;
  if (practicalRun) {
    practicalRun.order = shuffledIndexes(practicalItems(practicalRun.type).length);
    practicalRun.storyRound = 0;
    practicalRun.seasonsRound = 0;
    practicalRun.complexTextRound = 0;
    practicalRun.shoppingRound = 0;
    practicalRun.clockRound = 0;
    practicalRun.phrasesRound = 0;
    practicalRun.oddOneOutRound = 0;
    practicalRun.fillSyllablesRound = 0;
    practicalRun.bodyIndex = 0;
    practicalRun.mazeRound = 0;
    practicalRun.mazeProgress = 0;
    practicalRun.mazeLocked = false;
    practicalRun.phrasesComplete = false;
    practicalRun.oddOneOutComplete = false;
    practicalRun.fillSyllablesComplete = false;
    practicalRun.matched = [];
    practicalRun.selected = [];
    practicalRun.selectedWord = null;
  }
  validateExerciseData();
  updateUI();
}

function showScreen(screen) {
  [elements.hub, elements.syllablesScreen, elements.lettersScreen, elements.practicalScreen].forEach((item) => {
    item.hidden = item !== screen;
    item.classList.toggle("active", item === screen);
  });
  window.scrollTo(0, 0);
}

function renderProgress(module) {
  const container = document.getElementById(`progress-indicators-${module}`);
  const exercises = window.REHAB_EXERCISES[I18N.currentLang][module];
  const text = translations();
  const label = module === "syllables" ? text.syllablesProgress : text.lettersProgress;
  const current = Math.min(progress[module] + 1, exercises.length);
  const count = text.progressCount.replace("{current}", current).replace("{total}", exercises.length);
  container.setAttribute("aria-label", `${label}: ${count}`);
  container.replaceChildren();

  const countLabel = document.createElement("span");
  countLabel.className = "progress-count";
  countLabel.textContent = count;
  const track = document.createElement("span");
  track.className = "progress-track";
  track.setAttribute("aria-hidden", "true");
  const fill = document.createElement("span");
  fill.className = "progress-fill";
  fill.style.width = `${(current / exercises.length) * 100}%`;
  track.appendChild(fill);
  container.append(countLabel, track);
}

function updateNextButton(module) {
  const button = module === "syllables" ? elements.nextSyllables : elements.nextLetters;
  const exercises = window.REHAB_EXERCISES[I18N.currentLang][module];
  button.textContent = progress[module] === exercises.length - 1
    ? translations().finishExercises
    : translations().nextExercise;
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function shuffledIndexes(length) {
  const indexes = shuffle(Array.from({ length }, (_, index) => index));
  if (indexes.length > 1 && indexes.every((index, position) => index === position)) {
    [indexes[0], indexes[1]] = [indexes[1], indexes[0]];
  }
  return indexes;
}

function practicalItems(type) {
  if (type === "seasons") return TASK_DATA.seasons[I18N.currentLang].rounds;
  if (type === "complex_text") {
    return TASK_DATA.complex_text[I18N.currentLang].rounds.map((round) => ({
      ...round,
      text: round.paragraphs.slice(0, difficulty).join("\n\n"),
      ...round.questions[difficulty - 1]
    }));
  }
  if (type === "story") {
    const data = TASK_DATA.story[I18N.currentLang];
    return data.rounds || [data];
  }
  if (type === "shopping") return TASK_DATA.shopping.rounds;
  if (type === "matching") return TASK_DATA.matching.pairs;
  if (type === "clock") return TASK_DATA.clock.levels[difficulty].rounds;
  if (type === "body") return TASK_DATA.body.parts;
  if (type === "maze") return TASK_DATA.maze.routes;
  if (type === "phrases") return TASK_DATA.phrases[I18N.currentLang].rounds;
  if (type === "odd_one_out") return TASK_DATA.odd_one_out[I18N.currentLang].rounds;
  if (type === "fill_syllables") return TASK_DATA.fill_syllables[I18N.currentLang].rounds;
  return [];
}

function practicalItem(type, cursor) {
  const items = practicalItems(type);
  return items[practicalRun.order[cursor]];
}

function playTone(frequency, startAt, duration, peak = 0.12) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startAt);
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(peak, startAt + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration);
}

async function prepareAudio() {
  if (!audioContext) {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      throw new Error("Web Audio API is unavailable");
    }
    audioContext = new AudioContextConstructor();
  }
  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }
}

async function playSuccessSound() {
  if (audioMuted) return;
  try {
    await prepareAudio();
    const startAt = audioContext.currentTime + 0.02;
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      playTone(frequency, startAt + index * 0.14, 0.48, 0.1);
    });
  } catch (error) {
    showMessage(translations().audioUnavailable);
  }
}

async function playErrorSound() {
  if (audioMuted) return;
  try {
    await prepareAudio();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const startAt = audioContext.currentTime + 0.02;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(150, startAt);
    oscillator.frequency.exponentialRampToValueAtTime(80, startAt + 0.32);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(0.09, startAt + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.34);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + 0.35);
  } catch (error) {
    showMessage(translations().audioUnavailable);
  }
}

function speak(text, rate = 1) {
  if (audioMuted) {
    return;
  }
  if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
    showMessage(translations().speechUnavailable);
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new window.SpeechSynthesisUtterance(text);
  utterance.lang = I18N.currentLang === "ru" ? "ru-RU" : "en-US";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

function showFeedback(message, success, continuation, heading) {
  feedbackContinuation = continuation || (() => {});
  feedbackReturnFocus = document.activeElement === elements.feedbackAction ? null : document.activeElement;
  elements.feedbackTitle.textContent = heading || (success ? translations().wonderful : translations().tryAnother);
  elements.feedbackMessage.textContent = message || (success ? translations().wonderful : translations().tryAnother);
  const answer = !elements.syllablesScreen.hidden ? syllableRun?.exercise.word
    : !elements.lettersScreen.hidden ? letterRun?.exercise.fullWord
      : practicalRun?.reviewText;
  elements.feedbackAnswer.textContent = success ? answer || "" : "";
  elements.feedbackAnswer.hidden = !elements.feedbackAnswer.textContent;
  elements.feedbackAction.textContent = success ? translations().continue : translations().closeFeedback;
  elements.feedbackOverlay.hidden = false;
  elements.feedbackOverlay.classList.toggle("is-success", success);
  elements.feedbackOverlay.classList.toggle("is-guidance", !success);
  elements.feedbackAction.focus();
  if (success) {
    playSuccessSound();
  } else {
    playErrorSound();
  }
}

function closeFeedback() {
  elements.feedbackOverlay.hidden = true;
  const continuation = feedbackContinuation;
  const returnFocus = feedbackReturnFocus;
  feedbackContinuation = null;
  feedbackReturnFocus = null;
  if (continuation) {
    continuation();
  }
  if (returnFocus && returnFocus !== document.body && returnFocus.isConnected && !returnFocus.closest(".screen[hidden]")) {
    returnFocus.focus();
  } else {
    const heading = document.querySelector(".screen.active h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus();
    }
  }
}

function updateDifficultyControls() {
  document.querySelectorAll(".difficulty-control").forEach((control) => {
    const levelNames = translations().levelNames;
    control.setAttribute("aria-label", `${translations().levelLabel}: ${levelNames[difficulty - 1]}`);
    control.querySelector(".difficulty-label").textContent = levelNames[difficulty - 1];
    control.querySelectorAll("[data-level]").forEach((button) => {
      const level = Number(button.dataset.level);
      button.textContent = "★".repeat(level);
      button.setAttribute("aria-pressed", String(level === difficulty));
      button.setAttribute("aria-label", `${levelNames[level - 1]} (${level})`);
      button.classList.toggle("selected", level === difficulty);
    });
  });
  document.querySelectorAll(".mute-button").forEach((button) => {
    button.textContent = audioMuted ? "🔇" : "🔊";
    button.setAttribute("aria-label", audioMuted ? translations().unmuteAudio : translations().muteAudio);
    button.setAttribute("aria-pressed", String(audioMuted));
  });
}

function setDifficulty(level) {
  const changed = difficulty !== level;
  difficulty = level;
  localStorage.setItem("rehab_level", String(level));
  updateDifficultyControls();
  if (practicalRun && !elements.feedbackOverlay.hidden) {
    return;
  }
  if (practicalRun) {
    if (changed && ["seasons", "complex_text"].includes(practicalRun.type)) {
      startPractical(practicalRun.type);
      return;
    }
    renderPractical();
  } else if (!elements.syllablesScreen.hidden) {
    loadSyllablesExercise();
  } else if (!elements.lettersScreen.hidden) {
    loadLettersExercise();
  }
}

function startPractical(type) {
  const itemCount = practicalItems(type).length;
  practicalRun = {
    type,
    order: shuffledIndexes(itemCount),
    storyRound: 0,
    seasonsRound: 0,
    complexTextRound: 0,
    shoppingRound: 0,
    clockRound: 0,
    phrasesRound: 0,
    oddOneOutRound: 0,
    fillSyllablesRound: 0,
    phrasesComplete: false,
    oddOneOutComplete: false,
    fillSyllablesComplete: false,
    selected: [],
    matched: [],
    selectedWord: null,
    bodyIndex: 0,
    mazeRound: 0,
    mazeProgress: 0,
    mazeLocked: false
  };
  document.getElementById("practical-title").textContent = TASK_DATA[type].title[I18N.currentLang];
  showScreen(elements.practicalScreen);
  renderPractical();
}

function renderPractical() {
  if (!practicalRun) return;
  elements.practicalScreen.dataset.task = practicalRun.type;
  document.getElementById("practical-title").textContent = TASK_DATA[practicalRun.type].title[I18N.currentLang];
  const renderers = {
    story: renderStory, shopping: renderShopping, matching: renderMatching,
    clock: renderClock, body: renderBody, maze: renderMaze,
    phrases: renderPhrases, odd_one_out: renderOddOneOut, fill_syllables: renderFillSyllables,
    seasons: renderSeasons, complex_text: renderComplexText
  };
  renderers[practicalRun.type]();
  addPracticalHint();
  if (difficulty === 1) {
    const prompts = {
      story: () => practicalItem("story", practicalRun.storyRound).text,
      shopping: () => TASK_DATA.shopping.prompts[I18N.currentLang][practicalItem("shopping", practicalRun.shoppingRound)],
      matching: () => TASK_DATA.matching.prompt[I18N.currentLang],
      clock: () => TASK_DATA.clock.prompt[I18N.currentLang],
      body: () => practicalRun.bodyIndex % 2 === 1
        ? TASK_DATA.body.namePrompt[I18N.currentLang]
        : TASK_DATA.body.locatePrompt[I18N.currentLang].replace("{part}", practicalItem("body", practicalRun.bodyIndex % TASK_DATA.body.parts.length)[I18N.currentLang]),
      maze: () => TASK_DATA.maze.prompt[I18N.currentLang],
      phrases: () => practicalItem("phrases", practicalRun.phrasesRound).stem,
      odd_one_out: () => translations().oddPrompt,
      fill_syllables: () => practicalItem("fill_syllables", practicalRun.fillSyllablesRound).parts.join(""),
      seasons: () => `${practicalItem("seasons", practicalRun.seasonsRound).name}. ${TASK_DATA.seasons[I18N.currentLang].instruction}`,
      complex_text: () => practicalItem("complex_text", practicalRun.complexTextRound).text
    };
    speak(prompts[practicalRun.type](), ["story", "phrases", "complex_text"].includes(practicalRun.type) ? 0.8 : 1);
  }
}

function addPracticalHint() {
  const button = document.createElement("button");
  button.className = "hint-toggle practical-hint-toggle";
  button.type = "button";
  button.textContent = translations().hintToggle;
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    const showing = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(showing));
    button.textContent = showing ? translations().hideHint : translations().hintToggle;
    elements.practicalContent.querySelectorAll(".hint-highlight").forEach((item) => item.classList.remove("hint-highlight"));
    const type = practicalRun.type;
    let target = null;
    if (type === "seasons") {
      const round = practicalItem(type, practicalRun.seasonsRound);
      const month = round.months.find((item) => !practicalRun.selected.includes(item));
      target = elements.practicalContent.querySelector(`[data-month="${month}"]`);
    }
    if (type === "complex_text") {
      const round = practicalItem(type, practicalRun.complexTextRound);
      const choices = stableShuffle(`complex${practicalRun.complexTextRound}`, round.answers);
      target = elements.practicalContent.querySelector(`[data-text-choice="${choices.findIndex((choice) => choice.correct)}"]`);
    }
    if (type === "story") {
      const round = practicalItem("story", practicalRun.storyRound);
      const correctIndex = round.answers.findIndex((answer) => answer.correct);
      target = elements.practicalContent.querySelector(`[data-choice="${correctIndex}"]`);
    }
    if (type === "phrases") {
      const languageData = TASK_DATA.phrases[I18N.currentLang];
      const round = practicalItem("phrases", practicalRun.phrasesRound);
      const choices = getPhraseChoices(languageData, round, practicalRun.order[practicalRun.phrasesRound]);
      const correctIndex = choices.findIndex((choice) => choice.correct);
      target = elements.practicalContent.querySelector(`[data-phrase-choice="${correctIndex}"]`);
    }
    if (type === "odd_one_out") {
      const round = practicalItem("odd_one_out", practicalRun.oddOneOutRound);
      const items = getOddOneOutItems(round);
      const correctIndex = items.findIndex((item) => item.isOdd);
      target = elements.practicalContent.querySelector(`[data-odd-choice="${correctIndex}"]`);
    }
    if (type === "fill_syllables") {
      const languageData = TASK_DATA.fill_syllables[I18N.currentLang];
      const roundIndex = practicalRun.order[practicalRun.fillSyllablesRound];
      const choices = getFillSyllableChoices(languageData, roundIndex);
      const correctIndex = choices.findIndex((choice) => choice.correct);
      target = elements.practicalContent.querySelector(`[data-fill-syllable-choice="${correctIndex}"]`);
    }
    if (type === "shopping") {
      const scenario = practicalItem("shopping", practicalRun.shoppingRound);
      const taskData = TASK_DATA.shopping[scenario];
      target = Array.from(elements.practicalContent.querySelectorAll("[data-item]")).find((item) => {
        return taskData.find((entry) => entry.key === item.dataset.item)?.target;
      });
    }
    if (type === "matching") {
      const pair = practicalRun.order.map((index) => TASK_DATA.matching.pairs[index]).find((item) => !practicalRun.matched.includes(item.key));
      if (pair) target = elements.practicalContent.querySelector(`[data-word="${pair.key}"]`);
    }
    if (type === "clock") {
      const rounds = TASK_DATA.clock.levels[difficulty].rounds;
      const round = rounds[practicalRun.order[practicalRun.clockRound]];
      target = elements.practicalContent.querySelector(`[data-time="${round.target}"]`);
    }
    if (type === "body") {
      if (practicalRun.bodyIndex % 2 === 1) target = elements.practicalContent.querySelector(".body-hotspot.target");
      else {
        const part = practicalItem("body", practicalRun.bodyIndex % TASK_DATA.body.parts.length).key;
        target = elements.practicalContent.querySelector(`[data-part="${part}"]`);
      }
    }
    if (type === "maze") target = elements.practicalContent.querySelector(".maze-canvas");
    if (showing && target) target.classList.add("hint-highlight");
    if (type === "matching") {
      const pair = practicalRun.order.map((index) => TASK_DATA.matching.pairs[index]).find((item) => !practicalRun.matched.includes(item.key));
      const icon = pair && elements.practicalContent.querySelector(`[data-icon="${pair.key}"]`);
      if (showing && icon) icon.classList.add("hint-highlight");
    }
  });
  elements.practicalContent.appendChild(button);
}

function activityComplete() {
  showFeedback(translations().activityDone, true, () => {
    practicalRun = null;
    showScreen(elements.hub);
  });
}

function renderPhrases() {
  const text = translations();
  const taskData = TASK_DATA.phrases[I18N.currentLang];
  const round = practicalItem("phrases", practicalRun.phrasesRound);
  const choices = getPhraseChoices(taskData, round, practicalRun.order[practicalRun.phrasesRound]);
  practicalRun.reviewText = round.fullPhrase;
  elements.practicalContent.innerHTML = `<button class="secondary-button listen-button phrase-listen" type="button">${text.listenPhrase}</button><p class="instruction phrase-instruction">${text.phrasesInstruction}</p><p class="activity-question phrase-stem" id="phrase-stem">${round.stem}</p><div class="choice-grid phrase-choice-grid">${choices.map((choice, index) => `<button class="activity-choice tactile-choice phrase-choice" type="button" data-phrase-choice="${index}" aria-label="${text.choiceLabel}: ${choice.text}"><span aria-hidden="true">${choice.icon}</span>${choice.text}</button>`).join("")}</div><button class="next-button activity-next" type="button" hidden>${text.nextExercise}</button>`;
  elements.practicalContent.querySelector(".phrase-listen").addEventListener("click", () => speak(round.stem, 0.8));
  const nextButton = elements.practicalContent.querySelector(".activity-next");
  nextButton.addEventListener("click", () => {
    practicalRun.phrasesRound += 1;
    practicalRun.phrasesComplete = false;
    if (practicalRun.phrasesRound < practicalRun.order.length) renderPractical();
    else activityComplete();
  });
  if (practicalRun.phrasesComplete) {
    const stem = elements.practicalContent.querySelector("#phrase-stem");
    stem.textContent = round.fullPhrase;
    stem.classList.add("phrase-complete");
    elements.practicalContent.querySelectorAll("[data-phrase-choice]").forEach((item, index) => {
      item.disabled = true;
      if (choices[index].correct) item.classList.add("phrase-choice-correct");
    });
    nextButton.hidden = false;
  }
  elements.practicalContent.querySelectorAll("[data-phrase-choice]").forEach((button) => button.addEventListener("click", () => {
    if (practicalRun.phrasesComplete) return;
    const choice = choices[Number(button.dataset.phraseChoice)];
    if (!choice.correct) {
      button.classList.add("card-return");
      showFeedback(text.tryAnother, false);
      return;
    }
    practicalRun.phrasesComplete = true;
    elements.practicalContent.querySelector("#phrase-stem").textContent = round.fullPhrase;
    elements.practicalContent.querySelector("#phrase-stem").classList.add("phrase-complete");
    button.classList.add("phrase-choice-correct");
    elements.practicalContent.querySelectorAll("[data-phrase-choice]").forEach((item) => { item.disabled = true; });
    nextButton.hidden = false;
    speak(round.fullPhrase, 0.8);
    showFeedback(text.correct, true, () => nextButton.focus());
    feedbackReturnFocus = nextButton;
  }));
}

function renderOddOneOut() {
  const text = translations();
  const taskData = TASK_DATA.odd_one_out[I18N.currentLang];
  const round = practicalItem("odd_one_out", practicalRun.oddOneOutRound);
  const items = getOddOneOutItems(round);
  practicalRun.reviewText = round.items.find((item) => item.isOdd).text;
  elements.practicalContent.innerHTML = `<p class="activity-question odd-prompt">${text.oddPrompt}</p><div class="choice-grid odd-choice-grid">${items.map((item, index) => `<button class="activity-choice tactile-choice odd-choice" type="button" data-odd-choice="${index}" aria-label="${item.text}"><span aria-hidden="true">${item.icon}</span>${item.text}</button>`).join("")}</div><p class="odd-explanation" aria-live="polite" hidden></p><button class="next-button activity-next" type="button" hidden>${text.nextExercise}</button>`;
  const nextButton = elements.practicalContent.querySelector(".activity-next");
  nextButton.addEventListener("click", () => {
    practicalRun.oddOneOutRound += 1;
    practicalRun.oddOneOutComplete = false;
    if (practicalRun.oddOneOutRound < practicalRun.order.length) renderPractical();
    else activityComplete();
  });
  if (practicalRun.oddOneOutComplete) {
    const correctIndex = items.findIndex((item) => item.isOdd);
    elements.practicalContent.querySelectorAll("[data-odd-choice]").forEach((item) => {
      item.disabled = true;
      if (Number(item.dataset.oddChoice) === correctIndex) item.classList.add("odd-choice-correct");
    });
    const explanation = elements.practicalContent.querySelector(".odd-explanation");
    explanation.textContent = round.explanation;
    explanation.hidden = false;
    nextButton.hidden = false;
  }
  elements.practicalContent.querySelectorAll("[data-odd-choice]").forEach((button) => button.addEventListener("click", () => {
    if (practicalRun.oddOneOutComplete) return;
    const item = items[Number(button.dataset.oddChoice)];
    speak(item.text);
    if (!item.isOdd) {
      button.classList.add("card-return");
      showFeedback(text.tryAnother, false);
      return;
    }
    practicalRun.oddOneOutComplete = true;
    button.classList.add("odd-choice-correct");
    elements.practicalContent.querySelectorAll("[data-odd-choice]").forEach((choice) => { choice.disabled = true; });
    const explanation = elements.practicalContent.querySelector(".odd-explanation");
    explanation.textContent = round.explanation;
    explanation.hidden = false;
    nextButton.hidden = false;
    showFeedback(text.correct, true, () => nextButton.focus());
    feedbackReturnFocus = nextButton;
  }));
}

function renderFillSyllables() {
  const text = translations();
  const taskData = TASK_DATA.fill_syllables[I18N.currentLang];
  const roundIndex = practicalRun.order[practicalRun.fillSyllablesRound];
  const round = practicalItem("fill_syllables", practicalRun.fillSyllablesRound);
  const choices = getFillSyllableChoices(taskData, roundIndex);
  practicalRun.reviewText = round.parts.join("");
  const maskedWordLabel = round.parts.map((part, index) => index === round.missingIndex ? text.missingSyllableLabel : part).join(" ");
  const parts = round.parts.map((part, index) => index === round.missingIndex
    ? `<span class="fill-syllable-slot" aria-label="${text.missingSyllableLabel}">___</span>`
    : `<span>${part}</span>`).join('<span class="fill-syllable-separator" aria-hidden="true">·</span>');
  elements.practicalContent.innerHTML = `<p class="instruction fill-syllables-instruction">${text.fillSyllablesInstruction}</p><p class="fill-syllable-word" aria-label="${maskedWordLabel}">${parts}</p><div class="choice-grid fill-syllable-choice-grid">${choices.map((choice, index) => `<button class="activity-choice tactile-choice fill-syllable-choice" type="button" data-fill-syllable-choice="${index}" aria-label="${text.choiceLabel}: ${choice.text}">${choice.text}</button>`).join("")}</div><button class="next-button activity-next" type="button" hidden>${text.nextExercise}</button>`;
  const nextButton = elements.practicalContent.querySelector(".activity-next");
  nextButton.addEventListener("click", () => {
    practicalRun.fillSyllablesRound += 1;
    practicalRun.fillSyllablesComplete = false;
    if (practicalRun.fillSyllablesRound < practicalRun.order.length) renderPractical();
    else activityComplete();
  });
  if (practicalRun.fillSyllablesComplete) {
    const slot = elements.practicalContent.querySelector(".fill-syllable-slot");
    slot.textContent = round.parts[round.missingIndex];
    slot.setAttribute("aria-label", round.parts[round.missingIndex]);
    elements.practicalContent.querySelector(".fill-syllable-word").setAttribute("aria-label", round.parts.join(" "));
    slot.classList.add("fill-syllable-complete");
    elements.practicalContent.querySelectorAll("[data-fill-syllable-choice]").forEach((button, index) => {
      button.disabled = true;
      if (choices[index].correct) button.classList.add("phrase-choice-correct");
    });
    nextButton.hidden = false;
  }
  elements.practicalContent.querySelectorAll("[data-fill-syllable-choice]").forEach((button) => button.addEventListener("click", () => {
    if (practicalRun.fillSyllablesComplete) return;
    const choice = choices[Number(button.dataset.fillSyllableChoice)];
    if (!choice.correct) {
      button.classList.add("card-return");
      showFeedback(text.tryAnother, false);
      return;
    }
    practicalRun.fillSyllablesComplete = true;
    const slot = elements.practicalContent.querySelector(".fill-syllable-slot");
    slot.textContent = choice.text;
    slot.setAttribute("aria-label", choice.text);
    slot.classList.add("fill-syllable-complete");
    elements.practicalContent.querySelector(".fill-syllable-word").setAttribute("aria-label", round.parts.join(" "));
    button.classList.add("phrase-choice-correct");
    elements.practicalContent.querySelectorAll("[data-fill-syllable-choice]").forEach((item) => { item.disabled = true; });
    nextButton.hidden = false;
    speak(round.parts.join(""));
    showFeedback(text.correct, true, () => nextButton.focus());
    feedbackReturnFocus = nextButton;
  }));
}

function renderSeasons() {
  const data = TASK_DATA.seasons[I18N.currentLang];
  const round = practicalItem("seasons", practicalRun.seasonsRound);
  const months = getSeasonChoices(round);
  practicalRun.reviewText = `${round.name}: ${round.months.map((month) => data.months[month]).join(", ")}`;
  elements.practicalContent.innerHTML = `<button class="secondary-button listen-button season-listen" type="button">${data.listen}</button><p class="instruction">${data.instruction}</p><p class="activity-question"><span aria-hidden="true">${round.icon}</span> ${round.name}</p><div class="choice-grid season-choices">${months.map((month) => `<button class="activity-choice tactile-choice" type="button" data-month="${month}" aria-pressed="${practicalRun.selected.includes(month)}">${data.months[month]}</button>`).join("")}</div><p class="selection-status" role="status">${data.selected.replace("{count}", practicalRun.selected.length)}</p>`;
  elements.practicalContent.querySelector(".season-listen").addEventListener("click", () => speak(`${round.name}. ${data.instruction}`, 0.8));
  elements.practicalContent.querySelectorAll("[data-month]").forEach((button) => button.addEventListener("click", () => {
    const month = Number(button.dataset.month);
    if (practicalRun.selected.includes(month)) return;
    if (!round.months.includes(month)) {
      showFeedback(translations().tryAnother, false);
      return;
    }
    practicalRun.selected.push(month);
    clearHintHighlights();
    button.setAttribute("aria-pressed", "true");
    elements.practicalContent.querySelector(".selection-status").textContent = data.selected.replace("{count}", practicalRun.selected.length);
    speak(data.months[month]);
    if (practicalRun.selected.length === 3) {
      showFeedback(translations().correct, true, () => {
        practicalRun.seasonsRound += 1;
        practicalRun.selected = [];
        if (practicalRun.seasonsRound < practicalRun.order.length) renderPractical();
        else {
          practicalRun = null;
          showScreen(elements.hub);
        }
      });
    }
  }));
}

function renderComplexText() {
  const data = TASK_DATA.complex_text[I18N.currentLang];
  const round = practicalItem("complex_text", practicalRun.complexTextRound);
  const choices = stableShuffle(`complex${practicalRun.complexTextRound}`, round.answers);
  window.scrollTo(0, 0);
  practicalRun.reviewText = round.answers.find((answer) => answer.correct).text;
  elements.practicalContent.innerHTML = `<button class="secondary-button listen-button text-listen" type="button">${data.listen}</button><p class="text-meta">${round.genre} · ${data.wordCount.replace("{count}", TASK_DATA.complex_text.levels[difficulty].wordCount)}</p><h2 class="text-title">${round.title}</h2><div class="story-text complex-text">${round.text.split("\n\n").map((paragraph) => `<p>${paragraph}</p>`).join("")}</div><p class="activity-question">${round.question}</p><div class="choice-grid text-choices">${choices.map((answer, index) => `<button class="activity-choice tactile-choice" type="button" data-text-choice="${index}">${answer.text}</button>`).join("")}</div>`;
  elements.practicalContent.querySelector(".text-listen").addEventListener("click", () => speak(`${round.text}\n${round.question}`, 0.8));
  elements.practicalContent.querySelectorAll("[data-text-choice]").forEach((button) => button.addEventListener("click", () => {
    if (!choices[Number(button.dataset.textChoice)].correct) {
      showFeedback(translations().tryAnother, false);
      return;
    }
    showFeedback(round.explanation, true, () => {
      practicalRun.complexTextRound += 1;
      if (practicalRun.complexTextRound < practicalRun.order.length) renderPractical();
      else {
        practicalRun = null;
        showScreen(elements.hub);
      }
    });
  }));
}

function renderStory() {
  const text = translations();
  const taskData = practicalItem("story", practicalRun.storyRound);
  practicalRun.reviewText = taskData.answers.find((answer) => answer.correct).text;
  if (!taskData.shuffled) {
    taskData.answers = shuffledIndexes(taskData.answers.length).map((index) => taskData.answers[index]);
    taskData.shuffled = true;
  }
  elements.practicalContent.innerHTML = `<button class="secondary-button story-read" type="button">${text.readStory}</button><p class="instruction story-text">${taskData.text}</p><p class="activity-question">${taskData.question}</p><div class="choice-grid">${taskData.answers.map((answer, index) => `<button class="activity-choice" type="button" data-choice="${index}" aria-label="${text.choiceLabel}: ${answer.text}"><span aria-hidden="true">${answer.icon}</span>${answer.text}</button>`).join("")}</div>`;
  elements.practicalContent.querySelector(".story-read").addEventListener("click", () => speak(taskData.text, 0.8));
  elements.practicalContent.querySelectorAll("[data-choice]").forEach((button) => button.addEventListener("click", () => {
    if (taskData.answers[Number(button.dataset.choice)].correct) {
      practicalRun.storyRound += 1;
      if (practicalRun.storyRound < practicalRun.order.length) {
        showFeedback(text.correct, true, renderPractical);
      } else activityComplete();
    }
    else showFeedback(text.tryAnother, false);
  }));
}

function renderShopping() {
  const text = translations();
  const taskData = TASK_DATA.shopping;
  const scenario = practicalItem("shopping", practicalRun.shoppingRound);
  const items = taskData[scenario];
  const visibleItems = items.slice(0, difficulty === 1 ? 3 : difficulty === 2 ? 4 : 6);
  practicalRun.reviewText = visibleItems.filter((item) => item.target).map((item) => item.name[I18N.currentLang]).join(", ");
  const prompt = taskData.prompts[I18N.currentLang][scenario];
  const basketLabel = taskData.prompts[I18N.currentLang].basket;
  elements.practicalContent.innerHTML = `<p class="activity-question">${prompt}</p><div class="shelf-grid">${visibleItems.map((item) => `<button type="button" class="activity-choice shelf-item" data-item="${item.key}" aria-label="${item.name[I18N.currentLang]}"><span aria-hidden="true">${item.icon}</span>${item.name[I18N.currentLang]}</button>`).join("")}</div><section class="basket" aria-label="${basketLabel}"><h2>${basketLabel} <span aria-hidden="true">🧺</span></h2><div class="basket-items" aria-live="polite"></div></section>`;
  elements.practicalContent.querySelectorAll("[data-item]").forEach((button) => button.addEventListener("click", () => {
    const item = items.find((entry) => entry.key === button.dataset.item);
    const belongs = item.target;
    if (!belongs) {
      showFeedback(text.tryAnother, false);
      return;
    }
    if (practicalRun.selected.includes(item.key)) return;
    practicalRun.selected.push(item.key);
    button.disabled = true;
    elements.practicalContent.querySelector(".basket-items").insertAdjacentHTML("beforeend", `<span class="basket-item" aria-label="${item.name[I18N.currentLang]}">${item.icon}</span>`);
    const expected = visibleItems.filter((entry) => entry.target).length;
    if (practicalRun.selected.length === expected) {
      if (practicalRun.shoppingRound + 1 < practicalRun.order.length) {
        showFeedback(text.wonderful, true, () => {
          practicalRun.shoppingRound += 1;
          practicalRun.selected = [];
          renderPractical();
        });
      } else activityComplete();
    }
  }));
}

function renderMatching() {
  const text = translations();
  const taskData = TASK_DATA.matching;
  const count = difficulty === 1 ? 3 : difficulty === 2 ? 4 : 6;
  const orderedPairs = practicalRun.order.map((index) => taskData.pairs[index]);
  const remainingPairs = orderedPairs.filter((pair) => !practicalRun.matched.includes(pair.key));
  const pairs = remainingPairs.slice(0, count);
  elements.practicalContent.innerHTML = `<p class="instruction">${taskData.prompt[I18N.currentLang]}</p><div class="match-board"><svg class="match-lines" aria-hidden="true"></svg><div class="match-column match-words">${pairs.map((pair) => `<button class="match-choice" type="button" data-word="${pair.key}">${pair[I18N.currentLang]}</button>`).join("")}</div><div class="match-column match-icons">${shuffle(pairs).map((pair) => `<button class="match-choice match-icon" type="button" data-icon="${pair.key}" aria-label="${pair[I18N.currentLang]}: ${pair.icon}">${pair.icon}</button>`).join("")}</div></div>`;
  const drawLines = () => {
    const board = elements.practicalContent.querySelector(".match-board");
    const svg = board.querySelector(".match-lines");
    const bounds = board.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${bounds.width} ${bounds.height}`);
    svg.replaceChildren();
    practicalRun.matched.filter((key) => pairs.some((pair) => pair.key === key)).forEach((key) => {
      const left = board.querySelector(`[data-word="${key}"]`).getBoundingClientRect();
      const right = board.querySelector(`[data-icon="${key}"]`).getBoundingClientRect();
      const x1 = left.right - bounds.left;
      const y1 = left.top + left.height / 2 - bounds.top;
      const x2 = right.left - bounds.left;
      const y2 = right.top + right.height / 2 - bounds.top;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", `M ${x1} ${y1} C ${x1 + 40} ${y1}, ${x2 - 40} ${y2}, ${x2} ${y2}`);
      path.setAttribute("class", "match-line");
      svg.appendChild(path);
    });
  };
  elements.practicalContent.querySelectorAll("[data-word]").forEach((button) => button.addEventListener("click", () => {
    practicalRun.selectedWord = button.dataset.word;
    elements.practicalContent.querySelectorAll("[data-word]").forEach((item) => item.classList.toggle("selected", item === button));
  }));
  elements.practicalContent.querySelectorAll("[data-icon]").forEach((button) => button.addEventListener("click", () => {
    const selected = practicalRun.selectedWord;
    if (!selected) return;
    if (selected !== button.dataset.icon) {
      practicalRun.selectedWord = null;
      elements.practicalContent.querySelectorAll("[data-word]").forEach((item) => item.classList.remove("selected"));
      showFeedback(text.tryAnother, false);
      return;
    }
    practicalRun.matched.push(selected);
    practicalRun.selectedWord = null;
    const pair = pairs.find((item) => item.key === selected);
    practicalRun.reviewText = pair[I18N.currentLang];
    speak(pair[I18N.currentLang]);
    elements.practicalContent.querySelector(`[data-word="${selected}"]`).classList.add("matched");
    button.classList.add("matched");
    drawLines();
    if (practicalRun.matched.length === taskData.pairs.length) activityComplete();
    else {
      const roundComplete = pairs.every((item) => practicalRun.matched.includes(item.key));
      showFeedback(text.wonderful, true, roundComplete ? renderPractical : undefined);
    }
  }));
}

function renderClock() {
  const text = translations();
  const taskData = TASK_DATA.clock;
  const rounds = taskData.levels[difficulty].rounds;
  const round = rounds[practicalRun.order[practicalRun.clockRound]];
  practicalRun.reviewText = `${round.target} — ${round.spoken[I18N.currentLang]}`;
  const [hour, minute] = round.target.split(":").map(Number);
  const hourAngle = (hour % 12) * 30 + minute * 0.5;
  const minuteAngle = minute * 6;
  const clockFaceLabel = I18N.currentLang === "ru" ? "Циферблат аналоговых часов" : "Analog clock face";
  elements.practicalContent.innerHTML = `<button class="secondary-button listen-time" type="button">${text.listenTime}</button><p class="instruction">${taskData.prompt[I18N.currentLang]}</p><div class="clock-stage"><div class="clock-face" role="img" aria-label="${clockFaceLabel}"><span class="clock-number n12">12</span><span class="clock-number n1">1</span><span class="clock-number n2">2</span><span class="clock-number n3">3</span><span class="clock-number n4">4</span><span class="clock-number n5">5</span><span class="clock-number n6">6</span><span class="clock-number n7">7</span><span class="clock-number n8">8</span><span class="clock-number n9">9</span><span class="clock-number n10">10</span><span class="clock-number n11">11</span><span class="clock-hand hour-hand" style="--angle:${hourAngle}deg"></span><span class="clock-hand minute-hand" style="--angle:${minuteAngle}deg"></span><span class="clock-pin"></span></div></div><div class="choice-grid clock-choices">${round.choices.map((time) => `<button class="activity-choice time-choice" type="button" data-time="${time}" aria-label="${time}">${time}</button>`).join("")}</div>`;
  elements.practicalContent.querySelector(".listen-time").addEventListener("click", () => speak(round.spoken[I18N.currentLang], 0.8));
  elements.practicalContent.querySelectorAll("[data-time]").forEach((button) => button.addEventListener("click", () => {
    if (button.dataset.time === round.target) {
      practicalRun.clockRound += 1;
      const continueClock = () => {
        if (practicalRun.clockRound < rounds.length) renderPractical();
        else {
          practicalRun = null;
          showScreen(elements.hub);
        }
      };
      showFeedback(text.correct, true, continueClock, text.clockSuccess);
    } else showFeedback(text.tryAnother, false);
  }));
}

function renderBody() {
  const taskData = TASK_DATA.body;
  const parts = practicalRun.order.map((index) => taskData.parts[index]);
  const index = practicalRun.bodyIndex % parts.length;
  practicalRun.reviewText = parts[index][I18N.currentLang];
  const partKeys = parts.map((part) => part.key);
  const namingMode = index % 2 === 1;
  const prompt = namingMode ? taskData.namePrompt[I18N.currentLang] : taskData.locatePrompt[I18N.currentLang].replace("{part}", parts[index][I18N.currentLang]);
  const hotspots = partKeys.map((part, partIndex) => `<button class="body-hotspot ${part}${namingMode && partIndex === index ? " target" : ""}" ${namingMode ? "tabindex=\"-1\" aria-hidden=\"true\"" : `data-part="${part}" aria-label="${parts[partIndex][I18N.currentLang]}"`}></button>`).join("");
  const choices = namingMode
    ? shuffle([index, ...parts.map((_, partIndex) => partIndex).filter((partIndex) => partIndex !== index).slice(0, 2)]).map((partIndex) => `<button class="activity-choice" type="button" data-body-name="${partKeys[partIndex]}" aria-label="${parts[partIndex][I18N.currentLang]}">${parts[partIndex][I18N.currentLang]}</button>`).join("")
    : "";
  elements.practicalContent.innerHTML = `<p class="activity-question">${prompt}</p><div class="body-map" role="group" aria-label="${taskData.title[I18N.currentLang]}"><div class="body-head"></div><div class="body-torso"></div>${hotspots}<div class="body-leg left"></div><div class="body-leg right"></div></div>${namingMode ? `<div class="choice-grid body-name-choices">${choices}</div>` : ""}`;
  const answer = (part) => {
    if (part !== partKeys[index]) {
      showFeedback(translations().tryAnother, false);
      return;
    }
    practicalRun.bodyIndex += 1;
    if (practicalRun.bodyIndex >= (difficulty === 1 ? taskData.roundsAtGentleLevel : taskData.roundsAtOtherLevels)) activityComplete();
    else showFeedback(translations().wonderful, true, () => {
      renderBody();
      addPracticalHint();
      if (difficulty === 1) {
        const nextPrompt = practicalRun.bodyIndex % 2 === 1
          ? taskData.namePrompt[I18N.currentLang]
          : taskData.locatePrompt[I18N.currentLang].replace("{part}", parts[practicalRun.bodyIndex % parts.length][I18N.currentLang]);
        speak(nextPrompt);
      }
    });
  };
  elements.practicalContent.querySelectorAll("[data-part]").forEach((button) => button.addEventListener("click", () => answer(button.dataset.part)));
  elements.practicalContent.querySelectorAll("[data-body-name]").forEach((button) => button.addEventListener("click", () => answer(button.dataset.bodyName)));
}

function mazePoint(progressValue, width, height, route) {
  const taskData = TASK_DATA.maze;
  return { x: taskData.pathMargin + (width - taskData.pathMargin * 2) * progressValue, y: height / 2 + Math.sin(progressValue * Math.PI * 2 * route.cycles) * height * route.waveHeight };
}

function renderMaze() {
  const taskData = TASK_DATA.maze;
  const route = practicalItem("maze", practicalRun.mazeRound);
  practicalRun.reviewText = route.name[I18N.currentLang];
  const prompt = taskData.prompt[I18N.currentLang];
  elements.practicalContent.innerHTML = `<p class="instruction">${prompt}</p><p class="maze-route-name">${route.name[I18N.currentLang]}</p><div class="maze-labels"><span>${taskData.startLabel[I18N.currentLang]}</span><span>${taskData.finishLabel[I18N.currentLang]}</span></div><canvas class="maze-canvas" width="${taskData.canvasWidth}" height="${taskData.canvasHeight}" tabindex="0" role="application" aria-label="${prompt}: ${route.name[I18N.currentLang]}"></canvas><p class="maze-help" aria-live="polite">${prompt}</p>`;
  const canvas = elements.practicalContent.querySelector("canvas");
  const context = canvas.getContext("2d");
  const finishRoute = () => {
    if (practicalRun.mazeLocked) return;
    practicalRun.mazeLocked = true;
    if (practicalRun.mazeRound + 1 < practicalRun.order.length) {
      showFeedback(translations().wonderful, true, () => {
        practicalRun.mazeRound += 1;
        practicalRun.mazeProgress = 0;
        practicalRun.mazeLocked = false;
        renderPractical();
      });
    } else activityComplete();
  };
  const draw = () => {
    const width = canvas.width;
    const height = canvas.height;
    context.clearRect(0, 0, width, height);
    context.beginPath();
    for (let index = 0; index <= 100; index += 1) {
      const point = mazePoint(index / 100, width, height, route);
      if (index === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.lineCap = "round";
    context.lineJoin = "round";
    context.strokeStyle = "#d8c9a8";
    context.lineWidth = taskData.roadWidth;
    context.stroke();
    context.strokeStyle = "#fffaf0";
    context.lineWidth = taskData.innerRoadWidth;
    context.stroke();
    const token = mazePoint(practicalRun.mazeProgress, width, height, route);
    context.beginPath();
    context.arc(token.x, token.y, taskData.tokenRadius, 0, Math.PI * 2);
    context.fillStyle = "#3b7a57";
    context.fill();
    context.beginPath();
    context.arc(token.x, token.y, 8, 0, Math.PI * 2);
    context.fillStyle = "#fff";
    context.fill();
  };
  const position = (event) => ({ x: event.offsetX * canvas.width / canvas.clientWidth, y: event.offsetY * canvas.height / canvas.clientHeight });
  canvas.addEventListener("pointerdown", (event) => {
    if (practicalRun.mazeLocked) return;
    const point = position(event);
    const token = mazePoint(practicalRun.mazeProgress, canvas.width, canvas.height, route);
    if (Math.hypot(point.x - token.x, point.y - token.y) < taskData.pickupRadius) {
      canvas.dataset.dragging = "true";
      canvas.setPointerCapture(event.pointerId);
    }
  });
  canvas.addEventListener("pointermove", (event) => {
    if (canvas.dataset.dragging !== "true" || practicalRun.mazeLocked) return;
    const point = position(event);
    let closest = practicalRun.mazeProgress;
    let distance = Infinity;
    for (let sample = Math.max(0, practicalRun.mazeProgress - 0.04); sample <= Math.min(1, practicalRun.mazeProgress + 0.12); sample += 0.002) {
      const pathPoint = mazePoint(sample, canvas.width, canvas.height, route);
      const nextDistance = Math.hypot(point.x - pathPoint.x, point.y - pathPoint.y);
      if (nextDistance < distance) { distance = nextDistance; closest = sample; }
    }
    if (distance < taskData.pathTolerance) practicalRun.mazeProgress = Math.max(practicalRun.mazeProgress, closest);
    draw();
    if (practicalRun.mazeProgress >= 0.98) finishRoute();
  });
  canvas.addEventListener("pointerup", () => { canvas.dataset.dragging = "false"; });
  canvas.addEventListener("pointercancel", () => { canvas.dataset.dragging = "false"; });
  canvas.addEventListener("keydown", (event) => {
    if (practicalRun.mazeLocked || !["ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
    event.preventDefault();
    practicalRun.mazeProgress = Math.min(1, practicalRun.mazeProgress + taskData.keyboardStep);
    draw();
    if (practicalRun.mazeProgress >= 0.98) finishRoute();
  });
  draw();
}

function startSyllables() {
  progress.syllables = 0;
  exerciseOrder.syllables = shuffledIndexes(window.REHAB_EXERCISES[I18N.currentLang].syllables.length);
  showScreen(elements.syllablesScreen);
  loadSyllablesExercise();
}

function loadSyllablesExercise() {
  const exercises = window.REHAB_EXERCISES[I18N.currentLang].syllables;
  if (progress.syllables >= exercises.length) {
    showScreen(elements.hub);
    showMessage(translations().completedModule);
    return;
  }

  const exercise = exercises[exerciseOrder.syllables[progress.syllables]];
  const run = { exercise, placements: Array(exercise.syllables.length).fill(null), tiles: [], locked: false };
  syllableRun = run;
  resetInlineHint(document.getElementById("hint-syllables"));
  document.getElementById("hint-icon-syllables").textContent = exercise.hintIcon;
  elements.nextSyllables.hidden = true;
  updateNextButton("syllables");
  elements.syllablesSlots.replaceChildren();
  elements.syllableTiles.replaceChildren();
  renderProgress("syllables");

  exercise.syllables.forEach((syllable, slotIndex) => {
    const slot = document.createElement("button");
    slot.className = "slot";
    slot.type = "button";
    slot.setAttribute("aria-label", `${translations().syllablesSlotsLabel} ${slotIndex + 1}`);
    slot.addEventListener("click", () => removeSyllable(slotIndex, run));
    slot.addEventListener("dragover", (event) => event.preventDefault());
    slot.addEventListener("drop", (event) => {
      event.preventDefault();
      const tileIndex = Number(event.dataTransfer.getData("text/plain"));
      placeSyllable(tileIndex, slotIndex, run);
    });
    elements.syllablesSlots.appendChild(slot);
  });

  const choiceCount = Math.max(exercise.syllables.length, difficulty === 1 ? 3 : difficulty === 2 ? 4 : 6);
  const otherSyllables = window.REHAB_EXERCISES[I18N.currentLang].syllables
    .flatMap((item) => item.syllables)
    .filter((syllable) => !exercise.syllables.includes(syllable));
  const syllableChoices = [...exercise.syllables];
  while (syllableChoices.length < choiceCount && otherSyllables.length) {
    const [distractor] = otherSyllables.splice(Math.floor(Math.random() * otherSyllables.length), 1);
    syllableChoices.push(distractor);
  }
  shuffle(syllableChoices).forEach((syllable, tileIndex) => {
    const tile = document.createElement("button");
    tile.className = "tile";
    tile.type = "button";
    tile.textContent = syllable;
    tile.dataset.tileIndex = String(tileIndex);
    tile.draggable = true;
    tile.setAttribute("aria-label", syllable);
    tile.addEventListener("click", () => {
      if (tile.skipNextClick) {
        tile.skipNextClick = false;
        return;
      }
      const emptySlot = run.placements.indexOf(null);
      if (emptySlot !== -1) {
        placeSyllable(tileIndex, emptySlot, run);
      }
    });
    tile.addEventListener("dragstart", (event) => {
      event.dataTransfer.setData("text/plain", String(tileIndex));
      event.dataTransfer.effectAllowed = "move";
    });
    tile.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") {
        tile.setPointerCapture(event.pointerId);
      }
    });
    tile.addEventListener("pointerup", (event) => {
      if (event.pointerType !== "touch") {
        return;
      }
      const target = document.elementFromPoint(event.clientX, event.clientY);
      const slot = target && target.closest(".slot");
      const slotIndex = slot ? Array.prototype.indexOf.call(elements.syllablesSlots.children, slot) : -1;
      if (slotIndex !== -1 && run.placements[slotIndex] === null) {
        tile.skipNextClick = true;
        window.setTimeout(() => {
          tile.skipNextClick = false;
        }, 0);
        placeSyllable(tileIndex, slotIndex, run);
      }
    });
    run.tiles.push(tile);
    elements.syllableTiles.appendChild(tile);
  });

  document.getElementById("listen-word-syllables").onclick = () => speak(exercise.audioPrompt);
  if (difficulty === 1) speak(exercise.audioPrompt);
}

function placeSyllable(tileIndex, slotIndex, run) {
  if (run !== syllableRun || run.locked || run.placements[slotIndex] !== null || run.placements.includes(tileIndex)) {
    return;
  }
  resetInlineHint(document.getElementById("hint-syllables"));
  run.placements[slotIndex] = tileIndex;
  run.tiles[tileIndex].hidden = true;
  run.tiles[tileIndex].setAttribute("aria-hidden", "true");
  speak(run.tiles[tileIndex].textContent);
  const slot = elements.syllablesSlots.children[slotIndex];
  slot.textContent = run.tiles[tileIndex].textContent;
  slot.classList.add("filled");
  slot.setAttribute("aria-label", `${translations().syllablesSlotsLabel} ${slotIndex + 1}: ${run.tiles[tileIndex].textContent}`);

  if (run.placements.every((placement) => placement !== null)) {
    const answer = run.placements.map((index) => run.tiles[index].textContent).join("");
    if (answer === run.exercise.word) {
      completeSyllables(run);
    } else {
      resetIncorrectSyllables(run);
    }
  }
}

function removeSyllable(slotIndex, run) {
  if (run !== syllableRun || run.locked || run.placements[slotIndex] === null) {
    return;
  }
  const tileIndex = run.placements[slotIndex];
  run.placements[slotIndex] = null;
  run.tiles[tileIndex].hidden = false;
  run.tiles[tileIndex].removeAttribute("aria-hidden");
  const slot = elements.syllablesSlots.children[slotIndex];
  slot.textContent = "";
  slot.classList.remove("filled");
  slot.setAttribute("aria-label", `${translations().syllablesSlotsLabel} ${slotIndex + 1}`);
}

function completeSyllables(run) {
  run.locked = true;
  Array.from(elements.syllablesSlots.children).forEach((slot) => slot.classList.add("correct"));
  elements.nextSyllables.hidden = false;
  speak(run.exercise.audioPrompt);
  playSuccessSound();
  showFeedback(translations().correct, true, () => advance("syllables"));
}

function resetIncorrectSyllables(run) {
  run.locked = true;
  showFeedback(translations().tryAnother, false);
  playErrorSound();
  window.setTimeout(() => {
    if (run !== syllableRun) {
      return;
    }
    run.placements.fill(null);
    run.locked = false;
    run.tiles.forEach((tile) => {
      tile.hidden = false;
      tile.removeAttribute("aria-hidden");
    });
    Array.from(elements.syllablesSlots.children).forEach((slot, index) => {
      slot.textContent = "";
      slot.classList.remove("filled", "correct");
      slot.setAttribute("aria-label", `${translations().syllablesSlotsLabel} ${index + 1}`);
    });
  }, 420);
}

function startLetters() {
  progress.letters = 0;
  exerciseOrder.letters = shuffledIndexes(window.REHAB_EXERCISES[I18N.currentLang].letters.length);
  showScreen(elements.lettersScreen);
  loadLettersExercise();
}

function loadLettersExercise() {
  const exercises = window.REHAB_EXERCISES[I18N.currentLang].letters;
  if (progress.letters >= exercises.length) {
    showScreen(elements.hub);
    showMessage(translations().completedModule);
    return;
  }

  const exercise = exercises[exerciseOrder.letters[progress.letters]];
  letterRun = { exercise, complete: false };
  resetInlineHint(document.getElementById("hint-letters"));
  document.getElementById("hint-icon-letters").textContent = exercise.hintIcon;
  elements.nextLetters.hidden = true;
  updateNextButton("letters");
  elements.wordMask.replaceChildren();
  elements.letterDeck.replaceChildren();
  renderProgress("letters");

  const missingIndex = exercise.wordMask.indexOf("_");
  const before = exercise.wordMask.slice(0, missingIndex);
  const after = exercise.wordMask.slice(missingIndex + 1);
  if (before) {
    const prefix = document.createElement("span");
    prefix.textContent = before;
    elements.wordMask.appendChild(prefix);
  }
  const slot = document.createElement("button");
  slot.className = "letter-slot";
  slot.type = "button";
  slot.setAttribute("aria-label", translations().letterSlotLabel);
  elements.wordMask.appendChild(slot);
  if (after) {
    const suffix = document.createElement("span");
    suffix.textContent = after;
    elements.wordMask.appendChild(suffix);
  }

  const distractors = exercise.deck.filter((letter) => letter !== exercise.targetLetter);
  const challengeLetters = I18N.currentLang === "ru" ? ["Е", "И", "А", "О", "У", "М"] : ["A", "E", "I", "O", "U", "T"];
  const deck = difficulty === 1
    ? [exercise.targetLetter, distractors[0]]
    : difficulty === 2
      ? exercise.deck
      : [exercise.targetLetter, ...shuffle([...new Set([...distractors, ...challengeLetters])].filter((letter) => letter !== exercise.targetLetter)).slice(0, 5)];
  shuffle(deck).forEach((letter) => {
    const card = document.createElement("button");
    card.className = "letter-card";
    card.type = "button";
    card.textContent = letter;
    card.setAttribute("aria-label", letter);
    card.addEventListener("click", () => chooseLetter(letter, card, slot, letterRun));
    elements.letterDeck.appendChild(card);
  });

  document.getElementById("listen-word-letters").onclick = () => speak(exercise.fullWord);
  if (difficulty === 1) speak(exercise.fullWord);
}

function chooseLetter(letter, card, slot, run) {
  if (run !== letterRun || run.complete) {
    return;
  }
  if (letter !== run.exercise.targetLetter) {
    resetInlineHint(document.getElementById("hint-letters"));
    showFeedback(translations().tryAnother, false);
    return;
  }

  resetInlineHint(document.getElementById("hint-letters"));
  run.complete = true;
  slot.textContent = letter;
  slot.classList.add("correct", "card-pop");
  slot.setAttribute("aria-label", `${translations().letterSlotLabel}: ${letter}`);
  Array.from(elements.letterDeck.children).forEach((item) => {
    item.disabled = true;
  });
  elements.nextLetters.hidden = false;
  speak(run.exercise.fullWord);
  playSuccessSound();
  showFeedback(translations().correct, true, () => advance("letters"));
}

function advance(module) {
  progress[module] += 1;
  renderProgress(module);
  if (module === "syllables") {
    loadSyllablesExercise();
  } else {
    loadLettersExercise();
  }
}

document.getElementById("lang-switcher").addEventListener("click", () => {
  setLanguage(I18N.currentLang === "ru" ? "en" : "ru");
});
document.getElementById("module-syllables").addEventListener("click", startSyllables);
document.getElementById("module-fill_syllables").addEventListener("click", () => startPractical("fill_syllables"));
document.getElementById("module-letters").addEventListener("click", startLetters);
document.getElementById("module-story").addEventListener("click", () => startPractical("story"));
document.getElementById("module-seasons").addEventListener("click", () => startPractical("seasons"));
document.getElementById("module-complex_text").addEventListener("click", () => startPractical("complex_text"));
document.getElementById("module-shopping").addEventListener("click", () => startPractical("shopping"));
document.getElementById("module-matching").addEventListener("click", () => startPractical("matching"));
document.getElementById("module-clock").addEventListener("click", () => startPractical("clock"));
document.getElementById("module-body").addEventListener("click", () => startPractical("body"));
document.getElementById("module-maze").addEventListener("click", () => startPractical("maze"));
document.getElementById("module-phrases").addEventListener("click", () => startPractical("phrases"));
document.getElementById("module-odd_one_out").addEventListener("click", () => startPractical("odd_one_out"));
document.getElementById("back-to-menu-syllables").addEventListener("click", () => showScreen(elements.hub));
document.getElementById("back-to-menu-letters").addEventListener("click", () => showScreen(elements.hub));
document.getElementById("back-to-menu-practical").addEventListener("click", () => {
  practicalRun = null;
  showScreen(elements.hub);
});
elements.nextSyllables.addEventListener("click", () => advance("syllables"));
elements.nextLetters.addEventListener("click", () => advance("letters"));
elements.feedbackAction.addEventListener("click", closeFeedback);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !elements.feedbackOverlay.hidden) closeFeedback();
  if (event.key === "Tab" && !elements.feedbackOverlay.hidden) {
    event.preventDefault();
    elements.feedbackAction.focus();
  }
});
document.querySelectorAll(".difficulty-control [data-level]").forEach((button) => {
  button.addEventListener("click", () => setDifficulty(Number(button.dataset.level)));
});
document.querySelectorAll(".mute-button").forEach((button) => {
  button.addEventListener("click", () => {
    audioMuted = !audioMuted;
    localStorage.setItem("rehab_muted", String(audioMuted));
    if (audioMuted && "speechSynthesis" in window) window.speechSynthesis.cancel();
    updateDifficultyControls();
  });
});
document.querySelectorAll(".hint-toggle[data-hint-for]").forEach((button) => {
  button.addEventListener("click", () => {
    const hint = document.getElementById(button.dataset.hintFor);
    const showing = button.dataset.showingHint !== "true";
    button.dataset.showingHint = String(showing);
    hint.hidden = !showing;
    button.textContent = showing ? translations().hideHint : translations().hintToggle;
  });
});
document.getElementById("hint-syllables").addEventListener("click", (event) => {
  const run = syllableRun;
  if (!run) return;
  const button = event.currentTarget;
  const slotIndex = run.placements.findIndex((placement) => placement === null);
  const tileIndex = slotIndex === -1 ? -1 : run.tiles.findIndex((tile, index) =>
    tile.textContent === run.exercise.syllables[slotIndex] && !run.placements.includes(index));
  setInlineHint(button, [
    tileIndex === -1 ? null : run.tiles[tileIndex],
    slotIndex === -1 ? null : elements.syllablesSlots.children[slotIndex]
  ]);
});
document.getElementById("hint-letters").addEventListener("click", (event) => {
  const run = letterRun;
  if (!run) return;
  const button = event.currentTarget;
  const target = Array.from(elements.letterDeck.children).find((card) => card.textContent === run.exercise.targetLetter);
  setInlineHint(button, [target]);
});
document.getElementById("back-to-menu-syllables").textContent = translations().backToMenu;
document.getElementById("back-to-menu-letters").textContent = translations().backToMenu;
document.getElementById("back-to-menu-practical").textContent = translations().backToMenu;

validateNewActivityData();
updateUI();
