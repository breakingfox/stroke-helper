window.REHAB_FILL_SYLLABLES = {
  id: "fill_syllables",
  icon: "🧩",
  title: { ru: "Вставь слог", en: "Fill in the Syllable" },
  description: {
    ru: "Подберите пропущенный слог, чтобы получилось слово",
    en: "Choose the missing syllable to complete a word"
  },
  levels: {
    1: { choiceCount: 2 },
    2: { choiceCount: 3 },
    3: { choiceCount: 4 }
  },
  ru: {
    rounds: [
      { parts: ["ВО", "ДА"], missingIndex: 1, choices: [{ text: "ДА", correct: true }, { text: "НА", correct: false }, { text: "РО", correct: false }], challengeChoice: "ЛИ" },
      { parts: ["КО", "РО", "ВА"], missingIndex: 1, choices: [{ text: "РО", correct: true }, { text: "БА", correct: false }, { text: "ЛО", correct: false }], challengeChoice: "ШИ" },
      { parts: ["МА", "ШИ", "НА"], missingIndex: 1, choices: [{ text: "ШИ", correct: true }, { text: "РО", correct: false }, { text: "ЛА", correct: false }], challengeChoice: "ПУ" },
      { parts: ["СО", "БА", "КА"], missingIndex: 1, choices: [{ text: "БА", correct: true }, { text: "РО", correct: false }, { text: "ДУ", correct: false }], challengeChoice: "МИ" },
      { parts: ["РА", "ДУ", "ГА"], missingIndex: 1, choices: [{ text: "ДУ", correct: true }, { text: "БА", correct: false }, { text: "ЛО", correct: false }], challengeChoice: "ШИ" },
      { parts: ["МО", "ЛО", "КО"], missingIndex: 1, choices: [{ text: "ЛО", correct: true }, { text: "РО", correct: false }, { text: "НА", correct: false }], challengeChoice: "СА" },
      { parts: ["КАР", "ТИ", "НА"], missingIndex: 1, choices: [{ text: "ТИ", correct: true }, { text: "РО", correct: false }, { text: "БА", correct: false }], challengeChoice: "ЛУ" },
      { parts: ["СОЛН", "ЦЕ"], missingIndex: 1, choices: [{ text: "ЦЕ", correct: true }, { text: "НА", correct: false }, { text: "РО", correct: false }], challengeChoice: "КА" },
      { parts: ["КУ", "КЛА"], missingIndex: 0, choices: [{ text: "КУ", correct: true }, { text: "МА", correct: false }, { text: "РО", correct: false }], challengeChoice: "ЛИ" },
      { parts: ["ЛО", "ПА", "ТА"], missingIndex: 1, choices: [{ text: "ПА", correct: true }, { text: "РО", correct: false }, { text: "БА", correct: false }], challengeChoice: "ДУ" },
      { parts: ["ПИ", "РОГ"], missingIndex: 0, choices: [{ text: "ПИ", correct: true }, { text: "ЛО", correct: false }, { text: "НА", correct: false }], challengeChoice: "ШИ" },
      { parts: ["ПО", "МИ", "ДОР"], missingIndex: 1, choices: [{ text: "МИ", correct: true }, { text: "РО", correct: false }, { text: "ЛА", correct: false }], challengeChoice: "СУ" }
    ]
  },
  en: {
    rounds: [
      { parts: ["SUN", "SHINE"], missingIndex: 1, choices: [{ text: "SHINE", correct: true }, { text: "BOW", correct: false }, { text: "SET", correct: false }], challengeChoice: "DAY" },
      { parts: ["WIN", "DOW"], missingIndex: 0, choices: [{ text: "WIN", correct: true }, { text: "SUN", correct: false }, { text: "PEN", correct: false }], challengeChoice: "CAR" },
      { parts: ["AP", "PLE"], missingIndex: 0, choices: [{ text: "AP", correct: true }, { text: "EL", correct: false }, { text: "IN", correct: false }], challengeChoice: "UN" },
      { parts: ["MON", "KEY"], missingIndex: 1, choices: [{ text: "KEY", correct: true }, { text: "DAY", correct: false }, { text: "SET", correct: false }], challengeChoice: "BOW" },
      { parts: ["GAR", "DEN"], missingIndex: 0, choices: [{ text: "GAR", correct: true }, { text: "SUN", correct: false }, { text: "PEN", correct: false }], challengeChoice: "UM" },
      { parts: ["PIC", "TURE"], missingIndex: 0, choices: [{ text: "PIC", correct: true }, { text: "AP", correct: false }, { text: "WIN", correct: false }], challengeChoice: "MON" },
      { parts: ["RAB", "BIT"], missingIndex: 1, choices: [{ text: "BIT", correct: true }, { text: "DEN", correct: false }, { text: "KEY", correct: false }], challengeChoice: "PLE" },
      { parts: ["UM", "BREL", "LA"], missingIndex: 0, choices: [{ text: "UM", correct: true }, { text: "AP", correct: false }, { text: "GAR", correct: false }], challengeChoice: "PIC" },
      { parts: ["BA", "NA", "NA"], missingIndex: 1, choices: [{ text: "NA", correct: true }, { text: "BIT", correct: false }, { text: "TURE", correct: false }], challengeChoice: "SHINE" },
      { parts: ["PEN", "CIL"], missingIndex: 1, choices: [{ text: "CIL", correct: true }, { text: "DEN", correct: false }, { text: "PLE", correct: false }], challengeChoice: "BOW" },
      { parts: ["PA", "PER"], missingIndex: 1, choices: [{ text: "PER", correct: true }, { text: "KEY", correct: false }, { text: "SET", correct: false }], challengeChoice: "UM" },
      { parts: ["BUT", "TER", "FLY"], missingIndex: 1, choices: [{ text: "TER", correct: true }, { text: "DEN", correct: false }, { text: "BIT", correct: false }], challengeChoice: "GAR" }
    ]
  }
};
