/*
 * Параметри конфігуратора AURELIA ATELIER:
 * кольори кузова, оформлення салону та персональні пакети.
 */

export const exteriorColors = [
  { id: 1, name: "Obsidian Black", hex: "#111111", price: 0 },
  { id: 2, name: "Pearl White", hex: "#eeeae2", price: 3500 },
  { id: 3, name: "Champagne Gold", hex: "#c9a66b", price: 5800 },
  { id: 4, name: "Midnight Blue", hex: "#172b48", price: 4200 },
  { id: 5, name: "Ruby Red", hex: "#791e32", price: 4900 },
];

export const interiorOptions = [
  {
    id: 1,
    name: "Midnight Black",
    material: "Преміальна чорна шкіра",
    hex: "#171717",
    price: 0,
  },
  {
    id: 2,
    name: "Cognac Brown",
    material: "Коричнева шкіра Nappa",
    hex: "#925d3b",
    price: 4500,
  },
  {
    id: 3,
    name: "Ivory Elegance",
    material: "Світла шкіра ручної вичинки",
    hex: "#e4d9c5",
    price: 5200,
  },
];

export const signatureDesigns = [
  {
    id: 1,
    code: "minimal",
    number: "01",
    name: "Minimal Signature",
    description: "Тонкі декоративні лінії кузова та стриманий темний декор.",
    price: 2800,
  },
  {
    id: 2,
    code: "gold",
    number: "02",
    name: "Golden Edition",
    description: "Ексклюзивні золотисті акценти та диски у відтінку Champagne Gold.",
    price: 7500,
  },
  {
    id: 3,
    code: "personal",
    number: "03",
    name: "Personal Monogram",
    description: "Індивідуальні ініціали власника на підголівниках і порогах.",
    price: 4200,
  },
];
