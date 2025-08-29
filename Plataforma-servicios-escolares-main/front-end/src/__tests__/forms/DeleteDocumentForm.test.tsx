import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import deleteDocument from "../../_mockApis/api/documents/deleteDocument";
import DeleteDocumentForm from "../../views/forms/DeleteDocumentForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/documents/deleteDocument");

describe("DeleteDocumentForm", () => {
  const handleClose = jest.fn();
  const mockStudentId = "12345";
  const mockDocumentType = "transcript";
  const mockToken = "testToken";

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", mockToken);
  });

  test("renders DeleteDocumentForm with confirmation message", () => {
    render(
      <DeleteDocumentForm
        open={true}
        handleClose={handleClose}
        studentId={mockStudentId}
        documentType={mockDocumentType}
      />
    );

    expect(
      screen.getByText("¿Estás seguro de que quieres eliminar este documento?")
    ).toBeInTheDocument();
  });

  test("calls deleteDocument API on Accept button click and shows success message", async () => {
    (deleteDocument as jest.Mock).mockResolvedValue({ status: 200 });

    render(
      <DeleteDocumentForm
        open={true}
        handleClose={handleClose}
        studentId={mockStudentId}
        documentType={mockDocumentType}
      />
    );

    fireEvent.click(screen.getByText("Aceptar"));

    expect(screen.getByText("Eliminando documento...")).toBeInTheDocument();
    await waitFor(() =>
      expect(deleteDocument).toHaveBeenCalledWith(
        mockStudentId,
        mockDocumentType,
        mockToken
      )
    );
    expect(
      screen.getByText("Documento eliminado correctamente!")
    ).toBeInTheDocument();
  });

  test("displays error message on API failure", async () => {
    (deleteDocument as jest.Mock).mockRejectedValue(new Error("Delete failed"));

    render(
      <DeleteDocumentForm
        open={true}
        handleClose={handleClose}
        studentId={mockStudentId}
        documentType={mockDocumentType}
      />
    );

    fireEvent.click(screen.getByText("Aceptar"));

    expect(screen.getByText("Eliminando documento...")).toBeInTheDocument();
    await waitFor(() =>
      expect(deleteDocument).toHaveBeenCalledWith(
        mockStudentId,
        mockDocumentType,
        mockToken
      )
    );
    expect(
      screen.getByText("Hubo un error al eliminar el documento.")
    ).toBeInTheDocument();
  });

  test("closes dialog on Cancel button click", () => {
    render(
      <DeleteDocumentForm
        open={true}
        handleClose={handleClose}
        studentId={mockStudentId}
        documentType={mockDocumentType}
      />
    );

    fireEvent.click(screen.getByText("Cancelar"));
    expect(handleClose).toHaveBeenCalled();
  });

  test("closes dialog on Close button click after success or error", async () => {
    (deleteDocument as jest.Mock).mockResolvedValue({ status: 200 });

    render(
      <DeleteDocumentForm
        open={true}
        handleClose={handleClose}
        studentId={mockStudentId}
        documentType={mockDocumentType}
      />
    );

    fireEvent.click(screen.getByText("Aceptar"));
    await waitFor(() => screen.getByText("Documento eliminado correctamente!"));

    fireEvent.click(screen.getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
  });
});
