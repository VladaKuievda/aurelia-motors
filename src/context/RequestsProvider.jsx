import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { RequestsContext } from "./RequestsContext";
import { requestService } from "../services/requestService";
import { ServiceError, errorMessage } from "../services/ServiceError";

export default function RequestsProvider({ children }) {
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [isMutating, setIsMutating] = useState(false);
  const [notice, setNotice] = useState("");

  const readVersionRef = useRef(0);
  const readAbortRef = useRef(null);
  const mutationLockRef = useRef(false);
  const aliveRef = useRef(true);

  const dismissNotice = useCallback(() => setNotice(""), []);

  const reload = useCallback(async () => {
    readAbortRef.current?.abort();
    const controller = new AbortController();
    readAbortRef.current = controller;
    const version = ++readVersionRef.current;

    setStatus("loading");
    setError("");

    try {
      const list = await requestService.list(controller.signal);
      if (!aliveRef.current || version !== readVersionRef.current) return;
      setRequests(list);
      setStatus("success");
    } catch (err) {
      if (err?.name === "AbortError") return;
      if (!aliveRef.current || version !== readVersionRef.current) return;
      setError(errorMessage(err));
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    aliveRef.current = true;
    const controller = new AbortController();
    readAbortRef.current = controller;
    const version = ++readVersionRef.current;

    requestService
      .list(controller.signal)
      .then((list) => {
        if (!aliveRef.current || version !== readVersionRef.current) return;
        setRequests(list);
        setStatus("success");
      })
      .catch((err) => {
        if (err?.name === "AbortError") return;
        if (!aliveRef.current || version !== readVersionRef.current) return;
        setError(errorMessage(err));
        setStatus("error");
      });

    return () => {
      aliveRef.current = false;
      readAbortRef.current?.abort();
    };
  }, []);

  const runMutation = useCallback(async (action, fallbackMsg) => {
    if (mutationLockRef.current) {
      return {
        success: false,
        message: "Зачекайте завершення попередньої операції.",
      };
    }

    mutationLockRef.current = true;
    setIsMutating(true);

    try {
      return await action();
    } catch (err) {
      if (err instanceof ServiceError && err.errors) {
        return {
          success: false,
          message: err.message,
          errors: err.errors,
        };
      }
      return {
        success: false,
        message: errorMessage(err) || fallbackMsg,
      };
    } finally {
      mutationLockRef.current = false;
      if (aliveRef.current) {
        setIsMutating(false);
      }
    }
  }, []);

  const createRequest = useCallback(
    (draft) =>
      runMutation(async () => {
        const created = await requestService.create(draft);
        if (!aliveRef.current) return { success: true, request: created };
        setRequests((prev) => [created, ...prev]);
        setStatus("success");
        setError("");
        return { success: true, request: created };
      }, "Не вдалося створити заявку."),
    [runMutation]
  );

  const updateRequest = useCallback(
    (id, draft) =>
      runMutation(async () => {
        const updated = await requestService.update(id, draft);
        if (!aliveRef.current) return { success: true, request: updated };
        setRequests((prev) =>
          prev.map((item) => (item.id === id ? updated : item))
        );
        return { success: true, request: updated };
      }, "Не вдалося оновити заявку."),
    [runMutation]
  );

  const deleteRequest = useCallback(
    (id) =>
      runMutation(async () => {
        await requestService.remove(id);
        if (!aliveRef.current) return { success: true };
        setRequests((prev) => prev.filter((item) => item.id !== id));
        return { success: true };
      }, "Не вдалося видалити заявку."),
    [runMutation]
  );

  const getAll = useCallback(() => requests, [requests]);

  const getById = useCallback(
    (id) => requests.find((item) => item.id === id),
    [requests]
  );

  const value = useMemo(
    () => ({
      requests,
      status,
      error,
      isMutating,
      notice,
      dismissNotice,
      reload,
      getAll,
      getById,
      createRequest,
      updateRequest,
      deleteRequest,
    }),
    [
      requests,
      status,
      error,
      isMutating,
      notice,
      dismissNotice,
      reload,
      getAll,
      getById,
      createRequest,
      updateRequest,
      deleteRequest,
    ]
  );

  return (
    <RequestsContext.Provider value={value}>
      {children}
    </RequestsContext.Provider>
  );
}
