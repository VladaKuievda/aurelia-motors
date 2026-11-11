import { useState } from "react";

// Власний хук для пошуку та фільтрації автомобілів
export default function useCarFilters(cars) {
  const [search, setSearch] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  // Формування списку за умовами пошуку
  const filteredCars = cars.filter((car) => {
    const fullName = `${car.brand} ${car.model}`.toLowerCase();

    const matchesSearch = fullName.includes(
      search.trim().toLowerCase()
    );

    const matchesAvailability =
      !onlyAvailable || car.available;

    return matchesSearch && matchesAvailability;
  });

  // Скидання фільтрів
  function resetFilters() {
    setSearch("");
    setOnlyAvailable(false);
  }

  return {
    search,
    setSearch,
    onlyAvailable,
    setOnlyAvailable,
    filteredCars,
    resetFilters,
  };
}

