import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";
import RequestForm from "./RequestForm";

function Harness({ onSubmit, isSubmitting = false, initialBudget = "250000" }) {
  const [draft, setDraft] = useState({
    carId: 1,
    totalPrice: 185000,
    style: "Minimal Signature",
    name: "",
    email: "",
    budget: initialBudget,
    monogram: "",
    description: "",
    needConsultation: false,
  });

  return (
    <RequestForm
      draft={draft}
      onChange={(field, value) =>
        setDraft((prev) => ({ ...prev, [field]: value }))
      }
      onSubmit={onSubmit}
      onCancel={() => {}}
      isSubmitting={isSubmitting}
    />
  );
}

describe("RequestForm", () => {
  it("не викликає onSubmit при некоректних полях і показує пояснення", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<Harness onSubmit={onSubmit} />);
    await user.click(
      screen.getByRole("button", { name: /Надіслати заявку в ательє/i })
    );

    expect(onSubmit).not.toHaveBeenCalled();
    expect(
      screen.getByText(/Перевірте правильність введених даних/i)
    ).toBeInTheDocument();
  });

  it("передає валідні дані в onSubmit після заповнення полів", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<Harness onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText(/Ваше ім'я/i), "Вікторія");
    await user.type(screen.getByLabelText(/Електронна пошта/i), "v@aurelia.ua");
    await user.click(
      screen.getByRole("button", { name: /Надіслати заявку в ательє/i })
    );

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0].name).toBe("Вікторія");
  });

  it("блокує поля й кнопку під час isSubmitting", () => {
    const onSubmit = vi.fn();
    render(<Harness onSubmit={onSubmit} isSubmitting={true} />);

    const submitBtn = screen.getByRole("button", { name: /Надсилання/i });
    expect(submitBtn).toBeDisabled();
    expect(
      screen.getByLabelText(/Ваше ім'я/i).closest("fieldset")
    ).toBeDisabled();
  });
});
