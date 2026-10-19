window.REHAB_TASK_DATA = window.REHAB_TASK_DATA || {};
window.REHAB_TASK_DATA.shopping = {
  title: { ru: "Полка в магазине", en: "Supermarket shelf" },
  description: { ru: "Выбираем продукты для корзины", en: "Choose items for the basket" },
  icon: "🧺",
  prompts: {
    ru: { vegetables: "Положите в корзину только овощи", medicine: "Выберите предметы для небольшой аптечки", basket: "Корзина" },
    en: { vegetables: "Put only vegetables in the basket", medicine: "Choose items for a small first-aid kit", basket: "Basket" }
  },
  vegetables: [
    { key: "cucumber", icon: "🥒", name: { ru: "Огурец", en: "Cucumber" }, target: true },
    { key: "apple", icon: "🍎", name: { ru: "Яблоко", en: "Apple" }, target: false },
    { key: "carrot", icon: "🥕", name: { ru: "Морковь", en: "Carrot" }, target: true },
    { key: "bread", icon: "🍞", name: { ru: "Хлеб", en: "Bread" }, target: false },
    { key: "tomato", icon: "🍅", name: { ru: "Помидор", en: "Tomato" }, target: true },
    { key: "cheese", icon: "🧀", name: { ru: "Сыр", en: "Cheese" }, target: false }
  ],
  medicine: [
    { key: "thermometer", icon: "🌡️", name: { ru: "Термометр", en: "Thermometer" }, target: true },
    { key: "bandage", icon: "🩹", name: { ru: "Пластырь", en: "Bandage" }, target: true },
    { key: "apple", icon: "🍎", name: { ru: "Яблоко", en: "Apple" }, target: false },
    { key: "spoon", icon: "🥄", name: { ru: "Ложка", en: "Spoon" }, target: false },
    { key: "gauze", icon: "🩺", name: { ru: "Бинт", en: "Gauze" }, target: true },
    { key: "cup", icon: "☕", name: { ru: "Чашка", en: "Cup" }, target: false }
  ]
};
