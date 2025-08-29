import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import deleteUser from "../../_mockApis/api/deleteUser";
import DeleteUserForm from "../../views/forms/DeleteUserForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/deleteUser");

describe("DeleteUserForm", () => {
  const mockUser = { id: "1", email: "test@example.com", role: "admin" };
  const handleClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", "testToken");
  });

  test("renders confirmation message", () => {
    render(
      <DeleteUserForm open={true} handleClose={handleClose} user={mockUser} />
    );

    expect(
      screen.getByText("¿Estás seguro de que quieres eliminar el usuario?")
    ).toBeInTheDocument();
  });

  test("calls deleteUser API and shows success message on Accept button click", async () => {
    (deleteUser as jest.Mock).mockResolvedValue({ status: 200 });

    render(
      <DeleteUserForm open={true} handleClose={handleClose} user={mockUser} />
    );

    fireEvent.click(screen.getByText("Aceptar"));

    expect(screen.getByText("Eliminando usuario...")).toBeInTheDocument();

    await waitFor(() =>
      expect(deleteUser).toHaveBeenCalledWith(mockUser.id, "testToken")
    );
    expect(
      screen.getByText("Usuario eliminado correctamente!")
    ).toBeInTheDocument();
  });

  test("displays error message on API failure", async () => {
    (deleteUser as jest.Mock).mockRejectedValue(new Error("Delete failed"));

    render(
      <DeleteUserForm open={true} handleClose={handleClose} user={mockUser} />
    );

    fireEvent.click(screen.getByText("Aceptar"));

    expect(screen.getByText("Eliminando usuario...")).toBeInTheDocument();

    await waitFor(() =>
      expect(deleteUser).toHaveBeenCalledWith(mockUser.id, "testToken")
    );
    expect(
      screen.getByText("Hubo un error al eliminar al usuario.")
    ).toBeInTheDocument();
  });

  test("closes dialog on Cancel button click", () => {
    render(
      <DeleteUserForm open={true} handleClose={handleClose} user={mockUser} />
    );

    fireEvent.click(screen.getByText("Cancelar"));
    expect(handleClose).toHaveBeenCalled();
  });

  test("closes dialog and reloads page after success", async () => {
    (deleteUser as jest.Mock).mockResolvedValue({ status: 200 });

    const { getByText } = render(
      <DeleteUserForm open={true} handleClose={handleClose} user={mockUser} />
    );

    fireEvent.click(getByText("Aceptar"));

    await waitFor(() =>
      expect(
        screen.getByText("Usuario eliminado correctamente!")
      ).toBeInTheDocument()
    );

    fireEvent.click(getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
    expect(window.location.reload).toHaveBeenCalled();
  });

  test("displays an error if user ID or token is missing", () => {
    const { getByText } = render(
      <DeleteUserForm open={true} handleClose={handleClose} user={{}} />
    );

    fireEvent.click(getByText("Aceptar"));

    expect(
      screen.getByText("Hubo un error al eliminar al usuario.")
    ).toBeInTheDocument();
    expect(deleteUser).not.toHaveBeenCalled();
  });
});
