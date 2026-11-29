import { useRequests } from "../../context/RequestsContext";

/**
 * Централізований шлюз стану завантаження для маршрутів розділу заявок.
 */
export default function RequestsGate({ children }) {
  const { status, error, reload } = useRequests();

  if (status === "loading") {
    return (
      <div className="request-loading" role="status" aria-live="polite">
        <p>Завантаження заявок...</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="request-error request-error-gate" role="alert">
        <p>{error || "Не вдалося завантажити заявки."}</p>
        <button
          type="button"
          className="request-button"
          onClick={reload}
        >
          Спробувати ще раз
        </button>
      </div>
    );
  }

  return children;
}
