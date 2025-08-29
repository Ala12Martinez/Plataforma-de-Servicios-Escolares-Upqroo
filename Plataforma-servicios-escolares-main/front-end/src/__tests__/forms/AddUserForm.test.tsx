import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import createUser from "../../_mockApis/api/users/createUser";
import AddUserForm from "../../views/forms/AddUserForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/users/createUser");

describe("AddUserForm", () => {
  const handleClose = jest.fn();
  const mockToken = "testToken";

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", mockToken);
  });

  test("renders AddUserForm with initial inputs", () => {
    render(<AddUserForm open={true} handleClose={handleClose} />);

    expect(screen.getByLabelText("Correo")).toBeInTheDocument();
    expect(screen.getByLabelText("Rol")).toBeInTheDocument();
  });

  test("displays error message when token is missing", async () => {
    sessionStorage.removeItem("token");

    render(<AddUserForm open={true} handleClose={handleClose} />);
    fireEvent.change(screen.getByLabelText("Correo"), {
      target: { value: "test@test.com" },
    });
    fireEvent.change(screen.getByLabelText("Rol"), {
      target: { value: "user" },
    });
    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() =>
      expect(
        screen.getByText("Hubo un error al guardar al usuario.")
      ).toBeInTheDocument()
    );
  });

  test("submits form successfully and displays success message", async () => {
    (createUser as jest.Mock).mockResolvedValue({ success: true });

    render(<AddUserForm open={true} handleClose={handleClose} />);

    fireEvent.change(screen.getByLabelText("Correo"), {
      target: { value: "test@test.com" },
    });
    fireEvent.change(screen.getByLabelText("Rol"), {
      target: { value: "user" },
    });
    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() => expect(createUser).toHaveBeenCalled());
    await waitFor(() =>
      expect(
        screen.getByText("Usuario agregado correctamente!")
      ).toBeInTheDocument()
    );
  });

  test("displays error message on submit failure", async () => {
    (createUser as jest.Mock).mockRejectedValue(
      new Error("Failed to add user")
    );

    render(<AddUserForm open={true} handleClose={handleClose} />);

    fireEvent.change(screen.getByLabelText("Correo"), {
      target: { value: "test@test.com" },
    });
    fireEvent.change(screen.getByLabelText("Rol"), {
      target: { value: "admin" },
    });
    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() => expect(createUser).toHaveBeenCalled());
    await waitFor(() =>
      expect(
        screen.getByText("Hubo un error al guardar al usuario.")
      ).toBeInTheDocument()
    );
  });

  test("closes dialog on close button click", () => {
    render(<AddUserForm open={true} handleClose={handleClose} />);
    fireEvent.click(screen.getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
  });
});
