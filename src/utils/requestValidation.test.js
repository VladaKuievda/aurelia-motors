import { describe, expect, it } from "vitest";
import { normalizeRequest, validateRequest } from "./requestValidation";

const validDraft = {
  name: "Вікторія Куєвда",
  email: "viktoria@aurelia.ua",
  carId: 1,
  budget: "250000",
  totalPrice: 185000,
  style: "Minimal Signature",
  monogram: "",
  description: "Карбоновий обвіс і матовий лак",
  needConsultation: false,
};

describe("requestValidation", () => {
  it("приймає коректну чернетку без помилок", () => {
    expect(validateRequest(validDraft)).toEqual({});
  });

  it("відхиляє некоректний email і коротке ім'я", () => {
    const errors = validateRequest({
      ...validDraft,
      name: "А",
      email: "invalid-email",
    });

    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
  });

  it("вимагає монограму 1..4 символи для стилю Personal Monogram", () => {
    const missing = validateRequest({
      ...validDraft,
      style: "Personal Monogram",
      monogram: "",
    });
    expect(missing.monogram).toBeTruthy();

    const ok = validateRequest({
      ...validDraft,
      style: "Personal Monogram",
      monogram: "VK",
    });
    expect(ok.monogram).toBeUndefined();
  });

  it("вимагає консультацію, якщо бюджет нижчий за totalPrice", () => {
    const errors = validateRequest({
      ...validDraft,
      budget: "120000",
      totalPrice: 185000,
      needConsultation: false,
    });
    expect(errors.needConsultation).toBeTruthy();

    const allowed = validateRequest({
      ...validDraft,
      budget: "120000",
      totalPrice: 185000,
      needConsultation: true,
    });
    expect(allowed).toEqual({});
  });

  it("нормалізує пробіли та числові поля в normalizeRequest", () => {
    const normalized = normalizeRequest({
      ...validDraft,
      name: "  Вікторія  ",
      email: "  Viktoria@Aurelia.ua  ",
      budget: "250000",
      carId: "1",
    });

    expect(normalized.name).toBe("Вікторія");
    expect(normalized.email).toBe("Viktoria@Aurelia.ua");
    expect(normalized.budget).toBe(250000);
    expect(normalized.carId).toBe(1);
  });
});
