import { afterEach, describe, expect, it, vi } from "vitest";
import { createApiRequestService } from "./apiRequestService";
import { ServiceError } from "./ServiceError";
import { sampleRequest } from "../test/testHelpers";

describe("apiRequestService", () => {
  const api = createApiRequestService("https://api.aurelia.test");

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("читає список заявок через GET /requests і нормалізує контракт", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify([sampleRequest]),
    });

    const list = await api.list();
    expect(list).toHaveLength(1);
    expect(list[0].id).toBe("AM-1001");
  });

  it("не читає JSON при видаленні зі статусом 204 No Content", async () => {
    const textSpy = vi.fn();
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      status: 204,
      text: textSpy,
    });

    const res = await api.remove("AM-1001");
    expect(res).toEqual({ id: "AM-1001" });
    expect(textSpy).not.toHaveBeenCalled();
  });

  it("кидає типізовану ServiceError при HTTP 404", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
      status: 404,
      text: async () => JSON.stringify({ message: "Заявку не знайдено." }),
    });

    await expect(api.remove("AM-9999")).rejects.toMatchObject({
      name: "ServiceError",
      code: "NOT_FOUND",
      status: 404,
    });
  });

  it("відхиляє некоректний формат списку від сервера", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ items: [] }),
    });

    await expect(api.list()).rejects.toBeInstanceOf(ServiceError);
  });
});
