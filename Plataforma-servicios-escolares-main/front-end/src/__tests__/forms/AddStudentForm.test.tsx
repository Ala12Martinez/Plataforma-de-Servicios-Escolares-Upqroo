import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import createStudent from "../../_mockApis/api/createStudent";
import AddStudentForm from "../../views/forms/AddStudentForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/createStudent");

describe("AddStudentForm", () => {
  const handleClose = jest.fn();
  const mockToken = "testToken";
  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", mockToken);
  });

  test("renders AddStudentForm with initial inputs", () => {
    render(<AddStudentForm open={true} handleClose={handleClose} />);

    expect(screen.getByLabelText("Matrícula")).toBeInTheDocument();
    expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
    expect(screen.getByLabelText("Apellido paterno")).toBeInTheDocument();
    expect(screen.getByLabelText("Apellido materno")).toBeInTheDocument();
    expect(screen.getByLabelText("Correo")).toBeInTheDocument();
    expect(screen.getByLabelText("Carrera")).toBeInTheDocument();
    expect(screen.getByLabelText("Periodo de inicio")).toBeInTheDocument();
    expect(screen.getByLabelText("Género")).toBeInTheDocument();
  });

  test("displays error message when email is missing", () => {
    render(<AddStudentForm open={true} handleClose={handleClose} />);

    fireEvent.click(screen.getByText("Guardar"));
    expect(
      screen.getByText("El campo de correo es obligatorio.")
    ).toBeInTheDocument();
  });

  test("submits form successfully and displays success message", async () => {
    (createStudent as jest.Mock).mockResolvedValue({ success: true });

    render(<AddStudentForm open={true} handleClose={handleClose} />);

    fireEvent.change(screen.getByLabelText("Correo"), {
      target: { value: "test@test.com" },
    });
    fireEvent.change(screen.getByLabelText("Matrícula"), {
      target: { value: "12345" },
    });
    fireEvent.change(screen.getByLabelText("Nombre"), {
      target: { value: "John" },
    });
    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() => expect(createStudent).toHaveBeenCalled());
    await waitFor(() =>
      expect(
        screen.getByText("Alumno agregado correctamente!")
      ).toBeInTheDocument()
    );
  });

  test("displays error message on submit failure", async () => {
    (createStudent as jest.Mock).mockRejectedValue(
      new Error("Failed to add student")
    );

    render(<AddStudentForm open={true} handleClose={handleClose} />);

    fireEvent.change(screen.getByLabelText("Correo"), {
      target: { value: "test@test.com" },
    });
    fireEvent.change(screen.getByLabelText("Matrícula"), {
      target: { value: "12345" },
    });
    fireEvent.change(screen.getByLabelText("Nombre"), {
      target: { value: "John" },
    });
    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() => expect(createStudent).toHaveBeenCalled());
    await waitFor(() =>
      expect(
        screen.getByText("Hubo un error al guardar al alumno.")
      ).toBeInTheDocument()
    );
  });

  test("closes dialog on close button click", () => {
    render(<AddStudentForm open={true} handleClose={handleClose} />);

    fireEvent.click(screen.getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
  });
});
