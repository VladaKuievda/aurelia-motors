import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import CarSelectionProvider from "./context/CarSelectionProvider";
import RequestsProvider from "./context/RequestsProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CarSelectionProvider>
      <RequestsProvider>
        <App />
      </RequestsProvider>
    </CarSelectionProvider>
  </StrictMode>
);