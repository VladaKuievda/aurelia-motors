import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  createMemoryRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RequestsProvider from "../../context/RequestsProvider";
import { ServiceError } from "../../services/ServiceError";
import { requestService } from "../../services/requestService";
import { createDeferred, sampleRequest } from "../../test/testHelpers";
import RequestsLayout from "./RequestsLayout";
import RequestsListPage from "./RequestsListPage";
import RequestEditPage from "./RequestEditPage";

vi.mock("../../services/requestService", () => ({
  requestService: {
    list: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}));

function renderRequestsApp(initialPath = "/requests") {
  const router = createMemoryRouter(
    createRoutesFromElements(
      <Route path="/requests" element={<RequestsLayout />}>
        <Route index element={<RequestsListPage />} />
        <Route path=":id/edit" element={<RequestEditPage />} />
      </Route>
    ),
    { initialEntries: [initialPath] }
  );

  return render(
    <RequestsProvider>
      <RouterProvider router={router} />
    </RequestsProvider>
  );
}

describe("Requests integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("відображає loading, помилку, повторний запит і відновлення списку", async () => {
    const user = userEvent.setup();
    const firstLoad = createDeferred();
    requestService.list.mockReturnValueOnce(firstLoad.promise);

    renderRequestsApp();
    expect(screen.getByText(/Завантаження заявок/i)).toBeInTheDocument();

    firstLoad.reject(
      new ServiceError("Сервіс тимчасово недоступний.", {
        code: "SERVICE_UNAVAILABLE",
        status: 503,
      })
    );

    expect(
      await screen.findByText(/Сервіс тимчасово недоступний/i)
    ).toBeInTheDocument();

    requestService.list.mockResolvedValueOnce([sampleRequest]);
    await user.click(
      screen.getByRole("button", { name: /Спробувати ще раз/i })
    );

    expect(await screen.findByText(/#AM-1001/i)).toBeInTheDocument();
  });

  it("показує порожній стан, коли сервіс повернув порожній масив", async () => {
    requestService.list.mockResolvedValueOnce([]);

    renderRequestsApp();

    expect(
      await screen.findByText(/У вас поки немає заявок/i)
    ).toBeInTheDocument();
  });

  it("зберігає чернетку при відмові редагування та видаляє після підтвердження", async () => {
    const user = userEvent.setup();
    requestService.list.mockResolvedValueOnce([sampleRequest]);
    requestService.update.mockRejectedValueOnce(
      new ServiceError("Конфлікт збереження", { code: "CONFLICT", status: 409 })
    );

    renderRequestsApp("/requests/AM-1001/edit");
    const nameInput = await screen.findByLabelText(/Ваше ім'я/i);
    await user.clear(nameInput);
    await user.type(nameInput, "Оновлене Ім'я");
    await user.click(screen.getByRole("button", { name: /Зберегти зміни/i }));

    expect(await screen.findByText(/Конфлікт збереження/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Ваше ім'я/i)).toHaveValue("Оновлене Ім'я");

    vi.restoreAllMocks();
    requestService.list.mockResolvedValueOnce([sampleRequest]);
    requestService.remove.mockResolvedValueOnce({ id: "AM-1001" });
    vi.spyOn(window, "confirm").mockReturnValue(true);

    renderRequestsApp("/requests");
    await user.click(await screen.findByRole("button", { name: /Видалити/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Заявку #AM-1001 успішно видалено/i)
      ).toBeInTheDocument();
    });
  });
});
