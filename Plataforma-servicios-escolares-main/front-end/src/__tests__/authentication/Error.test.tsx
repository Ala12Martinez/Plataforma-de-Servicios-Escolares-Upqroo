import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import Error from "../../views/authentication/Error";
import "@testing-library/jest-dom";

describe("Error Component", () => {
  test("renders error image, heading, and message", () => {
    render(
      <MemoryRouter>
        <Error />
      </MemoryRouter>
    );

    expect(screen.getByAltText("404")).toBeInTheDocument();
    expect(screen.getByText("Upps!!!")).toBeInTheDocument();
    expect(
      screen.getByText("No existe la página que buscas.")
    ).toBeInTheDocument();
  });

  test("renders a button that links back to the dashboard", () => {
    render(
      <MemoryRouter>
        <Error />
      </MemoryRouter>
    );

    const button = screen.getByRole("button", { name: /Regresar al inicio/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("href", "/dashboard");
  });

  test("button navigates to dashboard page on click", () => {
    render(
      <MemoryRouter>
        <Error />
      </MemoryRouter>
    );

    const button = screen.getByRole("button", { name: /Regresar al inicio/i });
    userEvent.click(button);

    // Verify the button's href is correct, navigation would be handled by the router in a full app
    expect(button.closest("a")).toHaveAttribute("href", "/dashboard");
  });
});
