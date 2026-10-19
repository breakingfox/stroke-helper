window.REHAB_TASK_DATA = window.REHAB_TASK_DATA || {};
window.REHAB_TASK_DATA.story = {
  title: { ru: "Понимание текста", en: "Text comprehension" },
  description: { ru: "Короткая история и вопрос по содержанию", en: "A short story and a question about it" },
  icon: "📖",
  ru: {
    text: "Утром Анна полила цветы у окна. Потом она поставила чашку тёплого чая на стол.",
    question: "Что Анна поставила на стол?",
    answers: [
      { text: "Чашку чая", icon: "☕", correct: true },
      { text: "Книгу", icon: "📖", correct: false },
      { text: "Яблоко", icon: "🍎", correct: false }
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
