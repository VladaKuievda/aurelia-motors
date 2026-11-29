import { useState, useRef } from "react";
import { RequestsContext } from "./RequestsContext";
import { cars } from "../data/cars";
import {
  validateRequest,
  normalizeRequest,
} from "../utils/requestValidation";

// Використовуємо наявний ключ сховища
const STORAGE_KEY = "aurelia_atelier_requests";

// Завантаження раніше збережених заявок
function loadRequests() {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(data)) return [];

    // Доповнюємо старі заявки новими полями
    return data.map((request) => {
      const car = cars.find(
        (item) =>
          `${item.brand} ${item.model}` === request.carName
      );

      return {
        ...request,
        carId: request.carId ?? car?.id ?? null,
        budget: request.budget ?? request.totalPrice,
        createdAtISO: request.createdAtISO ?? "",
      };
    });
  } catch {
    return [];
  }
}

export default function RequestsProvider({ children }) {
  // Спільна колекція заявок
  const [requests, setRequests] = useState(loadRequests);

  // Актуальна колекція для послідовних операцій
  const requestsRef = useRef(requests);

  // Збереження колекції
  function persistRequests(nextRequests) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(nextRequests)
      );

      requestsRef.current = nextRequests;
      setRequests(nextRequests);

      return { success: true };
    } catch {
      return {
        success: false,
        message: "Не вдалося зберегти зміни.",
      };
    }
  }

  // READ — отримання всіх заявок
  function getAll() {
    return requestsRef.current;
  }

  // READ — пошук заявки за ідентифікатором
  function getById(id) {
    return requestsRef.current.find(
      (request) => request.id === id
    );
  }

  // CREATE — створення нової заявки
  function createRequest(draft) {
    const errors = validateRequest(draft);

    if (Object.keys(errors).length > 0) {
      return { success: false, errors };
    }

    const now = new Date();

    // Генеруємо унікальний номер заявки
    let id;

    do {
      id = `AM-${crypto.randomUUID()
        .slice(0, 6)
        .toUpperCase()}`;
    } while (getById(id));

    const request = {
      ...normalizeRequest(draft),
      id,
      createdAt: now.toLocaleString("uk-UA", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      createdAtISO: now.toISOString(),
    };

    const result = persistRequests([
      request,
      ...requestsRef.current,
    ]);

    return result.success
      ? { success: true, request }
      : result;
  }

  // UPDATE — редагування заявки
  function updateRequest(id, draft) {
    const currentRequest = getById(id);

    if (!currentRequest) {
      return {
        success: false,
        message: "Заявку не знайдено.",
      };
    }

    const updatedDraft = {
      ...currentRequest,
      ...draft,
    };

    const errors = validateRequest(updatedDraft);

    if (Object.keys(errors).length > 0) {
      return { success: false, errors };
    }

    const updatedRequest = {
      ...normalizeRequest(updatedDraft),
      id: currentRequest.id,
      createdAt: currentRequest.createdAt,
      createdAtISO: currentRequest.createdAtISO,
    };

    // Оновлення без мутації масиву
    const nextRequests = requestsRef.current.map(
      (request) =>
        request.id === id ? updatedRequest : request
    );

    const result = persistRequests(nextRequests);

    return result.success
      ? { success: true, request: updatedRequest }
      : result;
  }

  // DELETE — видалення заявки
  function deleteRequest(id) {
    if (!getById(id)) {
      return {
        success: false,
        message: "Заявку не знайдено.",
      };
    }

    const nextRequests = requestsRef.current.filter(
      (request) => request.id !== id
    );

    return persistRequests(nextRequests);
  }

  return (
    <RequestsContext.Provider
      value={{
        requests,
        getAll,
        getById,
        createRequest,
        updateRequest,
        deleteRequest,
      }}
    >
      {children}
    </RequestsContext.Provider>
  );
}