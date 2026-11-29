import { describe, expect, it } from "vitest";
import { filterRequests } from "./requestFilters";

const items = [
  {
    id: "AM-1001",
    carName: "Porsche 911 Carrera GTS",
    name: "Вікторія",
    email: "v@aurelia.ua",
    totalPrice: 185000,
    budget: 250000,
    needConsultation: false,
    createdAtISO: "2026-11-28T10:00:00.000Z",
  },
  {
    id: "AM-1002",
    carName: "Bentley Continental GT",
    name: "Андрій",
    email: "a@aurelia.ua",
    totalPrice: 280000,
    budget: 220000,
    needConsultation: true,
    createdAtISO: "2026-11-29T12:00:00.000Z",
  },
];

describe("filterRequests", () => {
  it("фільтрує за пошуковим запитом, моделлю авто та консультацією", () => {
    const res = filterRequests(items, {
      query: "bentley",
      car: "Bentley Continental GT",
      consultation: "yes",
      sort: "newest",
    });

    expect(res).toHaveLength(1);
    expect(res[0].id).toBe("AM-1002");
  });

  it("сортує за ціною за зростанням без мутації вхідного масиву", () => {
    const copy = [...items];
    const sorted = filterRequests(items, {
      query: "",
      car: "",
      consultation: "",
      sort: "price-asc",
    });

    expect(sorted.map((x) => x.id)).toEqual(["AM-1001", "AM-1002"]);
    expect(items).toEqual(copy);
  });
});
