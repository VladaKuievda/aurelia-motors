
import { createContext, useContext } from "react";

// Контекст для спільного стану вибраного автомобіля
export const CarSelectionContext = createContext(null);

// Власний хук для доступу до контексту
export function useCarSelection() {
  const context = useContext(CarSelectionContext);

  if (context === null) {
    throw new Error(
      "useCarSelection має використовуватися всередині CarSelectionProvider"
    );
  }

  return context;
}
