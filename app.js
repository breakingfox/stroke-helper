const I18N = {
  currentLang: localStorage.getItem('rehab_lang') || 'ru',
  translations: {
    ru: {
      hubTitle: "Какое занятие выберем сегодня?",
      backToMenu: "← В меню",
      listenWord: "🔊 Послушать слово",
      nextExercise: "Дальше ➔",
      syllablesModuleTitle: "Собери слово из слогов",
      syllablesModuleDesc: "Тренируем чтение, слоговую структуру и речь",
      lettersModuleTitle: "Колода букв",
      lettersModuleDesc: "Тренируем зрительное внимание и дополнение слов",
      speechLangCode: "ru-RU"
    },
    en: {
      hubTitle: "Which exercise shall we do today?",
      backToMenu: "← To Menu",
      listenWord: "🔊 Listen to word",
      nextExercise: "Next ➔",
      syllablesModuleTitle: "Assemble Word from Syllables",
      syllablesModuleDesc: "Practice reading, syllable flow, and speech",
      lettersModuleTitle: "Letter Deck",
      lettersModuleDesc: "Practice visual attention and word completion",
      speechLangCode: "en-US"
    }
  },
  exercises: {
    ru: {
      syllables: [
        { id: "s1", word: "МОЛОКО", syllables: ["МО", "ЛО", "КО"], hintIcon: "🥛", audioPrompt: "Молоко" },
        { id: "s2", word: "СОБАКА", syllables: ["СО", "БА", "КА"], hintIcon: "🐶", audioPrompt: "Собака" },
        { id: "s3", word: "МАШИНА", syllables: ["МА", "ШИ", "НА"], hintIcon: "🚗", audioPrompt: "Машина" }
      ],
      letters: [
        { id: "l1", wordMask: "К_Т", targetLetter: "О", fullWord: "КОТ", hintIcon: "🐱", deck: ["А", "О", "У", "И"] },
        { id: "l2", wordMask: "ДО_", targetLetter: "М", fullWord: "ДОМ", hintIcon: "🏠", deck: ["Н", "М", "Т", "К"] },
        { id: "l3", wordMask: "Р_КА", targetLetter: "У", fullWord: "РУКА", hintIcon: "🖐", deck: ["Ы", "О", "У", "А"] }
      ]
    },
    en: {
      syllables: [
        { id: "s1", word: "WATER", syllables: ["WA", "TER"], hintIcon: "💧", audioPrompt: "Water" },
        { id: "s2", word: "BANANA", syllables: ["BA", "NA", "NA"], hintIcon: "🍌", audioPrompt: "Banana" },
        { id: "s3", word: "GARDEN", syllables: ["GAR", "DEN"], hintIcon: "🌻", audioPrompt: "Garden" }
      ],
      letters: [
        { id: "l1", wordMask: "C_T", targetLetter: "A", fullWord: "CAT", hintIcon: "🐱", deck: ["E", "A", "O", "I"] },
        { id: "l2", wordMask: "SU_", targetLetter: "N", fullWord: "SUN", hintIcon: "☀️", deck: ["M", "N", "T", "L"] }
      ]
    }
  }
};

function setLanguage(lang) {
  I18N.currentLang = lang;
  localStorage.setItem('rehab_lang', lang);
  updateUI();
}

function updateUI() {
  const translations = I18N.translations[I18N.currentLang];
  document.getElementById('greeting').textContent = translations.hubTitle;
  document.getElementById('back-to-menu-syllables').textContent = translations.backToMenu;
  document.getElementById('listen-word-syllables').textContent = translations.listenWord;
  document.getElementById('syllables-title').textContent = translations.syllablesModuleTitle;
  document.getElementById('module-syllables h2').textContent = translations.syllablesModuleTitle;
  document.getElementById('module-syllables p').textContent = translations.syllablesModuleDesc;
  document.getElementById('module-letters h2').textContent = translations.lettersModuleTitle;
  document.getElementById('module-letters p').textContent = translations.lettersModuleDesc;
  document.getElementById('back-to-menu-letters').textContent = translations.backToMenu;
  document.getElementById('next-exercise').textContent = translations.nextExercise;
}

function playSuccessSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(262, audioContext.currentTime); // C5
  oscillator.frequency.setValueAtTime(330, audioContext.currentTime + 0.5); // E5
  oscillator.frequency.setValueAtTime(392, audioContext.currentTime + 1); // G5
  oscillator.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 1.5);
}

function playErrorSound() {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(150, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(80, audioContext.currentTime + 0.5);
  oscillator.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.5);
}

document.getElementById('lang-switcher').addEventListener('click', () => {
  setLanguage(I18N.currentLang === 'ru' ? 'en' : 'ru');
});

document.getElementById('module-syllables').addEventListener('click', () => {
  document.getElementById('screen-hub').classList.remove('active');
  document.getElementById('screen-syllables').classList.add('active');
  loadSyllablesExercise();
});

document.getElementById('module-letters').addEventListener('click', () => {
  document.getElementById('screen-hub').classList.remove('active');
  document.getElementById('screen-letters').classList.add('active');
  loadLettersExercise();
});

document.getElementById('back-to-menu-syllables').addEventListener('click', () => {
  document.getElementById('screen-syllables').classList.remove('active');
  document.getElementById('screen-hub').classList.add('active');
});

document.getElementById('back-to-menu-letters').addEventListener('click', () => {
  document.getElementById('screen-letters').classList.remove('active');
  document.getElementById('screen-hub').classList.add('active');
});

function loadSyllablesExercise() {
  const exercise = I18N.exercises[I18N.currentLang].syllables[0];
  document.getElementById('hint-icon-syllables').innerHTML = `<img src="${exercise.hintIcon}" alt="Подсказка">`;
  document.getElementById('listen-word-syllables').addEventListener('click', () => {
    const utterance = new SpeechSynthesisUtterance(exercise.audioPrompt);
    utterance.lang = I18N.translations[I18N.currentLang].speechLangCode;
    window.speechSynthesis.speak(utterance);
  });

  const targetSlots = document.getElementById('target-slots-syllables');
  targetSlots.innerHTML = '';
  exercise.syllables.forEach(() => {
    const slot = document.createElement('div');
    slot.className = 'slot';
    targetSlots.appendChild(slot);
  });

  const syllableTiles = document.getElementById('syllable-tiles-syllables');
  syllableTiles.innerHTML = '';
  exercise.syllables.forEach(syllable => {
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.textContent = syllable;
    tile.addEventListener('click', () => {
      const utterance = new SpeechSynthesisUtterance(syllable);
      utterance.lang = I18N.translations[I18N.currentLang].speechLangCode;
      window.speechSynthesis.speak(utterance);
      // Logic to place tile into target slot
    });
    syllableTiles.appendChild(tile);
  });
}

function loadLettersExercise() {
  const exercise = I18N.exercises[I18N.currentLang].letters[0];
  document.getElementById('word-mask-text').textContent = exercise.wordMask;
  document.getElementById('word-mask-letters').innerHTML = `<span id="word-mask-text">${exercise.wordMask}</span><img src="${exercise.hintIcon}" alt="Подсказка">`;

  const letterDeck = document.getElementById('letter-deck-letters');
  letterDeck.innerHTML = '';
  exercise.deck.forEach(letter => {
    const card = document.createElement('div');
    card.className = 'card';
    card.textContent = letter;
    card.addEventListener('click', () => {
      // Logic to place card into missing slot
    });
    letterDeck.appendChild(card);
  });
}

updateUI();
