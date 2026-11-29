import { createContext, useContext } from "react";

// Контекст для спільної колекції заявок
export const RequestsContext = createContext(null);

// Хук для доступу до заявок з інших компонентів
export function useRequests() {
  const context = useContext(RequestsContext);

  if (!context) {
    throw new Error(
      "useRequests потрібно використовувати всередині RequestsProvider"
    );
  }

  return context;
}