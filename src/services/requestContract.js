import { normalizeRequest, validateRequest } from "../utils/requestValidation";
import { ServiceError } from "./ServiceError";

/**
 * Перевіряє та нормалізує дані форми перед відправкою у сервіс.
 */
export function toRequestInput(draft) {
  const errors = validateRequest(draft);
  if (Object.keys(errors).length > 0) {
    throw new ServiceError("Перевірте коректність заповнення форми.", {
      code: "VALIDATION",
      status: 422,
      errors,
    });
  }
  return normalizeRequest(draft);
}

/**
 * Приводить запис заявки до стабільного контракту доменної моделі.
 */
export function toRequest(raw) {
  if (!raw || typeof raw !== "object" || !raw.id) {
    throw new ServiceError("Отримано некоректний запис заявки.", {
      code: "INVALID_CONTRACT",
    });
  }

  return {
    ...raw,
    id: String(raw.id),
    carId: Number(raw.carId ?? 1),
    carModel: String(raw.carModel || raw.carName || "Aurelia GT Coupe"),
    style: String(raw.style || "obsidian"),
    name: String(raw.name || ""),
    email: String(raw.email || ""),
    budget: Number(raw.budget ?? 150000),
    description: String(raw.description || ""),
    monogram: String(raw.monogram || ""),
    needConsultation: Boolean(raw.needConsultation),
    createdAt: String(raw.createdAt || ""),
    createdAtISO: String(raw.createdAtISO || new Date().toISOString()),
    updatedAt: raw.updatedAt ? String(raw.updatedAt) : undefined,
  };
}

/**
 * Валідує та нормалізує масив заявок.
 */
export function toRequestList(list) {
  if (!Array.isArray(list)) {
    throw new ServiceError("Некоректний формат списку заявок.", {
      code: "INVALID_CONTRACT",
    });
  }
  return list.map(toRequest);
}
