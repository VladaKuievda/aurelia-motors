/*
 * Кореневий компонент AURELIA MOTORS.
 * Налаштування маршрутизації для головної сторінки
 * та інтерактивного 3D шоуруму.
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import HomePage from "./pages/HomePage";
import ShowroomPage from "./pages/ShowroomPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout>
              <HomePage />
            </AppLayout>
          }
        />
        <Route path="/model/:slug" element={<ShowroomPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
