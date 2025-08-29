import { render, screen } from "@testing-library/react";
import { loginType } from "../../../types/auth/auth";
import AuthLogin from "../../../views/authentication/authForms/AuthLogin";
import "@testing-library/jest-dom";
// Mock AuthSocialButtons component
jest.mock(
  "../../../views/authentication/authForms/AuthSocialButtons",
  () =>
    ({ title }: { title: string }) =>
      <div data-testid="auth-social-buttons">{title}</div>
);

describe("AuthLogin Component", () => {
  const defaultProps: loginType = {
    title: "Login Title",
    subtitle: <div>Subtitle Text</div>,
    subtext: <div>Subtext Text</div>,
  };

  const renderComponent = (props = defaultProps) =>
    render(<AuthLogin {...props} />);

  test("renders the title when provided", () => {
    renderComponent();
    expect(screen.getByText("Login Title")).toBeInTheDocument();
  });

  test("does not render title if not provided", () => {
    renderComponent({ ...defaultProps, title: undefined });
    expect(screen.queryByText("Login Title")).not.toBeInTheDocument();
  });

  test("renders the subtext when provided", () => {
    renderComponent();
    expect(screen.getByText("Subtext Text")).toBeInTheDocument();
  });

  test("renders the subtitle when provided", () => {
    renderComponent();
    expect(screen.getByText("Subtitle Text")).toBeInTheDocument();
  });

  test("renders AuthSocialButtons with correct title", () => {
    renderComponent();
    expect(screen.getByTestId("auth-social-buttons")).toHaveTextContent(
      "Iniciar sesión con"
    );
  });
});
