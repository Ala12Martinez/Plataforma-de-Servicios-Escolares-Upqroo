import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Modern from "../../views/apps/user-profile/Users";
import "@testing-library/jest-dom";
// Mock child components and API functions
jest.mock(
  "../../views/forms/AddUserForm",
  () =>
    ({ open }) =>
      open ? <div data-testid="add-user-form">Add User Form</div> : null
);

jest.mock(
  "../../views/forms/EditUserForm",
  () =>
    ({ open, user }) =>
      open ? (
        <div data-testid="edit-user-form">Edit User Form - {user?.email}</div>
      ) : null
);

jest.mock(
  "../../views/forms/DeleteUserForm",
  () =>
    ({ open, user }) =>
      open ? (
        <div data-testid="delete-user-form">
          Delete User Form - {user?.email}
        </div>
      ) : null
);

jest.mock("../../_mockApis/api/users/getUsers", () => ({
  fetchUsers: jest.fn().mockResolvedValue([
    { id: 1, email: "test@example.com", role: "admin" },
    { id: 2, email: "user@example.com", role: "user" },
  ]),
}));

describe("Modern Component", () => {
  const renderComponent = () =>
    render(
      <BrowserRouter>
        <Modern />
      </BrowserRouter>
    );

  test("renders user list with fetched data", async () => {
    renderComponent();

    // Wait for the data to be displayed
    const userRows = await screen.findAllByRole("row");
    expect(userRows).toHaveLength(3); // Including the header row
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
    expect(screen.getByText("user@example.com")).toBeInTheDocument();
  });

  test("opens AddUserForm when 'Agregar' button is clicked", () => {
    renderComponent();
    fireEvent.click(screen.getByText("Agregar"));
    expect(screen.getByTestId("add-user-form")).toBeInTheDocument();
  });

  test("opens EditUserForm when 'Editar' button is clicked", async () => {
    renderComponent();
    const editButton = await screen.findAllByText("Editar");
    fireEvent.click(editButton[0]);
    expect(screen.getByTestId("edit-user-form")).toHaveTextContent(
      "Edit User Form - test@example.com"
    );
  });

  test("opens DeleteUserForm when 'Eliminar' button is clicked", async () => {
    renderComponent();
    const deleteButton = await screen.findAllByText("Eliminar");
    fireEvent.click(deleteButton[0]);
    expect(screen.getByTestId("delete-user-form")).toHaveTextContent(
      "Delete User Form - test@example.com"
    );
  });

  test("updates user list when a user is edited", async () => {
    renderComponent();

    // Trigger edit
    const editButton = await screen.findAllByText("Editar");
    fireEvent.click(editButton[0]);

    // Assuming `onUserUpdated` callback is triggered with updated user data
    const updatedUser = { id: 1, email: "updated@example.com", role: "admin" };
    const onUserUpdated = jest.fn();
    onUserUpdated(updatedUser);

    // Check if the user list updates
    expect(await screen.findByText("updated@example.com")).toBeInTheDocument();
  });
});
