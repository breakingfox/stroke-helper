window.REHAB_TASK_DATA = window.REHAB_TASK_DATA || {};
window.REHAB_TASK_DATA.story = {
  title: { ru: "Понимание текста", en: "Text comprehension" },
  description: { ru: "Короткая история и вопрос по содержанию", en: "A short story and a question about it" },
  icon: "📖",
  ru: {
    rounds: [
      {
        text: "Утром Анна полила цветы у окна. Потом она поставила чашку тёплого чая на стол.",
        question: "Что Анна поставила на стол?",
        answers: [
          { text: "Чашку чая", icon: "☕", correct: true },
          { text: "Книгу", icon: "📖", correct: false },
          { text: "Яблоко", icon: "🍎", correct: false }
        ]
      },
      {
        text: "Петя надел куртку и взял зонт. На улице начинался дождь.",
        question: "Что Петя взял с собой?",
        answers: [
          { text: "Зонт", icon: "☂️", correct: true },
          { text: "Мяч", icon: "⚽", correct: false },
          { text: "Чашку", icon: "☕", correct: false }
        ]
      },
      {
        text: "Маша положила яблоко и грушу в корзину. Потом она пошла на кухню.",
        question: "Что Маша положила в корзину?",
        answers: [
          { text: "Фрукты", icon: "🍎", correct: true },
          { text: "Книги", icon: "📚", correct: false },
          { text: "Игрушки", icon: "🧸", correct: false }
        ]
      },
      {
        text: "Дедушка надел очки и открыл книгу. Он прочитал рассказ о лесе.",
        question: "Что дедушка открыл?",
        answers: [
          { text: "Книгу", icon: "📖", correct: true },
          { text: "Окно", icon: "🪟", correct: false },
          { text: "Холодильник", icon: "🧊", correct: false }
        ]
      },
      {
        text: "Вера открыла окно в комнате. В дом вошёл свежий воздух.",
        question: "Что Вера открыла?",
        answers: [
          { text: "Окно", icon: "🪟", correct: true },
          { text: "Дверцу шкафа", icon: "🚪", correct: false },
          { text: "Зонт", icon: "☂️", correct: false }
        ]
      },
      {
        text: "Павел купил хлеб и молоко. Покупки он положил в сумку.",
        question: "Что купил Павел?",
        answers: [
          { text: "Хлеб и молоко", icon: "🍞", correct: true },
          { text: "Шапку и шарф", icon: "🧣", correct: false },
          { text: "Мыло и полотенце", icon: "🧼", correct: false }
        ]
      },
      {
        text: "В саду у бабушки выросла большая морковь. Она положила её в корзину.",
        question: "Что выросло в саду?",
        answers: [
          { text: "Морковь", icon: "🥕", correct: true },
          { text: "Роза", icon: "🌹", correct: false },
          { text: "Груша", icon: "🍐", correct: false }
        ]
      },
      {
        text: "Ира полила цветок и поставила лейку на полку. Цветок стоял у окна.",
        question: "Что Ира поставила на полку?",
        answers: [
          { text: "Лейку", icon: "🚿", correct: true },
          { text: "Тарелку", icon: "🍽️", correct: false },
          { text: "Подушку", icon: "🛏️", correct: false }
        ]
      },
      {
        text: "Кот лёг на кресло у окна. Он смотрел на птиц во дворе.",
        question: "Где лежал кот?",
        answers: [
          { text: "На кресле", icon: "🪑", correct: true },
          { text: "В корзине", icon: "🧺", correct: false },
          { text: "Под столом", icon: "🪵", correct: false }
        ]
      },
      {
        text: "Оля сварила суп и налила его в тарелку. Рядом она положила ложку.",
        question: "Что Оля налила в тарелку?",
        answers: [
          { text: "Суп", icon: "🍲", correct: true },
          { text: "Сок", icon: "🧃", correct: false },
          { text: "Чай", icon: "🍵", correct: false }
        ]
      }
    ]
  },
  en: {
    text: "In the morning, Anna watered the flowers by the window. Then she put a warm cup of tea on the table.",
    question: "What did Anna put on the table?",
    answers: [
      { text: "A cup of tea", icon: "☕", correct: true },
      { text: "A book", icon: "📖", correct: false },
      { text: "An apple", icon: "🍎", correct: false }
    ]
  }
};
