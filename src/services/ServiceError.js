/**
 * Типізована помилка сервісного шару для уніфікованої обробки
 * мережевих, валідаційних та локальних збоїв у UI.
 */
export class ServiceError extends Error {
  constructor(message, { code = "UNKNOWN", status = 0, errors = null } = {}) {
    super(message);
    this.name = "ServiceError";
    this.code = code;
    this.status = status;
    this.errors = errors;
  }
}

export function errorMessage(error) {
  if (error instanceof ServiceError) return error.message;
  if (error?.name === "AbortError") return "Запит скасовано.";
  return "Не вдалося виконати запит. Спробуйте ще раз.";
}
