import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ApartadoSoporte from "../../../components/dashboards/modern/ApartadoSoporte";
// Mock for SendEmailSupportModal component
jest.mock(
  "../../../views/forms/SendEmailSupportForm",
  () =>
    ({ open }) =>
      open ? (
        <div data-testid="send-email-support-modal">Modal Content</div>
      ) : null
);

describe("ApartadoSoporte Component", () => {
  test("renders the DashboardCard with title and contact support text", () => {
    render(<ApartadoSoporte />);

    expect(screen.getByText("¿Algún problema?")).toBeInTheDocument();
    expect(screen.getByText("Contácte a soporte")).toBeInTheDocument();
  });

  test("renders the Fab button with the mail icon", () => {
    render(<ApartadoSoporte />);
    const fabButton = screen.getByRole("button", { name: /mail/i });
    expect(fabButton).toBeInTheDocument();
  });

  test("opens the modal when Fab button is clicked", () => {
    render(<ApartadoSoporte />);

    const fabButton = screen.getByRole("button", { name: /mail/i });
    fireEvent.click(fabButton);

    expect(screen.getByTestId("send-email-support-modal")).toBeInTheDocument();
  });

  test("closes the modal when onClose is triggered", () => {
    render(<ApartadoSoporte />);

    const fabButton = screen.getByRole("button", { name: /mail/i });
    fireEvent.click(fabButton);

    expect(screen.getByTestId("send-email-support-modal")).toBeInTheDocument();

    const closeModalButton = screen.getByRole("button", { name: /close/i });
    fireEvent.click(closeModalButton);

    expect(
      screen.queryByTestId("send-email-support-modal")
    ).not.toBeInTheDocument();
  });
});
