window.REHAB_PHRASES = {
  id: "phrases",
  icon: "🗣️",
  title: { ru: "Закончи фразу", en: "Finish the Phrase" },
  description: {
    ru: "Тренировка речевой памяти и автоматических фраз",
    en: "Practice automated speech flow and familiar expressions"
  },
  levels: {
    1: { choiceCount: 2 },
    2: { choiceCount: 3 },
    3: { choiceCount: 4 }
  },
  ru: {
    rounds: [
      {
        stem: "Утром я чищу...",
        fullPhrase: "Утром я чищу зубы",
        choices: [
          { text: "ЗУБЫ", icon: "🪥", correct: true },
          { text: "БОТИНКИ", icon: "👞", correct: false },
          { text: "СТОЛ", icon: "🪑", correct: false }
        ]
      },
      {
        stem: "Суп едят горячим с...",
        fullPhrase: "Суп едят горячим с ложкой",
        choices: [
          { text: "ЛОЖКОЙ", icon: "🥄", correct: true },
          { text: "ВИЛКОЙ", icon: "🍴", correct: false },
          { text: "НОЖОМ", icon: "🔪", correct: false }
        ]
      },
      {
        stem: "Перед сном ложатся в...",
        fullPhrase: "Перед сном ложатся в кровать",
        choices: [
          { text: "КРОВАТЬ", icon: "🛏️", correct: true },
          { text: "ШКАФ", icon: "🚪", correct: false },
          { text: "ВАННУ", icon: "🛁", correct: false }
        ]
      },
      {
        stem: "Чай наливают в...",
        fullPhrase: "Чай наливают в чашку",
        choices: [
          { text: "ЧАШКУ", icon: "☕", correct: true },
          { text: "ТАРЕЛКУ", icon: "🍽️", correct: false },
          { text: "КАРМАН", icon: "👖", correct: false }
        ]
      },
      {
        stem: "Хлеб режут острым...",
        fullPhrase: "Хлеб режут острым ножом",
        choices: [
          { text: "НОЖОМ", icon: "🔪", correct: true },
          { text: "КАРАНДАШОМ", icon: "✏️", correct: false },
          { text: "КЛЮЧОМ", icon: "🔑", correct: false }
        ]
      },
      {
        stem: "На ноги надевают тёплые...",
        fullPhrase: "На ноги надевают тёплые носки",
        choices: [
          { text: "НОСКИ", icon: "🧦", correct: true },
          { text: "ПЕРЧАТКИ", icon: "🧤", correct: false },
          { text: "ШАПКИ", icon: "🧢", correct: false }
        ]
      },
      {
        stem: "Руки моют душистым...",
        fullPhrase: "Руки моют душистым мылом",
        choices: [
          { text: "МЫЛОМ", icon: "🧼", correct: true },
          { text: "ХЛЕБОМ", icon: "🍞", correct: false },
          { text: "САХАРОМ", icon: "🍬", correct: false }
        ]
      },
      {
        stem: "В дождь берут с собой...",
        fullPhrase: "В дождь берут с собой зонт",
        choices: [
          { text: "ЗОНТ", icon: "☂️", correct: true },
          { text: "ЧЕМОДАН", icon: "🧳", correct: false },
          { text: "МОЛОТОК", icon: "🔨", correct: false }
        ]
      },
      {
        stem: "Письмо пишут синей...",
        fullPhrase: "Письмо пишут синей ручкой",
        choices: [
          { text: "РУЧКОЙ", icon: "🖊️", correct: true },
          { text: "ЛОЖКОЙ", icon: "🥄", correct: false },
          { text: "ЛИНЕЙКОЙ", icon: "📐", correct: false }
        ]
      },
      {
        stem: "Время смотрят на настенных...",
        fullPhrase: "Время смотрят на настенных часах",
        choices: [
          { text: "ЧАСАХ", icon: "⏰", correct: true },
          { text: "КАРТИНАХ", icon: "🖼️", correct: false },
          { text: "ЗЕРКАЛАХ", icon: "🪞", correct: false }
        ]
      },
      {
        stem: "Дверь открывают дверным...",
        fullPhrase: "Дверь открывают дверным ключом",
        choices: [
          { text: "КЛЮЧОМ", icon: "🔑", correct: true },
          { text: "НОЖОМ", icon: "🔪", correct: false },
          { text: "ПУЛЬТОМ", icon: "📱", correct: false }
        ]
      },
      {
        stem: "Ночью на небе светит яркая...",
        fullPhrase: "Ночью на небе светит яркая луна",
        choices: [
          { text: "ЛУНА", icon: "🌙", correct: true },
          { text: "ЛАМПА", icon: "💡", correct: false },
          { text: "СВЕЧА", icon: "🕯️", correct: false }
        ]
      }
    ],
    challengeChoices: [
      { text: "РАСЧЁСКОЙ", icon: "💇" },
      { text: "МИСКОЙ", icon: "🥣" },
      { text: "КОМНАТУ", icon: "🚪" },
      { text: "ТЕРМОС", icon: "🧉" },
      { text: "ДОСКОЙ", icon: "🪵" },
      { text: "САПОГИ", icon: "🥾" },
      { text: "ВОДОЙ", icon: "💧" },
      { text: "ПЛАЩ", icon: "🧥" },
      { text: "КИСТЬЮ", icon: "🖌️" },
      { text: "КАЛЕНДАРЕ", icon: "📅" },
      { text: "РУЧКОЙ", icon: "🚪" },
      { text: "КОМЕТА", icon: "☄️" }
    ]
  },
  en: {
    rounds: [
      {
        stem: "In the morning I brush my...",
        fullPhrase: "In the morning I brush my teeth",
        choices: [
          { text: "TEETH", icon: "🪥", correct: true },
          { text: "SHOES", icon: "👞", correct: false },
          { text: "CHAIR", icon: "🪑", correct: false }
        ]
      },
      {
        stem: "You eat hot soup with a...",
        fullPhrase: "You eat hot soup with a spoon",
        choices: [
          { text: "SPOON", icon: "🥄", correct: true },
          { text: "FORK", icon: "🍴", correct: false },
          { text: "KNIFE", icon: "🔪", correct: false }
        ]
      },
      {
        stem: "At night you go to sleep in...",
        fullPhrase: "At night you go to sleep in bed",
        choices: [
          { text: "BED", icon: "🛏️", correct: true },
          { text: "CLOSET", icon: "🚪", correct: false },
          { text: "BATH", icon: "🛁", correct: false }
        ]
      },
      {
        stem: "Hot tea is poured into a...",
        fullPhrase: "Hot tea is poured into a cup",
        choices: [
          { text: "CUP", icon: "☕", correct: true },
          { text: "PLATE", icon: "🍽️", correct: false },
          { text: "POCKET", icon: "👖", correct: false }
        ]
      },
      {
        stem: "Bread is cut with a sharp...",
        fullPhrase: "Bread is cut with a sharp knife",
        choices: [
          { text: "KNIFE", icon: "🔪", correct: true },
          { text: "PENCIL", icon: "✏️", correct: false },
          { text: "KEY", icon: "🔑", correct: false }
        ]
      },
      {
        stem: "On your feet you wear warm...",
        fullPhrase: "On your feet you wear warm socks",
        choices: [
          { text: "SOCKS", icon: "🧦", correct: true },
          { text: "GLOVES", icon: "🧤", correct: false },
          { text: "HATS", icon: "🧢", correct: false }
        ]
      },
      {
        stem: "Wash your hands with scented...",
        fullPhrase: "Wash your hands with scented soap",
        choices: [
          { text: "SOAP", icon: "🧼", correct: true },
          { text: "BREAD", icon: "🍞", correct: false },
          { text: "SUGAR", icon: "🍬", correct: false }
        ]
      },
      {
        stem: "When it rains, open your...",
        fullPhrase: "When it rains, open your umbrella",
        choices: [
          { text: "UMBRELLA", icon: "☂️", correct: true },
          { text: "SUITCASE", icon: "🧳", correct: false },
          { text: "HAMMER", icon: "🔨", correct: false }
        ]
      },
      {
        stem: "Write a letter with a blue...",
        fullPhrase: "Write a letter with a blue pen",
        choices: [
          { text: "PEN", icon: "🖊️", correct: true },
          { text: "SPOON", icon: "🥄", correct: false },
          { text: "RULER", icon: "📐", correct: false }
        ]
      },
      {
        stem: "Check the time on a wall...",
        fullPhrase: "Check the time on a wall clock",
        choices: [
          { text: "CLOCK", icon: "⏰", correct: true },
          { text: "PICTURE", icon: "🖼️", correct: false },
          { text: "MIRROR", icon: "🪞", correct: false }
        ]
      },
      {
        stem: "Unlock the door using a...",
        fullPhrase: "Unlock the door using a key",
        choices: [
          { text: "KEY", icon: "🔑", correct: true },
          { text: "KNIFE", icon: "🔪", correct: false },
          { text: "REMOTE", icon: "📱", correct: false }
        ]
      },
      {
        stem: "At night the sky shows a bright...",
        fullPhrase: "At night the sky shows a bright moon",
        choices: [
          { text: "MOON", icon: "🌙", correct: true },
          { text: "LAMP", icon: "💡", correct: false },
          { text: "CANDLE", icon: "🕯️", correct: false }
        ]
      }
    ],
    challengeChoices: [
      { text: "HAIR", icon: "💇" },
      { text: "BOWL", icon: "🥣" },
      { text: "ROOM", icon: "🚪" },
      { text: "THERMOS", icon: "🧉" },
      { text: "BOARD", icon: "🪵" },
      { text: "BOOTS", icon: "🥾" },
      { text: "WATER", icon: "💧" },
      { text: "RAINCOAT", icon: "🧥" },
      { text: "BRUSH", icon: "🖌️" },
      { text: "CALENDAR", icon: "📅" },
      { text: "HANDLE", icon: "🚪" },
      { text: "COMET", icon: "☄️" }
    ]
  }
};
