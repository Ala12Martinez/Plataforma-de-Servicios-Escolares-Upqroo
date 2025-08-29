import { render, screen, fireEvent } from "@testing-library/react";
import LoadExtensionModal from "../../views/forms/LoadStudentExtension";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";

describe("LoadExtensionModal Component", () => {
  const mockHandleClose = jest.fn();
  const mockStudentId = "12345";
  const mockToken = "mock-token";

  beforeEach(() => {
    sessionStorage.setItem("token", mockToken);
  });

  afterEach(() => {
    sessionStorage.clear();
  });

  test("renders input fields and buttons", () => {
    render(
      <LoadExtensionModal
        open={true}
        handleClose={mockHandleClose}
        studentId={mockStudentId}
      />
    );

    // Check if Date and File input fields are rendered
    expect(screen.getByLabelText(/Fecha de Expiración/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Seleccionar prórroga/i)).toBeInTheDocument();

    // Check if action buttons are rendered
    expect(screen.getByText("Guardar")).toBeInTheDocument();
    expect(screen.getByText("Cerrar")).toBeInTheDocument();
  });

  test("handles date input change", () => {
    render(
      <LoadExtensionModal
        open={true}
        handleClose={mockHandleClose}
        studentId={mockStudentId}
      />
    );

    const dateInput = screen.getByLabelText(/Fecha de Expiración/i);
    userEvent.type(dateInput, "2024-12-31");
    expect(dateInput).toHaveValue("2024-12-31");
  });

  test("triggers alert if form is submitted without required fields", () => {
    window.alert = jest.fn();

    render(
      <LoadExtensionModal
        open={true}
        handleClose={mockHandleClose}
        studentId={mockStudentId}
      />
    );

    const submitButton = screen.getByText("Guardar");
    fireEvent.click(submitButton);

    // Verify alert is called when required fields are missing
    expect(window.alert).toHaveBeenCalledWith(
      "Por favor, selecciona un archivo y una fecha de expiración."
    );
  });

  test("calls handleClose when 'Cerrar' button is clicked", () => {
    render(
      <LoadExtensionModal
        open={true}
        handleClose={mockHandleClose}
        studentId={mockStudentId}
      />
    );

    const closeButton = screen.getByText("Cerrar");
    fireEvent.click(closeButton);

    // Verify handleClose is called
    expect(mockHandleClose).toHaveBeenCalledTimes(1);
  });

  test("displays loading indicator on submit and disables button", async () => {
    render(
      <LoadExtensionModal
        open={true}
        handleClose={mockHandleClose}
        studentId={mockStudentId}
      />
    );

    const fileInput = screen.getByLabelText(/Seleccionar prórroga/i);
    const dateInput = screen.getByLabelText(/Fecha de Expiración/i);
    const submitButton = screen.getByText("Guardar");

    // Set file and date inputs
    fireEvent.change(fileInput, {
      target: {
        files: [new File(["test"], "test.pdf", { type: "application/pdf" })],
      },
    });
    userEvent.type(dateInput, "2024-12-31");

    fireEvent.click(submitButton);

    // Check for loading state
    expect(submitButton).toHaveTextContent("Guardando...");
    expect(submitButton).toBeDisabled();
  });
});
