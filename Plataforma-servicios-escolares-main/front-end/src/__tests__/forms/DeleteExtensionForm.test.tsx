import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import deleteExtension from "../../_mockApis/api/deleteExtension";
import DeleteExtensionForm from "../../views/forms/DeleteExtensionForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/deleteExtension");

describe("DeleteExtensionForm", () => {
  const handleClose = jest.fn();
  const mockExtensionId = "12345";
  const mockToken = "testToken";

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", mockToken);
  });

  test("renders DeleteExtensionForm with confirmation message", () => {
    render(
      <DeleteExtensionForm
        open={true}
        handleClose={handleClose}
        extensionId={mockExtensionId}
      />
    );

    expect(
      screen.getByText("¿Estás seguro de que quieres eliminar esta prorróga?")
    ).toBeInTheDocument();
  });

  test("calls deleteExtension API on Accept button click and shows success message", async () => {
    (deleteExtension as jest.Mock).mockResolvedValue({ status: 200 });

    render(
      <DeleteExtensionForm
        open={true}
        handleClose={handleClose}
        extensionId={mockExtensionId}
      />
    );

    fireEvent.click(screen.getByText("Aceptar"));

    expect(screen.getByText("Eliminando prorróga...")).toBeInTheDocument();
    await waitFor(() =>
      expect(deleteExtension).toHaveBeenCalledWith(mockExtensionId, mockToken)
    );
    expect(
      screen.getByText("Prorróga eliminada correctamente!")
    ).toBeInTheDocument();
  });

  test("displays error message on API failure", async () => {
    (deleteExtension as jest.Mock).mockRejectedValue(
      new Error("Delete failed")
    );

    render(
      <DeleteExtensionForm
        open={true}
        handleClose={handleClose}
        extensionId={mockExtensionId}
      />
    );

    fireEvent.click(screen.getByText("Aceptar"));

    expect(screen.getByText("Eliminando prorróga...")).toBeInTheDocument();
    await waitFor(() =>
      expect(deleteExtension).toHaveBeenCalledWith(mockExtensionId, mockToken)
    );
    expect(
      screen.getByText("Hubo un error al eliminar la prorróga.")
    ).toBeInTheDocument();
  });

  test("closes dialog on Cancel button click", () => {
    render(
      <DeleteExtensionForm
        open={true}
        handleClose={handleClose}
        extensionId={mockExtensionId}
      />
    );

    fireEvent.click(screen.getByText("Cancelar"));
    expect(handleClose).toHaveBeenCalled();
  });

  test("closes dialog on Close button click after success or error", async () => {
    (deleteExtension as jest.Mock).mockResolvedValue({ status: 200 });

    render(
      <DeleteExtensionForm
        open={true}
        handleClose={handleClose}
        extensionId={mockExtensionId}
      />
    );

    fireEvent.click(screen.getByText("Aceptar"));
    await waitFor(() => screen.getByText("Prorróga eliminada correctamente!"));

    fireEvent.click(screen.getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
  });
});
