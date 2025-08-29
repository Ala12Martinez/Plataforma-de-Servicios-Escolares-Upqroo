import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import deleteStudent from "../../_mockApis/api/deleteStudent";
import { BrowserRouter } from "react-router-dom";
import DeleteStudentForm from "../../views/forms/DeleteStudentForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/deleteStudent");

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
}));

describe("DeleteStudentForm", () => {
  const handleClose = jest.fn();
  const mockStudentId = "12345";
  const mockToken = "testToken";
  const navigate = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", mockToken);
    (
      jest.requireMock("react-router-dom").useNavigate as jest.Mock
    ).mockReturnValue(navigate);
  });

  test("renders DeleteStudentForm with confirmation message", () => {
    render(
      <BrowserRouter>
        <DeleteStudentForm
          open={true}
          handleClose={handleClose}
          studentId={mockStudentId}
        />
      </BrowserRouter>
    );

    expect(
      screen.getByText("¿Estás seguro de que quieres eliminar este alumno?")
    ).toBeInTheDocument();
  });

  test("calls deleteStudent API on Accept button click and shows success message", async () => {
    (deleteStudent as jest.Mock).mockResolvedValue({ status: 200 });

    render(
      <BrowserRouter>
        <DeleteStudentForm
          open={true}
          handleClose={handleClose}
          studentId={mockStudentId}
        />
      </BrowserRouter>
    );

    fireEvent.click(screen.getByText("Aceptar"));

    expect(screen.getByText("Eliminando alumno...")).toBeInTheDocument();

    await waitFor(() =>
      expect(deleteStudent).toHaveBeenCalledWith(mockStudentId, mockToken)
    );
    expect(
      screen.getByText("Alumno eliminado correctamente!")
    ).toBeInTheDocument();
  });

  test("displays error message on API failure", async () => {
    (deleteStudent as jest.Mock).mockRejectedValue(new Error("Delete failed"));

    render(
      <BrowserRouter>
        <DeleteStudentForm
          open={true}
          handleClose={handleClose}
          studentId={mockStudentId}
        />
      </BrowserRouter>
    );

    fireEvent.click(screen.getByText("Aceptar"));

    expect(screen.getByText("Eliminando alumno...")).toBeInTheDocument();

    await waitFor(() =>
      expect(deleteStudent).toHaveBeenCalledWith(mockStudentId, mockToken)
    );
    expect(
      screen.getByText("Hubo un error al eliminar al alumno.")
    ).toBeInTheDocument();
  });

  test("closes dialog on Cancel button click", () => {
    render(
      <BrowserRouter>
        <DeleteStudentForm
          open={true}
          handleClose={handleClose}
          studentId={mockStudentId}
        />
      </BrowserRouter>
    );

    fireEvent.click(screen.getByText("Cancelar"));
    expect(handleClose).toHaveBeenCalled();
  });

  test("closes dialog and navigates after success", async () => {
    (deleteStudent as jest.Mock).mockResolvedValue({ status: 200 });

    render(
      <BrowserRouter>
        <DeleteStudentForm
          open={true}
          handleClose={handleClose}
          studentId={mockStudentId}
        />
      </BrowserRouter>
    );

    fireEvent.click(screen.getByText("Aceptar"));

    await waitFor(() =>
      expect(
        screen.getByText("Alumno eliminado correctamente!")
      ).toBeInTheDocument()
    );

    fireEvent.click(screen.getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
    expect(navigate).toHaveBeenCalledWith("/dashboard/students");
  });
});
