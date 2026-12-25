window.REHAB_TASK_DATA = window.REHAB_TASK_DATA || {};
window.REHAB_TASK_DATA.maze = {
  title: { ru: "Плавная дорожка", en: "Smooth path" },
  description: { ru: "Ведём фишку по широкой дорожке", en: "Guide a token along a wide path" },
  icon: "〰️",
  prompt: { ru: "Проведите фишку по дорожке до домика", en: "Guide the token along the path to the house" },
  startLabel: { ru: "Старт", en: "Start" },
  finishLabel: { ru: "Финиш", en: "Finish" },
  routes: [
    { name: { ru: "Мягкий изгиб", en: "Gentle bend" }, cycles: 1, waveHeight: 0.08 },
    { name: { ru: "Две волны", en: "Two waves" }, cycles: 2, waveHeight: 0.14 },
    { name: { ru: "Плавная река", en: "Calm river" }, cycles: 1.5, waveHeight: 0.2 },
    { name: { ru: "Садовая дорожка", en: "Garden path" }, cycles: 2.5, waveHeight: 0.16 },
    { name: { ru: "Извилистая тропа", en: "Winding trail" }, cycles: 3, waveHeight: 0.22 }
  ],
  canvasWidth: 900,
  canvasHeight: 360,
  pathMargin: 44,
  pathWaveHeight: 0.22,
  roadWidth: 128,
  innerRoadWidth: 112,
  tokenRadius: 22,
  pickupRadius: 70,
  pathTolerance: 72,
  keyboardStep: 0.025
};
