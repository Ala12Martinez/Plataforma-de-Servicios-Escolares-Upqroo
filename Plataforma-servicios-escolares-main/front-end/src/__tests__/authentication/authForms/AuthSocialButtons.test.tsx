import { render, screen, fireEvent } from "@testing-library/react";
import AuthSocialButtons from "../../../views/authentication/authForms/AuthSocialButtons";
import "@testing-library/jest-dom";

describe("AuthSocialButtons Component", () => {
  const mockError = jest.fn();
  const defaultProps = {
    title: "Iniciar sesión con",
    onError: mockError,
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders the Google button with the provided title", () => {
    render(<AuthSocialButtons {...defaultProps} />);
    expect(screen.getByText("Iniciar sesión con Google")).toBeInTheDocument();
  });

  test("calls onError when there is an error during Google login", () => {
    // Mock `window.location.href` to throw an error
    jest.spyOn(window, "location", "get").mockReturnValue({
      href: "",
    } as any);

    const { getByText } = render(<AuthSocialButtons {...defaultProps} />);
    fireEvent.click(getByText("Iniciar sesión con Google"));

    // Simulate error scenario
    window.location.href = null as any; // This line will throw

    expect(mockError).toHaveBeenCalledWith(
      "Hubo un error al iniciar sesión con Google. Inténtalo de nuevo."
    );
  });
});
