// Отримання дати для сортування
function getDateValue(request) {
  const timestamp = Date.parse(request.createdAtISO);

  if (Number.isFinite(timestamp)) {
    return timestamp;
  }

  // Підтримка старих заявок без createdAtISO
  const match = String(request.createdAt || "").match(
    /(\d{2})\.(\d{2})\.(\d{4})[,\s]+(\d{2}):(\d{2})/
  );

  if (!match) return 0;

  const [, day, month, year, hour, minute] = match;

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute)
  ).getTime();
}

// Пошук, фільтрація та сортування
export function filterRequests(
  requests,
  { query, car, consultation, sort }
) {
  const search = query.trim().toLowerCase();

  // Одночасне застосування всіх фільтрів
  const filtered = requests.filter((request) => {
    const searchText = [
      request.id,
      request.carName,
      request.name,
      request.email,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !search || searchText.includes(search);

    const matchesCar =
      !car || request.carName === car;

    const matchesConsultation =
      !consultation ||
      (consultation === "yes" &&
        Boolean(request.needConsultation)) ||
      (consultation === "no" &&
        !request.needConsultation);

    return (
      matchesSearch &&
      matchesCar &&
      matchesConsultation
    );
  });

  // Сортування нового масиву без зміни колекції
  return filtered.sort((a, b) => {
    switch (sort) {
      case "oldest":
        return getDateValue(a) - getDateValue(b);

      case "price-asc":
        return Number(a.totalPrice ?? 0) -
          Number(b.totalPrice ?? 0);

      case "price-desc":
        return Number(b.totalPrice ?? 0) -
          Number(a.totalPrice ?? 0);

      case "budget-asc":
        return Number(a.budget ?? 0) -
          Number(b.budget ?? 0);

      case "budget-desc":
        return Number(b.budget ?? 0) -
          Number(a.budget ?? 0);

      default:
        return getDateValue(b) - getDateValue(a);
    }
  });
}