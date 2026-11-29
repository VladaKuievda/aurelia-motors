import { useSearchParams } from "react-router-dom";

// Власний хук пошуку та фільтрації автомобілів через URL
export default function useCarFilters(cars) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Отримання параметрів з URL
  const search = searchParams.get("q") || "";
  const onlyAvailable = searchParams.get("available") === "1";

  // Оновлення пошукового запиту
  function setSearch(value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("q", value);
    } else {
      params.delete("q");
    }

    setSearchParams(params, { replace: true });
  }

  // Оновлення фільтра доступності
  function setOnlyAvailable(value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("available", "1");
    } else {
      params.delete("available");
    }

    setSearchParams(params);
  }

  // Фільтрація автомобілів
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
    const params = new URLSearchParams(searchParams);

    params.delete("q");
    params.delete("available");

    setSearchParams(params);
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