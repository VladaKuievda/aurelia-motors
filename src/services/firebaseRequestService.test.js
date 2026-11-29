import { beforeEach, describe, expect, it, vi } from "vitest";
import { createFirebaseRequestService } from "./firebaseRequestService";
import { ServiceError } from "./ServiceError";
import { sampleRequest } from "../test/testHelpers";

const firestoreMocks = vi.hoisted(() => ({
  getApps: vi.fn(() => []),
  initializeApp: vi.fn(() => ({ name: "[DEFAULT]" })),
  getFirestore: vi.fn(() => ({})),
  collection: vi.fn(() => "requests-col"),
  orderBy: vi.fn(() => "order-clause"),
  query: vi.fn(() => "requests-query"),
  getDocs: vi.fn(),
  addDoc: vi.fn(),
  doc: vi.fn((_db, _col, id) => ({ id })),
  getDoc: vi.fn(),
  updateDoc: vi.fn(),
  deleteDoc: vi.fn(),
}));

vi.mock("firebase/app", () => ({
  getApps: firestoreMocks.getApps,
  initializeApp: firestoreMocks.initializeApp,
}));

vi.mock("firebase/firestore", () => ({
  getFirestore: firestoreMocks.getFirestore,
  collection: firestoreMocks.collection,
  orderBy: firestoreMocks.orderBy,
  query: firestoreMocks.query,
  getDocs: firestoreMocks.getDocs,
  addDoc: firestoreMocks.addDoc,
  doc: firestoreMocks.doc,
  getDoc: firestoreMocks.getDoc,
  updateDoc: firestoreMocks.updateDoc,
  deleteDoc: firestoreMocks.deleteDoc,
}));

const validConfig = {
  apiKey: "test-key",
  authDomain: "aurelia.firebaseapp.com",
  projectId: "aurelia-test",
  appId: "1:123:web:abc",
};

describe("firebaseRequestService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("кидає зрозумілу помилку, якщо не задані обов'язкові ключі Firebase", () => {
    expect(() => createFirebaseRequestService({ apiKey: "" })).toThrow(
      /VITE_DATA_SOURCE=firebase/i
    );
  });

  it("читає та нормалізує список заявок із Firestore", async () => {
    firestoreMocks.getDocs.mockResolvedValue({
      docs: [
        {
          id: "fs-1",
          data: () => ({ ...sampleRequest, id: undefined }),
        },
      ],
    });

    const service = createFirebaseRequestService(validConfig);
    const list = await service.list();

    expect(list).toHaveLength(1);
    expect(list[0].id).toBe("fs-1");
    expect(list[0].name).toBe(sampleRequest.name);
  });

  it("створює заявку в колекції requests через addDoc", async () => {
    firestoreMocks.addDoc.mockResolvedValue({ id: "fs-new-1" });

    const service = createFirebaseRequestService(validConfig);
    const created = await service.create({
      ...sampleRequest,
      budget: "250000",
    });

    expect(firestoreMocks.addDoc).toHaveBeenCalledTimes(1);
    expect(created.id).toBe("fs-new-1");
    expect(created.budget).toBe(250000);
  });

  it("кидає ServiceError NOT_FOUND при спробі оновити відсутній документ", async () => {
    firestoreMocks.getDoc.mockResolvedValue({ exists: () => false });

    const service = createFirebaseRequestService(validConfig);

    await expect(
      service.update("missing-id", { ...sampleRequest, budget: "250000" })
    ).rejects.toMatchObject({
      name: "ServiceError",
      code: "NOT_FOUND",
      status: 404,
    });
  });

  it("перетворює permission-denied на ServiceError FORBIDDEN (403)", async () => {
    firestoreMocks.getDocs.mockRejectedValue({ code: "permission-denied" });

    const service = createFirebaseRequestService(validConfig);

    await expect(service.list()).rejects.toBeInstanceOf(ServiceError);
    await expect(service.list()).rejects.toMatchObject({
      code: "FORBIDDEN",
      status: 403,
    });
  });
});
