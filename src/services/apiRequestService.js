import { ServiceError } from "./ServiceError";
import { toRequest, toRequestInput, toRequestList } from "./requestContract";

const STATUS_CODE_MAP = {
  400: { code: "BAD_REQUEST", fallback: "Некоректний запит." },
  401: { code: "UNAUTHORIZED", fallback: "Потрібна авторизація." },
  403: { code: "FORBIDDEN", fallback: "Доступ заборонено." },
  404: { code: "NOT_FOUND", fallback: "Заявку не знайдено." },
  409: { code: "CONFLICT", fallback: "Конфлікт версій даних. Оновіть список." },
  422: { code: "VALIDATION", fallback: "Помилка валідації даних." },
  429: { code: "RATE_LIMIT", fallback: "Забагато запитів. Спробуйте пізніше." },
};

/**
 * Створює HTTP-клієнт сервісу заявок поверх fetch із підтримкою AbortSignal.
 */
export function createApiRequestService(baseUrl) {
  const root = baseUrl.replace(/\/$/, "");

  async function requestJson(path, { method = "GET", body, signal } = {}) {
    const headers = { Accept: "application/json" };
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
    }

    let response;
    try {
      response = await fetch(`${root}${path}`, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal,
      });
    } catch (error) {
      if (error?.name === "AbortError") throw error;
      throw new ServiceError("Немає з'єднання з сервером заявок.", {
        code: "NETWORK_ERROR",
      });
    }

    let payload = null;
    if (response.status !== 204) {
      const text = await response.text();
      if (text) {
        try {
          payload = JSON.parse(text);
        } catch {
          payload = null;
        }
      }
    }

    if (!response.ok) {
      const mapped = STATUS_CODE_MAP[response.status] || {
        code: "HTTP_ERROR",
        fallback: `Помилка сервера (${response.status}).`,
      };
      throw new ServiceError(payload?.message || mapped.fallback, {
        code: mapped.code,
        status: response.status,
        errors: payload?.errors || null,
      });
    }

    return payload;
  }

  return {
    async list(signal) {
      const data = await requestJson("/requests", { signal });
      return toRequestList(data);
    },

    async create(draft, signal) {
      const clean = toRequestInput(draft);
      const data = await requestJson("/requests", {
        method: "POST",
        body: clean,
        signal,
      });
      return toRequest(data);
    },

    async update(id, draft, signal) {
      const clean = toRequestInput(draft);
      const data = await requestJson(`/requests/${encodeURIComponent(id)}`, {
        method: "PUT",
        body: clean,
        signal,
      });
      return toRequest(data);
    },

    async remove(id, signal) {
      await requestJson(`/requests/${encodeURIComponent(id)}`, {
        method: "DELETE",
        signal,
      });
      return { id };
    },
  };
}
