import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import UploadDocumentModal from "../../views/forms/UploadDocumentModal";
import "@testing-library/jest-dom";

describe("UploadDocumentModal Component", () => {
  const mockHandleClose = jest.fn();
  const mockUploadDocument = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders without crashing", () => {
    render(
      <UploadDocumentModal
        open={true}
        handleClose={mockHandleClose}
        studentId="123"
        documentType="pdf"
      />
    );
    expect(screen.getByText("Cargar Documento")).toBeInTheDocument();
  });

  test("allows file selection", () => {
    render(
      <UploadDocumentModal
        open={true}
        handleClose={mockHandleClose}
        studentId="123"
        documentType="pdf"
      />
    );

    const fileInput = screen.getByLabelText(/upload file/i) as HTMLInputElement;
    const file = new File(["dummy content"], "example.pdf", {
      type: "application/pdf",
    });

    fireEvent.change(fileInput, { target: { files: [file] } });
    expect(fileInput.files[0]).toStrictEqual(file);
  });

  test("displays loading message during file upload", async () => {
    render(
      <UploadDocumentModal
        open={true}
        handleClose={mockHandleClose}
        studentId="123"
        documentType="pdf"
      />
    );

    const submitButton = screen.getByText("Guardar");
    fireEvent.click(submitButton);

    expect(screen.getByText("Cargando documento...")).toBeInTheDocument();
  });

  test("displays success message after successful upload", async () => {
    mockUploadDocument.mockResolvedValueOnce({});
    render(
      <UploadDocumentModal
        open={true}
        handleClose={mockHandleClose}
        studentId="123"
        documentType="pdf"
      />
    );

    const submitButton = screen.getByText("Guardar");
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText("Documento cargado correctamente!")
      ).toBeInTheDocument();
    });
  });

  test("displays error message if upload fails", async () => {
    mockUploadDocument.mockRejectedValueOnce(new Error("Upload failed"));
    render(
      <UploadDocumentModal
        open={true}
        handleClose={mockHandleClose}
        studentId="123"
        documentType="pdf"
      />
    );

    const submitButton = screen.getByText("Guardar");
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText("Hubo un error al cargar el documento.")
      ).toBeInTheDocument();
    });
  });

  test("close button works as expected", () => {
    render(
      <UploadDocumentModal
        open={true}
        handleClose={mockHandleClose}
        studentId="123"
        documentType="pdf"
      />
    );

    const cancelButton = screen.getByText("Cancelar");
    fireEvent.click(cancelButton);
    expect(mockHandleClose).toHaveBeenCalledTimes(1);
  });
});
