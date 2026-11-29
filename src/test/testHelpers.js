/**
 * Керований Promise для детермінованої перевірки станів loading / success / error у тестах.
 */
export function createDeferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

export const sampleRequest = {
  id: "AM-1001",
  carId: 1,
  carName: "Porsche 911 Carrera GTS",
  carModel: "Porsche 911 Carrera GTS",
  exterior: "Obsidian Black",
  interior: "Midnight Black",
  style: "Minimal Signature",
  totalPrice: 185000,
  name: "Вікторія Куєвда",
  email: "viktoria@aurelia.ua",
  budget: 250000,
  description: "Персоналізована конфігурація інтер'єру",
  monogram: "",
  needConsultation: false,
  createdAt: "29.11.2026, 21:00:00",
  createdAtISO: "2026-11-29T20:00:00.000Z",
};
