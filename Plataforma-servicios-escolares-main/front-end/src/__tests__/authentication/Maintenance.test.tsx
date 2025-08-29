import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";
import Maintenance from "../../views/authentication/Maintenance";
import "@testing-library/jest-dom";

describe("Maintenance Component", () => {
  test("renders maintenance image, heading, and message", () => {
    render(
      <MemoryRouter>
        <Maintenance />
      </MemoryRouter>
    );

    expect(screen.getByAltText("404")).toBeInTheDocument();
    expect(screen.getByText("Maintenance Mode!!!")).toBeInTheDocument();
    expect(
      screen.getByText("Website is Under Construction. Check back later!")
    ).toBeInTheDocument();
  });

  test("renders a button that links back to the home page", () => {
    render(
      <MemoryRouter>
        <Maintenance />
      </MemoryRouter>
    );

    const button = screen.getByRole("button", { name: /Go Back to Home/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("href", "/");
  });

  test("button navigates to home page on click", () => {
    render(
      <MemoryRouter>
        <Maintenance />
      </MemoryRouter>
    );

    const button = screen.getByRole("button", { name: /Go Back to Home/i });
    userEvent.click(button);

    // Check that the button has the correct href, as navigation would be handled by the router in a full app
    expect(button.closest("a")).toHaveAttribute("href", "/");
  });
});
