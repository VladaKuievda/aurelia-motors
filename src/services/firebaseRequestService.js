import { getApps, initializeApp } from "firebase/app";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { ServiceError } from "./ServiceError";
import { toRequest, toRequestInput, toRequestList } from "./requestContract";

const COLLECTION_NAME = "requests";

function checkAborted(signal) {
  if (signal?.aborted) {
    throw new DOMException("Запит скасовано", "AbortError");
  }
}

function mapFirestoreError(err, fallback) {
  if (err instanceof ServiceError || err?.name === "AbortError") {
    return err;
  }

  const code = err?.code || "FIRESTORE_ERROR";
  if (code === "permission-denied") {
    return new ServiceError("Немає прав доступу до Cloud Firestore.", {
      code: "FORBIDDEN",
      status: 403,
    });
  }
  if (code === "not-found") {
    return new ServiceError("Заявку не знайдено у Firestore.", {
      code: "NOT_FOUND",
      status: 404,
    });
  }
  if (code === "unavailable") {
    return new ServiceError("Cloud Firestore тимчасово недоступний.", {
      code: "SERVICE_UNAVAILABLE",
      status: 503,
    });
  }

  return new ServiceError(fallback, { code: String(code) });
}

/**
 * Створює сервіс заявок поверх Cloud Firestore із тим самим контрактом, що mock і api.
 */
export function createFirebaseRequestService(firebaseConfig) {
  const required = ["apiKey", "authDomain", "projectId", "appId"];
  const missing = required.filter((key) => !firebaseConfig?.[key]);
  if (missing.length > 0) {
    throw new Error(
      `Для VITE_DATA_SOURCE=firebase задайте змінні: ${missing.join(", ")}.`
    );
  }

  const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const requestsCol = collection(db, COLLECTION_NAME);

  return {
    async list(signal) {
      checkAborted(signal);
      try {
        const snapshot = await getDocs(
          query(requestsCol, orderBy("createdAtISO", "desc"))
        );
        checkAborted(signal);
        const items = snapshot.docs.map((item) => ({
          ...item.data(),
          id: item.id,
        }));
        return toRequestList(items);
      } catch (err) {
        throw mapFirestoreError(err, "Не вдалося завантажити заявки з Firestore.");
      }
    },

    async create(draft, signal) {
      checkAborted(signal);
      const clean = toRequestInput(draft);
      const now = new Date();
      const payload = {
        ...clean,
        createdAt: now.toLocaleString("uk-UA"),
        createdAtISO: now.toISOString(),
      };

      try {
        const docRef = await addDoc(requestsCol, payload);
        checkAborted(signal);
        return toRequest({ ...payload, id: docRef.id });
      } catch (err) {
        throw mapFirestoreError(err, "Не вдалося створити заявку у Firestore.");
      }
    },

    async update(id, draft, signal) {
      checkAborted(signal);
      const clean = toRequestInput(draft);
      const ref = doc(db, COLLECTION_NAME, id);

      try {
        const existing = await getDoc(ref);
        checkAborted(signal);
        if (!existing.exists()) {
          throw new ServiceError(`Заявку #${id} не знайдено.`, {
            code: "NOT_FOUND",
            status: 404,
          });
        }

        const updatedAt = new Date().toLocaleString("uk-UA");
        await updateDoc(ref, { ...clean, updatedAt });
        checkAborted(signal);
        return toRequest({
          ...existing.data(),
          ...clean,
          id,
          updatedAt,
        });
      } catch (err) {
        throw mapFirestoreError(err, "Не вдалося оновити заявку у Firestore.");
      }
    },

    async remove(id, signal) {
      checkAborted(signal);
      const ref = doc(db, COLLECTION_NAME, id);

      try {
        const existing = await getDoc(ref);
        checkAborted(signal);
        if (!existing.exists()) {
          throw new ServiceError(`Заявку #${id} не знайдено.`, {
            code: "NOT_FOUND",
            status: 404,
          });
        }

        await deleteDoc(ref);
        checkAborted(signal);
        return { id };
      } catch (err) {
        throw mapFirestoreError(err, "Не вдалося видалити заявку у Firestore.");
      }
    },
  };
}
