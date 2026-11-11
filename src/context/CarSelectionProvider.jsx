import { useState } from "react";
import { CarSelectionContext } from "./CarSelectionContext";

// Компонент, який надає спільний стан
export default function CarSelectionProvider({ children }) {
  const [selectedCar, setSelectedCar] = useState(null);

  function selectCar(car) {
    setSelectedCar(car);
  }

  function clearSelection() {
    setSelectedCar(null);
  }

  return (
    <CarSelectionContext.Provider
      value={{ selectedCar, selectCar, clearSelection }}
    >
      {children}
    </CarSelectionContext.Provider>
  );
}
