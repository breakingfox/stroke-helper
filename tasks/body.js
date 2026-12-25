window.REHAB_TASK_DATA = window.REHAB_TASK_DATA || {};
window.REHAB_TASK_DATA.body = {
  title: { ru: "Части тела", en: "Body parts" },
  description: { ru: "Находим названные части тела", en: "Find the named body part" },
  icon: "🧍",
  locatePrompt: { ru: "Найдите часть тела: {part}", en: "Find this body part: {part}" },
  namePrompt: { ru: "Как называется выделенная часть тела?", en: "What is the highlighted body part called?" },
  parts: [
    { key: "head", ru: "Голова", en: "Head" },
    { key: "arm", ru: "Рука", en: "Arm" },
    { key: "leg", ru: "Нога", en: "Leg" },
    { key: "shoulder", ru: "Плечо", en: "Shoulder" },
    { key: "hand", ru: "Кисть", en: "Hand" },
    { key: "foot", ru: "Ступня", en: "Foot" },
    { key: "eye", ru: "Глаз", en: "Eye" },
    { key: "chest", ru: "Грудь", en: "Chest" }
  ],
  roundsAtGentleLevel: 3,
  roundsAtOtherLevels: 8
};
