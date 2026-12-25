window.REHAB_TASK_DATA = window.REHAB_TASK_DATA || {};
window.REHAB_TASK_DATA.shopping = {
  title: { ru: "Полка в магазине", en: "Supermarket shelf" },
  description: { ru: "Выбираем продукты для корзины", en: "Choose items for the basket" },
  icon: "🧺",
  rounds: ["vegetables", "fruit", "dairy", "bakery", "medicine"],
  prompts: {
    ru: { vegetables: "Положите в корзину только овощи", fruit: "Выберите только фрукты", dairy: "Выберите молочные продукты", bakery: "Выберите выпечку", medicine: "Выберите предметы для небольшой аптечки", basket: "Корзина" },
    en: { vegetables: "Put only vegetables in the basket", fruit: "Choose only fruit", dairy: "Choose dairy products", bakery: "Choose baked goods", medicine: "Choose items for a small first-aid kit", basket: "Basket" }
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
  ],
  fruit: [
    { key: "apple", icon: "🍎", name: { ru: "Яблоко", en: "Apple" }, target: true },
    { key: "banana", icon: "🍌", name: { ru: "Банан", en: "Banana" }, target: true },
    { key: "pear", icon: "🍐", name: { ru: "Груша", en: "Pear" }, target: true },
    { key: "tomato", icon: "🍅", name: { ru: "Помидор", en: "Tomato" }, target: false },
    { key: "bread", icon: "🍞", name: { ru: "Хлеб", en: "Bread" }, target: false },
    { key: "cheese", icon: "🧀", name: { ru: "Сыр", en: "Cheese" }, target: false }
  ],
  dairy: [
    { key: "milk", icon: "🥛", name: { ru: "Молоко", en: "Milk" }, target: true },
    { key: "cheese", icon: "🧀", name: { ru: "Сыр", en: "Cheese" }, target: true },
    { key: "yogurt", icon: "🥣", name: { ru: "Йогурт", en: "Yogurt" }, target: true },
    { key: "apple", icon: "🍎", name: { ru: "Яблоко", en: "Apple" }, target: false },
    { key: "bread", icon: "🍞", name: { ru: "Хлеб", en: "Bread" }, target: false },
    { key: "carrot", icon: "🥕", name: { ru: "Морковь", en: "Carrot" }, target: false }
  ],
  bakery: [
    { key: "bread", icon: "🍞", name: { ru: "Хлеб", en: "Bread" }, target: true },
    { key: "bun", icon: "🥯", name: { ru: "Булочка", en: "Bread roll" }, target: true },
    { key: "croissant", icon: "🥐", name: { ru: "Круассан", en: "Croissant" }, target: true },
    { key: "pie", icon: "🥧", name: { ru: "Пирог", en: "Pie" }, target: true },
    { key: "cheese", icon: "🧀", name: { ru: "Сыр", en: "Cheese" }, target: false },
    { key: "cucumber", icon: "🥒", name: { ru: "Огурец", en: "Cucumber" }, target: false }
  ]
};
