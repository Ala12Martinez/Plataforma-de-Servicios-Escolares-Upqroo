import { render, screen } from "@testing-library/react";
import Social from "../../../components/dashboards/modern/Bienvenida";
import "@testing-library/jest-dom";
// Mock for the image import to prevent issues with file loading
jest.mock(
  "../../../assets/images/profile/user-1.jpg",
  () => "mocked-profile-image.jpg"
);

describe("Social Component", () => {
  test("renders the welcome text", () => {
    render(<Social />);
    expect(screen.getByText("Bienvenido!")).toBeInTheDocument();
  });

  test("displays the current date", () => {
    render(<Social />);
    const today = new Date();
    const formattedDate = today.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    expect(screen.getByText(formattedDate)).toBeInTheDocument();
  });

  test("renders the profile image", () => {
    render(<Social />);
    const avatar = screen.getByRole("img", {
      name: /mocked-profile-image.jpg/i,
    });
    expect(avatar).toHaveAttribute("src", "mocked-profile-image.jpg");
  });
});
