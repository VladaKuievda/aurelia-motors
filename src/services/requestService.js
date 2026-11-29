import { createApiRequestService } from "./apiRequestService";
import { createFirebaseRequestService } from "./firebaseRequestService";
import { mockRequestService } from "./mockRequestService";

const dataSource = (import.meta.env.VITE_DATA_SOURCE || "mock").trim();
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "").trim();

function readFirebaseConfig() {
  return {
    apiKey: (import.meta.env.VITE_FIREBASE_API_KEY || "").trim(),
    authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "").trim(),
    projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID || "").trim(),
    storageBucket: (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "").trim(),
    messagingSenderId: (
      import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || ""
    ).trim(),
    appId: (import.meta.env.VITE_FIREBASE_APP_ID || "").trim(),
  };
}

function createRequestService() {
  if (dataSource === "api") {
    if (!apiBaseUrl) {
      throw new Error(
        "VITE_API_BASE_URL обов'язкова при VITE_DATA_SOURCE=api."
      );
    }
    return createApiRequestService(apiBaseUrl);
  }

  if (dataSource === "firebase") {
    return createFirebaseRequestService(readFirebaseConfig());
  }

  return mockRequestService;
}

export const requestService = createRequestService();
