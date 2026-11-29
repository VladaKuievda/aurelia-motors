/*
 * Єдина функція валідації заявок AURELIA ATELIER.
 * Використовується при створенні та редагуванні заявок.
 */

import { cars } from "../data/cars.js";

// Допустимі межі бюджету
export const MIN_BUDGET = 1000;
export const MAX_BUDGET = 10000000;

// Перевірка даних заявки
export function validateRequest(draft) {
  const errors = {};

  // Видаляємо зайві пробіли
  const name = (draft.name ?? "").trim();
  const email = (draft.email ?? "").trim();
  const description = (draft.description ?? "").trim();
  const monogram = (draft.monogram ?? "").trim();

  // Перевірка імені
  if (!name) {
    errors.name = "Вкажіть ваше ім'я.";
  } else if (name.length < 2 || name.length > 60) {
    errors.name = "Ім'я повинно містити від 2 до 60 символів.";
  }

  // Перевірка електронної пошти
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    errors.email = "Вкажіть електронну пошту.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Введіть коректну електронну пошту.";
  }

  // Перевірка наявності автомобіля в каталозі
  if (!cars.some((car) => car.id === Number(draft.carId))) {
    errors.carId = "Оберіть автомобіль із каталогу.";
  }

  // Перевірка додаткових побажань
  if (description.length > 500) {
    errors.description = "Максимальна довжина — 500 символів.";
  }

  // Перевірка персональної монограми
  if (
    draft.style === "Personal Monogram" &&
    (monogram.length < 1 || monogram.length > 4)
  ) {
    errors.monogram = "Монограма повинна містити від 1 до 4 символів.";
  }

  // Перевірка числового поля бюджету
  const budgetText = String(draft.budget ?? "").trim();
  const budget = Number(budgetText);

  if (!budgetText) {
    errors.budget = "Вкажіть запланований бюджет.";
  } else if (
    !Number.isInteger(budget) ||
    budget < MIN_BUDGET ||
    budget > MAX_BUDGET
  ) {
    errors.budget = "Введіть ціле число від 1000 до 10000000.";
  }

  // Перевірка залежності між бюджетом і консультацією
  if (
    !errors.budget &&
    budget < draft.totalPrice &&
    !draft.needConsultation
  ) {
    errors.needConsultation =
      "Якщо бюджет нижчий за вартість, потрібна консультація дизайнера.";
  }

  // Повертаємо всі знайдені помилки
  return errors;
}

// Нормалізація даних перед збереженням
export function normalizeRequest(draft) {
  return {
    ...draft,
    carId: Number(draft.carId),
    name: draft.name.trim(),
    email: draft.email.trim(),
    budget: Number(draft.budget),
    description: (draft.description ?? "").trim(),
    monogram:
      draft.style === "Personal Monogram"
        ? (draft.monogram ?? "").trim().toUpperCase()
        : "",
    needConsultation: Boolean(draft.needConsultation),
  };
}