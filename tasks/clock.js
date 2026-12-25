window.REHAB_TASK_DATA = window.REHAB_TASK_DATA || {};
window.REHAB_TASK_DATA.clock = {
  title: { ru: "Который час?", en: "What time is it?" },
  description: { ru: "Читаем время по часам", en: "Read the time on a clock" },
  icon: "🕰️",
  prompt: { ru: "Которое время показывают часы?", en: "What time does the clock show?" },
  levels: {
    1: { rounds: [
      { target: "03:00", spoken: { ru: "Три часа", en: "Three o'clock" }, choices: ["03:00", "06:00", "09:00"] },
      { target: "06:00", spoken: { ru: "Шесть часов", en: "Six o'clock" }, choices: ["03:00", "06:00", "09:00"] },
      { target: "09:00", spoken: { ru: "Девять часов", en: "Nine o'clock" }, choices: ["03:00", "06:00", "09:00"] },
      { target: "01:00", spoken: { ru: "Один час", en: "One o'clock" }, choices: ["01:00", "04:00", "08:00"] },
      { target: "04:00", spoken: { ru: "Четыре часа", en: "Four o'clock" }, choices: ["01:00", "04:00", "08:00"] },
      { target: "08:00", spoken: { ru: "Восемь часов", en: "Eight o'clock" }, choices: ["01:00", "04:00", "08:00"] }
    ] },
    2: { rounds: [
      { target: "02:30", spoken: { ru: "Два часа тридцать минут", en: "Two thirty" }, choices: ["02:30", "07:30", "10:30"] },
      { target: "07:30", spoken: { ru: "Семь часов тридцать минут", en: "Seven thirty" }, choices: ["02:30", "07:30", "10:30"] },
      { target: "10:30", spoken: { ru: "Десять часов тридцать минут", en: "Ten thirty" }, choices: ["02:30", "07:30", "10:30"] },
      { target: "04:30", spoken: { ru: "Четыре часа тридцать минут", en: "Four thirty" }, choices: ["01:30", "04:30", "08:30"] },
      { target: "08:30", spoken: { ru: "Восемь часов тридцать минут", en: "Eight thirty" }, choices: ["01:30", "04:30", "08:30"] },
      { target: "11:30", spoken: { ru: "Одиннадцать часов тридцать минут", en: "Eleven thirty" }, choices: ["02:30", "08:30", "11:30"] }
    ] },
    3: { rounds: [
      { target: "05:45", spoken: { ru: "Пять часов сорок пять минут", en: "Five forty-five" }, choices: ["05:45", "10:15", "02:45"] },
      { target: "10:15", spoken: { ru: "Десять часов пятнадцать минут", en: "Ten fifteen" }, choices: ["05:45", "10:15", "02:45"] },
      { target: "02:45", spoken: { ru: "Два часа сорок пять минут", en: "Two forty-five" }, choices: ["05:45", "10:15", "02:45"] },
      { target: "04:15", spoken: { ru: "Четыре часа пятнадцать минут", en: "Four fifteen" }, choices: ["04:15", "07:45", "11:15"] },
      { target: "07:45", spoken: { ru: "Семь часов сорок пять минут", en: "Seven forty-five" }, choices: ["04:15", "07:45", "11:15"] },
      { target: "11:15", spoken: { ru: "Одиннадцать часов пятнадцать минут", en: "Eleven fifteen" }, choices: ["04:15", "07:45", "11:15"] }
    ] }
  }
};
