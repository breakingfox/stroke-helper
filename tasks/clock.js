window.REHAB_TASK_DATA = window.REHAB_TASK_DATA || {};
window.REHAB_TASK_DATA.clock = {
  title: { ru: "Который час?", en: "What time is it?" },
  description: { ru: "Читаем время по часам", en: "Read the time on a clock" },
  icon: "🕰️",
  prompt: { ru: "Которое время показывают часы?", en: "What time does the clock show?" },
  levels: {
    1: { target: "04:00", choices: ["01:00", "04:00", "08:00"] },
    2: { target: "07:30", choices: ["02:30", "07:30", "10:30"] },
    3: { target: "05:45", choices: ["05:45", "10:15", "02:45"] }
  }
};
