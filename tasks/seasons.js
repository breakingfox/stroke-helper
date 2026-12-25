window.REHAB_SEASONS = {
  id: "seasons",
  icon: "🍂",
  title: { ru: "Времена года", en: "Seasons" },
  description: { ru: "Выберите три месяца указанного времени года", en: "Choose the three months of a season" },
  levels: { 1: { choiceCount: 6 }, 2: { choiceCount: 9 }, 3: { choiceCount: 12 } },
  ru: {
    instruction: "Выберите три месяца этого времени года. Календарь Северного полушария.",
    listen: "🔊 Послушать задание",
    selected: "Выбрано месяцев: {count} из 3",
    months: ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"],
    rounds: [
      { name: "Зима", icon: "❄️", months: [11, 0, 1] },
      { name: "Весна", icon: "🌷", months: [2, 3, 4] },
      { name: "Лето", icon: "☀️", months: [5, 6, 7] },
      { name: "Осень", icon: "🍂", months: [8, 9, 10] }
    ]
  },
  en: {
    instruction: "Choose the three months of this season. Use the Northern Hemisphere calendar.",
    listen: "🔊 Listen to the task",
    selected: "Months chosen: {count} of 3",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    rounds: [
      { name: "Winter", icon: "❄️", months: [11, 0, 1] },
      { name: "Spring", icon: "🌷", months: [2, 3, 4] },
      { name: "Summer", icon: "☀️", months: [5, 6, 7] },
      { name: "Autumn", icon: "🍂", months: [8, 9, 10] }
    ]
  }
};
