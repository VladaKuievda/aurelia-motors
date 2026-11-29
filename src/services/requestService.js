import { createApiRequestService } from "./apiRequestService";
import { mockRequestService } from "./mockRequestService";

const dataSource = (import.meta.env.VITE_DATA_SOURCE || "mock").trim();
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").trim();

function createRequestService() {
  if (dataSource === "api") {
    if (!apiBaseUrl) {
      throw new Error(
        "VITE_API_BASE_URL обов'язкова при VITE_DATA_SOURCE=api."
      );
    }
    return createApiRequestService(apiBaseUrl);
  }

  return mockRequestService;
}

export const requestService = createRequestService();
