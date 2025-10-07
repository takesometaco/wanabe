// Районы Алматинской области
export const DISTRICTS = [
  "Балхашский район",
  "Енбекшиказахский район",
  "Жамбылский район",
  "Илийский район",
  "Карасайский район",
  "Кегенский район",
  "Райымбекский район",
  "Талгарский район",
  "Уйгурский район",
] as const;

// Города Алматинской области
export const CITIES = [
  "Конаев",
  "Каскелен",
  "Талгар",
  "Есик",
  "Жаркент",
  "Уштобе",
  "Ушарал",
  "Сарканд",
] as const;

// Типы учебных заведений
export const INSTITUTION_TYPES = {
  school: "Школа",
  university: "ВУЗ",
} as const;

// Получить цвет для рейтинга
export function getRatingColor(rating: number): string {
  if (rating >= 4.5) return "text-chart-1"; // зеленый
  if (rating >= 3.5) return "text-chart-3"; // желтый
  if (rating >= 2.5) return "text-chart-4"; // оранжевый
  return "text-chart-5"; // красный
}

// Получить цвет фона для рейтинга
export function getRatingBgColor(rating: number): string {
  if (rating >= 4.5) return "bg-chart-1";
  if (rating >= 3.5) return "bg-chart-3";
  if (rating >= 2.5) return "bg-chart-4";
  return "bg-chart-5";
}

// Получить текст для рейтинга
export function getRatingText(rating: number): string {
  if (rating >= 4.5) return "Отлично";
  if (rating >= 3.5) return "Хорошо";
  if (rating >= 2.5) return "Средне";
  if (rating >= 1.5) return "Плохо";
  return "Очень плохо";
}
