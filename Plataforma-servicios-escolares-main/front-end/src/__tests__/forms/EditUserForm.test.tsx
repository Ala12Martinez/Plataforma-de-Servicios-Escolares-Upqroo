import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { updateUser } from "../../_mockApis/api/users/patchUser";
import EditUserForm from "../../views/forms/EditUserForm";
import "@testing-library/jest-dom";

jest.mock("../../_mockApis/api/users/patchUser");

describe("EditUserForm", () => {
  const mockUser = { id: "1", email: "test@example.com", role: "user" };
  const handleClose = jest.fn();
  const onUserUpdated = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.setItem("token", "testToken");
  });

  test("renders email and role fields with initial values", () => {
    render(
      <EditUserForm
        open={true}
        handleClose={handleClose}
        user={mockUser}
        onUserUpdated={onUserUpdated}
      />
    );

    expect(screen.getByLabelText("Correo")).toHaveValue("test@example.com");
    expect(screen.getByLabelText("Rol")).toHaveValue("user");
  });

  test("updates user and calls onUserUpdated on successful save", async () => {
    const updatedUser = {
      id: "1",
      email: "updated@example.com",
      role: "admin",
    };
    (updateUser as jest.Mock).mockResolvedValue(updatedUser);

    render(
      <EditUserForm
        open={true}
        handleClose={handleClose}
        user={mockUser}
        onUserUpdated={onUserUpdated}
      />
    );

    fireEvent.change(screen.getByLabelText("Correo"), {
      target: { value: "updated@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Rol"), {
      target: { value: "admin" },
    });
    fireEvent.click(screen.getByText("Guardar"));

    expect(screen.getByText("Guardando usuario...")).toBeInTheDocument();

    await waitFor(() =>
      expect(updateUser).toHaveBeenCalledWith("testToken", "1", {
        email: "updated@example.com",
        role: "admin",
      })
    );

    await waitFor(() => {
      expect(onUserUpdated).toHaveBeenCalledWith(updatedUser);
      expect(handleClose).toHaveBeenCalled();
    });
  });

  test("displays error message on API error", async () => {
    (updateUser as jest.Mock).mockRejectedValue(new Error("Update failed"));

    render(
      <EditUserForm
        open={true}
        handleClose={handleClose}
        user={mockUser}
        onUserUpdated={onUserUpdated}
      />
    );

    fireEvent.change(screen.getByLabelText("Correo"), {
      target: { value: "updated@example.com" },
    });
    fireEvent.click(screen.getByText("Guardar"));

    expect(screen.getByText("Guardando usuario...")).toBeInTheDocument();

    await waitFor(() => expect(updateUser).toHaveBeenCalled());
    expect(
      screen.getByText("Hubo un error al guardar el usuario.")
    ).toBeInTheDocument();
  });

  test("closes dialog on Cancel button click", () => {
    render(
      <EditUserForm
        open={true}
        handleClose={handleClose}
        user={mockUser}
        onUserUpdated={onUserUpdated}
      />
    );

    fireEvent.click(screen.getByText("Cerrar"));
    expect(handleClose).toHaveBeenCalled();
  });

  test("shows error if token is missing", async () => {
    sessionStorage.removeItem("token");

    render(
      <EditUserForm
        open={true}
        handleClose={handleClose}
        user={mockUser}
        onUserUpdated={onUserUpdated}
      />
    );

    fireEvent.click(screen.getByText("Guardar"));

    await waitFor(() => {
      expect(
        screen.getByText("Hubo un error al guardar el usuario.")
      ).toBeInTheDocument();
      expect(updateUser).not.toHaveBeenCalled();
    });
  });
});
