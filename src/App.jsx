/*
 * Кореневий компонент AURELIA MOTORS.
 * Лабораторна робота №3.1.
 * Маршрутизація із захистом незбережених змін.
 */

import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
  Navigate,
} from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import HomePage from "./pages/HomePage";
import CatalogPage from "./pages/CatalogPage";
import AtelierPage from "./pages/AtelierPage";
import ShowroomPage from "./pages/ShowroomPage";

import RequestsLayout from "./pages/requests/RequestsLayout";
import RequestsListPage from "./pages/requests/RequestsListPage";
import RequestCreatePage from "./pages/requests/RequestCreatePage";
import RequestEditPage from "./pages/requests/RequestEditPage";
import RequestDetailsPage from "./pages/requests/RequestDetailsPage";

import "./App.css";

// Створення маршрутизатора
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* Основне компонування сайту */}
      <Route path="/" element={<AppLayout />}>

        <Route index element={<HomePage />} />

        <Route
          path="catalog"
          element={<CatalogPage />}
        />

        <Route
          path="atelier"
          element={<AtelierPage />}
        />

        {/* Вкладені маршрути заявок */}
        <Route
          path="requests"
          element={<RequestsLayout />}
        >
          <Route
            index
            element={<RequestsListPage />}
          />

          <Route
            path="new"
            element={<RequestCreatePage />}
          />

          <Route
            path=":id"
            element={<RequestDetailsPage />}
          />

          <Route
            path=":id/edit"
            element={<RequestEditPage />}
          />
        </Route>

      </Route>

      {/* Повноекранний 3D-шоурум */}
      <Route
        path="/model/:slug"
        element={<ShowroomPage />}
      />

      {/* Невідомі адреси */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </>
  )
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;