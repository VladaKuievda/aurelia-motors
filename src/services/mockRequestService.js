import { ServiceError } from "./ServiceError";
import { toRequest, toRequestInput, toRequestList } from "./requestContract";

const STORAGE_KEY = "aurelia_atelier_requests";
const MOCK_DELAY_MS = 600;

let pendingFailureOp = null;

/**
 * Одноразово симулює збій наступної операції mock-сервісу для перевірки error/retry UI.
 */
export function failNextMockRequest(operation = "list") {
  pendingFailureOp = operation;
}

function consumeFailure(operation) {
  if (pendingFailureOp === operation) {
    pendingFailureOp = null;
    throw new ServiceError(
      "Сервіс заявок тимчасово недоступний. Перевірте з'єднання та повторіть спробу.",
      { code: "SERVICE_UNAVAILABLE", status: 503 }
    );
  }
}

function delay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException("Запит скасовано", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);

    function onAbort() {
      clearTimeout(timer);
      reject(new DOMException("Запит скасовано", "AbortError"));
    }

    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    throw new ServiceError("Не вдалося прочитати локальне сховище заявок.", {
      code: "STORAGE_READ_ERROR",
    });
  }
}

function writeStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    throw new ServiceError("Не вдалося зберегти заявку в локальному сховищі.", {
      code: "STORAGE_WRITE_ERROR",
    });
  }
}

export const mockRequestService = {
  async list(signal) {
    await delay(MOCK_DELAY_MS, signal);
    consumeFailure("list");
    return toRequestList(readStorage());
  },

  async create(draft, signal) {
    const clean = toRequestInput(draft);
    await delay(MOCK_DELAY_MS, signal);
    consumeFailure("create");

    const now = new Date();
    const record = toRequest({
      ...clean,
      id: `AM-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: now.toLocaleString("uk-UA"),
      createdAtISO: now.toISOString(),
    });

    const current = readStorage();
    writeStorage([record, ...current]);
    return record;
  },

  async update(id, draft, signal) {
    const clean = toRequestInput(draft);
    await delay(MOCK_DELAY_MS, signal);
    consumeFailure("update");

    const current = readStorage();
    const index = current.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new ServiceError(`Заявку #${id} не знайдено.`, {
        code: "NOT_FOUND",
        status: 404,
      });
    }

    const updated = toRequest({
      ...current[index],
      ...clean,
      id: current[index].id,
      updatedAt: new Date().toLocaleString("uk-UA"),
    });

    const next = current.map((item, idx) => (idx === index ? updated : item));
    writeStorage(next);
    return updated;
  },

  async remove(id, signal) {
    await delay(MOCK_DELAY_MS, signal);
    consumeFailure("remove");

    const current = readStorage();
    if (!current.some((item) => item.id === id)) {
      throw new ServiceError(`Заявку #${id} не знайдено.`, {
        code: "NOT_FOUND",
        status: 404,
      });
    }

    writeStorage(current.filter((item) => item.id !== id));
    return { id };
  },
};
